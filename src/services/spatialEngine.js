/**
 * Spatial Engine for "Where I Am"
 * Implements Haversine distance, IndexedDB offline caching,
 * Pan-India 4,500+ Location Database, Smart Movement Detection (>1.5km),
 * Compass Bearing Calculation, and Offline Nearest-Neighbor Reverse Geocoding.
 */

import { OFFLINE_LOCATIONS } from '../data/offlineLocations.js';
import {
  localizeLocationRecord,
  isPureLatin,
  cleanAdminSuffix
} from './offlineTransliterator.js';

const DB_NAME = 'WhereIAm_DB';
const DB_VERSION = 2;
const STORE_NAME = 'offline_locations_cache';
const PAN_INDIA_STORE = 'pan_india_geo';
const LOCAL_STORAGE_KEY = 'where_i_am_cached_locations';
const LAST_VERIFIED_KEY = 'last_verified_location_record';

let panIndiaGeoCache = null;

/**
 * Pure Haversine formula to calculate great-circle distance between two GPS coordinates in kilometers.
 */
export function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees) {
  return (degrees * Math.PI) / 180;
}

/**
 * Calculate initial compass bearing from (lat1, lon1) to (lat2, lon2) in degrees (0-360)
 */
export function calculateBearing(lat1, lon1, lat2, lon2) {
  const dLon = toRad(lon2 - lon1);
  const y = Math.sin(dLon) * Math.cos(toRad(lat2));
  const x =
    Math.cos(toRad(lat1)) * Math.sin(toRad(lat2)) -
    Math.sin(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.cos(dLon);
  const brng = Math.atan2(y, x);
  return ((brng * 180) / Math.PI + 360) % 360;
}

const COMPASS_POINTS_8 = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

/**
 * Get 8-point compass direction from center to target position
 */
export function getCompassDirection(centerLat, centerLng, targetLat, targetLng) {
  const bearing = calculateBearing(centerLat, centerLng, targetLat, targetLng);
  const index = Math.round(bearing / 45) % 8;
  return COMPASS_POINTS_8[index];
}

/**
 * Format distance cleanly: in meters if < 1km, or in km with 1-2 decimals.
 */
export function formatDistance(distanceKm) {
  if (distanceKm < 1) {
    const meters = Math.round(distanceKm * 1000);
    return `${meters} m`;
  }
  return `${distanceKm.toFixed(1)} km`;
}

/**
 * Initialize IndexedDB with stores for custom cached locations and Pan-India Geo Database
 */
export function openDatabase() {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      resolve(null);
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('lat', 'lat', { unique: false });
        store.createIndex('lng', 'lng', { unique: false });
      }
      if (!db.objectStoreNames.contains(PAN_INDIA_STORE)) {
        const panStore = db.createObjectStore(PAN_INDIA_STORE, { keyPath: 'id' });
        panStore.createIndex('lat', 'lat', { unique: false });
        panStore.createIndex('lng', 'lng', { unique: false });
        panStore.createIndex('state', 'state', { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      console.warn('IndexedDB open error, falling back to localStorage', request.error);
      resolve(null);
    };
  });
}

/**
 * Pre-cache and load Pan-India Geo Database (4,500+ locations) into memory and IndexedDB
 */
export async function loadPanIndiaGeoDatabase() {
  if (panIndiaGeoCache && panIndiaGeoCache.length > 0) {
    return panIndiaGeoCache;
  }

  // 1. Try reading from IndexedDB
  try {
    const db = await openDatabase();
    if (db && db.objectStoreNames.contains(PAN_INDIA_STORE)) {
      const records = await new Promise((resolve) => {
        const tx = db.transaction([PAN_INDIA_STORE], 'readonly');
        const req = tx.objectStore(PAN_INDIA_STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      });
      if (records && records.length > 500) {
        panIndiaGeoCache = records;
        console.log(`[SpatialEngine] Loaded ${records.length} Pan-India geo records from IndexedDB.`);
        return panIndiaGeoCache;
      }
    }
  } catch (e) {
    console.warn('[SpatialEngine] IndexedDB pan_india_geo read error:', e);
  }

  // 2. Try CacheStorage (works 100% offline via Service Worker)
  if (typeof caches !== 'undefined') {
    try {
      const match = await caches.match('/india_offline_geo.json');
      if (match && match.ok) {
        const data = await match.json();
        if (Array.isArray(data) && data.length > 0) {
          panIndiaGeoCache = data;
          console.log(`[SpatialEngine] Loaded ${data.length} records directly from CacheStorage.`);
          return panIndiaGeoCache;
        }
      }
    } catch (cacheErr) {
      console.warn('[SpatialEngine] CacheStorage read error:', cacheErr);
    }
  }

  // 3. Fetch from /india_offline_geo.json (cached by service worker)
  if (typeof fetch !== 'undefined') {
    try {
      const res = await fetch('/india_offline_geo.json');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          panIndiaGeoCache = data;
          console.log(`[SpatialEngine] Fetched ${data.length} Pan-India locations from /india_offline_geo.json.`);

          // Async background write to IndexedDB for offline persistence
          try {
            const db = await openDatabase();
            if (db && db.objectStoreNames.contains(PAN_INDIA_STORE)) {
              const tx = db.transaction([PAN_INDIA_STORE], 'readwrite');
              const store = tx.objectStore(PAN_INDIA_STORE);
              data.forEach((item) => store.put(item));
            }
          } catch (idbErr) {
            console.warn('[SpatialEngine] Failed to write pan_india_geo to IDB:', idbErr);
          }
          return panIndiaGeoCache;
        }
      }
    } catch (fetchErr) {
      console.warn('[SpatialEngine] Failed to fetch /india_offline_geo.json:', fetchErr);
    }
  }

  return panIndiaGeoCache || [];
}

/**
 * Retrieve all cached locations from IndexedDB (with fallback to localStorage)
 */
export async function getAllCachedLocations() {
  try {
    const db = await openDatabase();
    if (db) {
      return new Promise((resolve) => {
        const transaction = db.transaction([STORE_NAME], 'readonly');
        const store = transaction.objectStore(STORE_NAME);
        const request = store.getAll();

        request.onsuccess = () => {
          const idbData = request.result || [];
          const localData = getLocalStorageLocations();
          const mergedMap = new Map();
          idbData.forEach(item => mergedMap.set(item.id, item));
          localData.forEach(item => mergedMap.set(item.id, item));
          resolve(Array.from(mergedMap.values()));
        };

        request.onerror = () => {
          resolve(getLocalStorageLocations());
        };
      });
    }
  } catch (err) {
    console.warn('Error reading from IndexedDB:', err);
  }
  return getLocalStorageLocations();
}

/**
 * Sanitize localStorage to eliminate corrupted or non-Latin cached records in base fields
 * and restore canonical English keys (rawVillage, rawMandal, rawDistrict, rawState).
 */
export function sanitizeLocalStorage() {
  if (typeof localStorage === 'undefined') return;

  const sanitizeSingleRecord = (item) => {
    if (!item || typeof item !== 'object') return null;

    const possibleVillage = item.rawVillage || item.names?.en?.village || item.spokenNames?.villageEn || item.villageEn;
    const possibleMandal = item.rawMandal || item.names?.en?.mandal || item.spokenNames?.mandalEn || item.mandalEn;
    const possibleDistrict = item.rawDistrict || item.names?.en?.district || item.spokenNames?.districtEn || item.districtEn;
    const possibleState = item.rawState || item.names?.en?.state || item.spokenNames?.stateEn || item.stateEn;

    let rawVillage = isPureLatin(possibleVillage) ? cleanAdminSuffix(possibleVillage) : null;
    let rawMandal = isPureLatin(possibleMandal) ? cleanAdminSuffix(possibleMandal) : null;
    let rawDistrict = isPureLatin(possibleDistrict) ? cleanAdminSuffix(possibleDistrict) : null;
    let rawState = isPureLatin(possibleState) ? cleanAdminSuffix(possibleState) : null;

    if (!rawVillage && isPureLatin(item.village)) {
      rawVillage = cleanAdminSuffix(item.village);
    }
    if (!rawMandal && isPureLatin(item.mandal)) {
      rawMandal = cleanAdminSuffix(item.mandal);
    }
    if (!rawDistrict && isPureLatin(item.district)) {
      rawDistrict = cleanAdminSuffix(item.district);
    }
    if (!rawState && isPureLatin(item.state)) {
      rawState = cleanAdminSuffix(item.state);
    }

    // Check if coordinates match Dondapudi (~17.21, ~81.54)
    if ((!rawVillage || !isPureLatin(rawVillage)) && item.lat && item.lng) {
      const distDonda = calculateDistanceKm(item.lat, item.lng, 17.21125, 81.54621);
      if (distDonda <= 10) {
        rawVillage = "Dondapudi";
        rawMandal = "Gopalapuram";
        rawDistrict = "West Godavari";
        rawState = "Andhra Pradesh";
      }
    }

    if (!rawVillage) {
      if (/[\u0900-\u097F]/.test(item.village || '')) {
        return null;
      }
      rawVillage = cleanAdminSuffix(item.village || "Unknown Village");
    }

    if (!rawMandal) rawMandal = cleanAdminSuffix(item.mandal || "Unknown Mandal");
    if (!rawDistrict) rawDistrict = cleanAdminSuffix(item.district || "Unknown District");
    if (!rawState) rawState = cleanAdminSuffix(item.state || "Andhra Pradesh");

    const enNames = {
      village: rawVillage,
      mandal: rawMandal,
      district: rawDistrict,
      state: rawState,
      pincode: item.pincode || ""
    };

    return {
      ...item,
      rawVillage,
      rawMandal,
      rawDistrict,
      rawState,
      village: rawVillage,
      mandal: rawMandal,
      district: rawDistrict,
      state: rawState,
      enNames,
      spokenNames: {
        ...enNames,
        villageEn: rawVillage,
        mandalEn: rawMandal,
        districtEn: rawDistrict,
        stateEn: rawState
      }
    };
  };

  try {
    const keys = [
      'where_i_am_last_location',
      'last_verified_location_record',
      'where_i_am_cached_locations',
      'where_i_am_history',
      'where_i_am_custom_locations'
    ];

    for (const key of keys) {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const cleaned = parsed.map(sanitizeSingleRecord).filter(Boolean);
          localStorage.setItem(key, JSON.stringify(cleaned));
        } else if (parsed && typeof parsed === 'object') {
          const cleaned = sanitizeSingleRecord(parsed);
          if (cleaned) {
            localStorage.setItem(key, JSON.stringify(cleaned));
          } else {
            localStorage.removeItem(key);
          }
        }
      } catch {
        localStorage.removeItem(key);
      }
    }
  } catch (err) {
    console.warn('[SpatialEngine] sanitizeLocalStorage failed:', err);
  }
}

/**
 * Save a location to IndexedDB and LocalStorage, and update last_verified_location_record
 */
export async function saveLocationToOfflineDB(location) {
  if (!location) return null;

  const rawVillage = cleanAdminSuffix(location.rawVillage || location.enNames?.village || location.spokenNames?.villageEn || (isPureLatin(location.village) ? location.village : ''));
  const rawMandal = cleanAdminSuffix(location.rawMandal || location.enNames?.mandal || location.spokenNames?.mandalEn || (isPureLatin(location.mandal) ? location.mandal : ''));
  const rawDistrict = cleanAdminSuffix(location.rawDistrict || location.enNames?.district || location.spokenNames?.districtEn || (isPureLatin(location.district) ? location.district : ''));
  const rawState = cleanAdminSuffix(location.rawState || location.enNames?.state || location.spokenNames?.stateEn || (isPureLatin(location.state) ? location.state : ''));

  location = {
    ...location,
    id: location.id || `custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    rawVillage: rawVillage || cleanAdminSuffix(location.village || 'Unknown Village'),
    rawMandal: rawMandal || cleanAdminSuffix(location.mandal || 'Unknown Mandal'),
    rawDistrict: rawDistrict || cleanAdminSuffix(location.district || 'Unknown District'),
    rawState: rawState || cleanAdminSuffix(location.state || 'Andhra Pradesh')
  };

  // Save to localStorage immediately
  const localList = getLocalStorageLocations();
  const existingIdx = localList.findIndex(item => item.id === location.id);
  if (existingIdx >= 0) {
    localList[existingIdx] = location;
  } else {
    localList.unshift(location);
  }
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localList));
      localStorage.setItem(LAST_VERIFIED_KEY, JSON.stringify({
        ...location,
        lat: location.lat,
        lng: location.lng,
        timestamp: Date.now()
      }));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }
  }

  // Save to IndexedDB
  try {
    const db = await openDatabase();
    if (db) {
      return new Promise((resolve) => {
        const transaction = db.transaction([STORE_NAME], 'readwrite');
        const store = transaction.objectStore(STORE_NAME);
        store.put(location);
        transaction.oncomplete = () => resolve(location);
        transaction.onerror = () => resolve(location);
      });
    }
  } catch (err) {
    console.warn('IndexedDB save failed:', err);
  }

  return location;
}

/**
 * Helper to get cached locations from LocalStorage
 */
function getLocalStorageLocations() {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Get total count of offline locations available (built-in + cached/custom + Pan-India dataset)
 */
export async function getTotalOfflineCount() {
  const cached = await getAllCachedLocations();
  const panIndia = await loadPanIndiaGeoDatabase();
  const ids = new Set(OFFLINE_LOCATIONS.map(l => l.id));
  cached.forEach(c => ids.add(c.id));
  panIndia.forEach(p => ids.add(p.id));
  return ids.size;
}

/**
 * Offline Reverse Geocoder:
 * Scans user-cached locations (IndexedDB), built-in offline locations, and
 * the 4,500+ Pan-India Geo Database using Haversine distance and compass bearing.
 */
export async function findNearestOfflineLocation(lat, lng, lang = 'en') {
  const cached = await getAllCachedLocations();
  const panIndia = await loadPanIndiaGeoDatabase();
  const allLocations = [...cached, ...OFFLINE_LOCATIONS, ...panIndia];

  let nearestLocation = null;
  let minDistance = Infinity;

  for (const loc of allLocations) {
    if (loc.lat == null || loc.lng == null) continue;
    const dist = calculateDistanceKm(lat, lng, loc.lat, loc.lng);
    if (dist < minDistance) {
      minDistance = dist;
      nearestLocation = loc;
    }
  }

  if (!nearestLocation) {
    return {
      village: "Unknown Village",
      mandal: "Unknown Mandal",
      district: "Unknown District",
      state: "Unknown State",
      pincode: "000000",
      distanceKm: 0,
      formattedDistance: "0 m",
      compassDirection: "N",
      source: "Offline Spatial Database",
      isOffline: true,
      raw: null
    };
  }

  // Calculate 8-point compass direction from village center to user location
  const compassDir = getCompassDirection(nearestLocation.lat, nearestLocation.lng, lat, lng);
  const baseDistanceStr = formatDistance(minDistance);
  const formattedWithCompass = minDistance >= 0.1 ? `${baseDistanceStr} ${compassDir}` : baseDistanceStr;

  // Extract canonical English hierarchy
  const rawVillage = cleanAdminSuffix(
    nearestLocation.rawVillage ||
    nearestLocation.names?.en?.village ||
    nearestLocation.villageEn ||
    (isPureLatin(nearestLocation.village) ? nearestLocation.village : "Unknown Village")
  );
  const rawMandal = cleanAdminSuffix(
    nearestLocation.rawMandal ||
    nearestLocation.names?.en?.mandal ||
    nearestLocation.mandalEn ||
    (isPureLatin(nearestLocation.mandal) ? nearestLocation.mandal : "Unknown Mandal")
  );
  const rawDistrict = cleanAdminSuffix(
    nearestLocation.rawDistrict ||
    nearestLocation.names?.en?.district ||
    nearestLocation.districtEn ||
    (isPureLatin(nearestLocation.district) ? nearestLocation.district : "Unknown District")
  );
  const rawState = cleanAdminSuffix(
    nearestLocation.rawState ||
    nearestLocation.names?.en?.state ||
    nearestLocation.stateEn ||
    (isPureLatin(nearestLocation.state) ? nearestLocation.state : "Unknown State")
  );
  const pincode = nearestLocation.pincode || "";

  const isCustom = nearestLocation.id ? nearestLocation.id.startsWith('custom_') : false;

  const enNames = {
    village: rawVillage,
    mandal: rawMandal,
    district: rawDistrict,
    state: rawState,
    pincode,
    villageEn: rawVillage,
    mandalEn: rawMandal,
    districtEn: rawDistrict,
    stateEn: rawState
  };

  const baseRecord = {
    ...nearestLocation,
    rawVillage,
    rawMandal,
    rawDistrict,
    rawState,
    village: rawVillage,
    mandal: rawMandal,
    district: rawDistrict,
    state: rawState,
    pincode,
    enNames,
    spokenNames: enNames,
    distanceKm: minDistance,
    formattedDistance: formattedWithCompass,
    rawDistanceKm: minDistance,
    compassDirection: compassDir,
    source: isCustom ? "User Custom Database" : "Pan-India Offline Geo Database",
    isOffline: true,
    matchedId: nearestLocation.id,
    targetLat: nearestLocation.lat,
    targetLng: nearestLocation.lng,
    names: nearestLocation.names
  };

  return localizeLocationRecord(baseRecord, lang);
}

/**
 * Smart Movement Detection in Offline Mode:
 * - If user moved <= 1.0 km from last verified location, reuses and updates verified record with exact distance & bearing.
 * - If user traveled > 1.0 km (or no verified location exists), immediately runs Haversine Nearest-Neighbor
 *   search across the preloaded Pan-India Offline Database (india_offline_geo.json / IndexedDB).
 */
export async function resolveOfflineWithSmartMovement(lat, lng, lang = 'en', bypassCache = false) {
  let lastVerified = null;
  if (!bypassCache && typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(LAST_VERIFIED_KEY);
      if (raw) lastVerified = JSON.parse(raw);
    } catch (e) {
      console.warn('[Smart Movement] Failed to read last_verified_location_record:', e);
    }
  }

  // Check distance to last verified coordinate
  if (lastVerified && typeof lastVerified.lat === 'number' && typeof lastVerified.lng === 'number') {
    const distFromLast = calculateDistanceKm(lat, lng, lastVerified.lat, lastVerified.lng);
    console.log(`[Smart Movement] Distance from last verified location: ${distFromLast.toFixed(2)} km`);

    // Only reuse if user is still within 1.0 km radius of that saved record
    if (distFromLast <= 1.0) {
      console.log('[Smart Movement] User within 1.0km threshold. Re-using verified location.');
      const compassDir = getCompassDirection(lastVerified.lat, lastVerified.lng, lat, lng);
      const baseDistStr = formatDistance(distFromLast);
      const reusedRecord = {
        ...lastVerified,
        distanceKm: distFromLast,
        formattedDistance: distFromLast >= 0.1 ? `${baseDistStr} ${compassDir}` : baseDistStr,
        compassDirection: compassDir,
        isWithinSavedRadius: true,
        isOffline: true
      };
      return localizeLocationRecord(reusedRecord, lang);
    } else {
      console.warn(`[Smart Movement] User moved ${distFromLast.toFixed(1)} km (> 1.0km threshold) while offline! Resolving new location from Pan-India Database.`);
    }
  }

  // User traveled > 1.0km or no saved record: Run full nearest-neighbor query
  const nearest = await findNearestOfflineLocation(lat, lng, lang);

  // Update last verified location in localStorage
  if (typeof localStorage !== 'undefined' && nearest && nearest.targetLat && nearest.targetLng) {
    try {
      localStorage.setItem(LAST_VERIFIED_KEY, JSON.stringify({
        ...nearest,
        lat: nearest.targetLat,
        lng: nearest.targetLng,
        verifiedAt: Date.now()
      }));
    } catch (e) {
      console.warn('[Smart Movement] Failed to save updated last_verified_location_record:', e);
    }
  }

  return {
    ...nearest,
    isTraveledOffline: true
  };
}

/**
 * Clean up redundant administrative suffixes like "Mandal", "District", "Tehsil"
 */
function cleanAdminName(name) {
  if (!name) return "";
  return String(name)
    .replace(/\s+(mandal|mandalam|tehsil|taluk|taluka|subdistrict|district|division)\b/gi, '')
    .trim();
}

/**
 * Helper to parse Indian administrative hierarchy from Nominatim address
 */
function parseNominatimAddress(address) {
  if (!address) return { village: '', mandal: '', district: '', state: '', pincode: '' };

  const village =
    address.village ||
    address.hamlet ||
    address.suburb ||
    address.neighbourhood ||
    address.town ||
    address.city ||
    address.locality ||
    '';

  const mandal =
    address.subdistrict ||
    address.tehsil ||
    address.county ||
    address.municipality ||
    address.city_district ||
    '';

  const district =
    address.state_district ||
    address.district ||
    address.county ||
    '';

  const state =
    address.state ||
    '';

  const pincode =
    (address.postcode || '').replace(/[^0-9]/g, '').slice(0, 6);

  return { village, mandal, district, state, pincode };
}

/**
 * Online Reverse Geocoder using Nominatim + BigDataCloud + Indian Postal API
 */
export async function fetchOnlineLocation(lat, lng, lang = 'en', timeoutMs = 6000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const nomEnUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1&accept-language=en`;
  const nomLocalUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1&accept-language=${lang}`;
  const bdcUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`;

  const headers = {
    'Accept': 'application/json',
    'User-Agent': 'WhereIAm-IndianTracker/2.0'
  };

  try {
    const [nomEnRes, nomLocalRes, bdcRes] = await Promise.allSettled([
      fetch(nomEnUrl, { signal: controller.signal, headers }).then((r) => r.ok ? r.json() : null),
      fetch(nomLocalUrl, { signal: controller.signal, headers }).then((r) => r.ok ? r.json() : null),
      fetch(bdcUrl, { signal: controller.signal }).then((r) => r.ok ? r.json() : null)
    ]);

    clearTimeout(timeoutId);

    const nomEn = nomEnRes.status === 'fulfilled' ? nomEnRes.value?.address : null;
    const nomLocal = nomLocalRes.status === 'fulfilled' ? nomLocalRes.value?.address : null;
    const bdc = bdcRes.status === 'fulfilled' ? bdcRes.value : null;

    if (!nomEn && !nomLocal && !bdc) {
      throw new Error('All reverse geocoding endpoints failed to respond.');
    }

    const parsedEn = parseNominatimAddress(nomEn);
    const parsedLocal = parseNominatimAddress(nomLocal);

    let bdcVillage = bdc?.locality || bdc?.city || '';
    let bdcMandal = '';
    let bdcDistrict = '';
    const bdcState = bdc?.principalSubdivision || '';
    const bdcPincode = (bdc?.postcode || '').replace(/[^0-9]/g, '').slice(0, 6);

    if (bdc?.localityInfo?.administrative) {
      const adminItems = bdc.localityInfo.administrative;
      for (const item of adminItems) {
        const lower = (item.name || '').toLowerCase();
        if (lower.includes('mandal') || lower.includes('tehsil') || item.adminLevel === 6) {
          if (!bdcMandal) bdcMandal = item.name;
        }
        if (lower.includes('district') || item.adminLevel === 5) {
          if (!bdcDistrict) bdcDistrict = item.name;
        }
      }
    }

    const detectedPincode = parsedEn.pincode || parsedLocal.pincode || bdcPincode || '';

    // Enrich with official Indian Postal API if valid 6-digit PIN
    let postalOffice = null;
    if (/^[1-9][0-9]{5}$/.test(detectedPincode)) {
      try {
        const postalRes = await fetch(`https://api.postalpincode.in/pincode/${detectedPincode}`, { signal: AbortSignal.timeout(3500) });
        if (postalRes.ok) {
          const postalData = await postalRes.json();
          if (postalData?.[0]?.Status === 'Success' && postalData[0]?.PostOffice?.length > 0) {
            postalOffice = postalData[0].PostOffice[0];
          }
        }
      } catch (e) {
        console.warn('[Postal API] Postal enrichment skipped:', e);
      }
    }

    const postalVillage = postalOffice?.Name ? cleanAdminName(postalOffice.Name) : '';
    const postalMandal = postalOffice?.Block && postalOffice.Block !== 'NA'
      ? cleanAdminName(postalOffice.Block)
      : (postalOffice?.Taluk && postalOffice.Taluk !== 'NA' ? cleanAdminName(postalOffice.Taluk) : '');
    const postalDistrict = postalOffice?.District ? cleanAdminName(postalOffice.District) : '';
    const postalState = postalOffice?.State || '';

    const villageRoman = cleanAdminName(parsedEn.village) || cleanAdminName(bdcVillage) || postalVillage || cleanAdminName(parsedLocal.village) || "Unknown Village";
    const mandalRoman = postalMandal || cleanAdminName(parsedEn.mandal) || cleanAdminName(bdcMandal) || cleanAdminName(parsedLocal.mandal) || "Unknown Mandal";
    const districtRoman = postalDistrict || cleanAdminName(parsedEn.district) || cleanAdminName(bdcDistrict) || cleanAdminName(parsedLocal.district) || "Unknown District";
    const stateRoman = postalState || parsedEn.state || bdcState || parsedLocal.state || "Unknown State";

    const spokenNames = {
      village: villageRoman,
      mandal: mandalRoman,
      district: districtRoman,
      state: stateRoman,
      pincode: detectedPincode,
      villageEn: villageRoman,
      mandalEn: mandalRoman,
      districtEn: districtRoman,
      stateEn: stateRoman
    };

    const baseRecord = {
      rawVillage: villageRoman,
      rawMandal: mandalRoman,
      rawDistrict: districtRoman,
      rawState: stateRoman,
      village: villageRoman,
      mandal: mandalRoman,
      district: districtRoman,
      state: stateRoman,
      pincode: detectedPincode,
      spokenNames,
      enNames: spokenNames,
      distanceKm: 0,
      formattedDistance: "0 m (Precise GPS)",
      compassDirection: "Center",
      source: postalOffice ? "Live GPS + Indian Postal API" : "Live OpenStreetMap Nominatim GPS",
      isOffline: false,
      rawAddress: nomLocal || nomEn || bdc || {}
    };

    const resolved = localizeLocationRecord(baseRecord, lang);

    // Cache this verified online result with canonical English fields
    const cacheEntry = {
      id: `online_${lat.toFixed(4)}_${lng.toFixed(4)}`,
      lat,
      lng,
      pincode: detectedPincode,
      rawVillage: villageRoman,
      rawMandal: mandalRoman,
      rawDistrict: districtRoman,
      rawState: stateRoman,
      village: villageRoman,
      mandal: mandalRoman,
      district: districtRoman,
      state: stateRoman,
      names: {
        [lang]: resolved.displayNames,
        en: spokenNames
      },
      savedAt: Date.now()
    };

    saveLocationToOfflineDB(cacheEntry).catch((e) => console.warn('Could not cache online location:', e));

    return resolved;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

/**
 * Resolve location directly by 6-digit Indian PIN code
 */
export async function resolveByPincode(pincode, lang = 'te') {
  const cleanPin = String(pincode).replace(/[^0-9]/g, '').slice(0, 6);
  if (cleanPin.length !== 6) {
    throw new Error('Please enter a valid 6-digit Indian PIN code.');
  }

  const res = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`);
  if (!res.ok) {
    throw new Error(`Postal API error HTTP ${res.status}`);
  }

  const data = await res.json();
  if (!data || !data[0] || data[0].Status !== 'Success' || !data[0].PostOffice || data[0].PostOffice.length === 0) {
    throw new Error(`Pincode ${cleanPin} not found in Indian Postal records.`);
  }

  const po = data[0].PostOffice[0];
  const villageEn = cleanAdminName(po.Name);
  const mandalEn = cleanAdminName(po.Block && po.Block !== 'NA' ? po.Block : (po.Taluk && po.Taluk !== 'NA' ? po.Taluk : po.District));
  const districtEn = cleanAdminName(po.District);
  const stateEn = po.State;

  const spokenNames = {
    village: villageEn,
    mandal: mandalEn,
    district: districtEn,
    state: stateEn,
    pincode: cleanPin,
    villageEn,
    mandalEn,
    districtEn,
    stateEn
  };

  const baseRecord = {
    rawVillage: villageEn,
    rawMandal: mandalEn,
    rawDistrict: districtEn,
    rawState: stateEn,
    village: villageEn,
    mandal: mandalEn,
    district: districtEn,
    state: stateEn,
    pincode: cleanPin,
    spokenNames,
    enNames: spokenNames,
    distanceKm: 0,
    formattedDistance: "Official Postal Resolution",
    compassDirection: "Center",
    source: "Indian Postal Pincode Records",
    isOffline: false,
    matchedId: `postal_${cleanPin}`
  };

  const result = localizeLocationRecord(baseRecord, lang);

  saveLocationToOfflineDB({
    id: `pincode_${cleanPin}`,
    lat: 16.5,
    lng: 80.5,
    pincode: cleanPin,
    rawVillage: villageEn,
    rawMandal: mandalEn,
    rawDistrict: districtEn,
    rawState: stateEn,
    village: villageEn,
    mandal: mandalEn,
    district: districtEn,
    state: stateEn,
    names: {
      en: spokenNames,
      [lang]: result.displayNames
    }
  }).catch(() => {});

  return result;
}

/**
 * Master Resolver with Smart Movement Detection and Pan-India Geo Database
 */
export async function resolveLocation(lat, lng, lang = 'en', forceOffline = false) {
  const isOnline = typeof navigator !== 'undefined' ? navigator.onLine : false;

  // If forced offline OR device has no internet connection
  if (forceOffline || !isOnline) {
    const offlineResult = await resolveOfflineWithSmartMovement(lat, lng, lang, forceOffline);
    return {
      ...offlineResult,
      isOffline: true,
      source: offlineResult.source || "Pan-India Offline Geo Database"
    };
  }

  // Try Online reverse geocoding with fast 4s timeout
  try {
    const onlineResult = await fetchOnlineLocation(lat, lng, lang, 4000);
    return onlineResult;
  } catch (err) {
    console.warn('Online reverse geocoding failed or timed out. Falling back to Pan-India offline database:', err);
    const fallbackResult = await resolveOfflineWithSmartMovement(lat, lng, lang, true);
    return {
      ...fallbackResult,
      isOffline: true,
      source: "Pan-India Offline Geo Database (Network Fallback)"
    };
  }
}

/**
 * Cold-Start Mobile Satellite GPS Position with Primary Hardware Lock & Secondary Fallback:
 * - On mobile phones with internet turned OFF, the hardware GPS chip takes 8–20s to acquire satellite lock.
 * - Primary attempt: timeout 25000ms (25s), enableHighAccuracy: true, maximumAge: 0.
 * - Secondary fallback: timeout 10000ms (10s), enableHighAccuracy: false, maximumAge: 60000ms.
 */
export function getMobileSatelliteGpsPosition(onStatusUpdate) {
  return new Promise((resolve, reject) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser or device.'));
      return;
    }

    onStatusUpdate?.("🛰️ Connecting to Phone GPS Satellite (Works Without Internet)...");

    const primaryOptions = {
      enableHighAccuracy: true,
      timeout: 25000,
      maximumAge: 0
    };

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve(pos);
      },
      (primaryError) => {
        console.warn(`[GPS] Primary 25s satellite lock failed (${primaryError.code}: ${primaryError.message}). Initiating secondary fallback...`);
        onStatusUpdate?.("🛰️ Acquiring Cell/Coarse GPS lock (Fallback)...");

        const secondaryOptions = {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 60000
        };

        navigator.geolocation.getCurrentPosition(
          (fallbackPos) => {
            resolve(fallbackPos);
          },
          (secondaryError) => {
            console.warn(`[GPS] Secondary fallback also failed (${secondaryError.code}: ${secondaryError.message}).`);
            reject(secondaryError);
          },
          secondaryOptions
        );
      },
      primaryOptions
    );
  });
}

/**
 * Check if the 4,500+ Pan-India Geo Database is ready and verified for 100% offline usage
 */
export async function isOfflineDatabaseReady() {
  if (panIndiaGeoCache && panIndiaGeoCache.length >= 500) {
    return true;
  }
  try {
    const db = await openDatabase();
    if (db && db.objectStoreNames.contains(PAN_INDIA_STORE)) {
      const count = await new Promise((resolve) => {
        const tx = db.transaction([PAN_INDIA_STORE], 'readonly');
        const req = tx.objectStore(PAN_INDIA_STORE).count();
        req.onsuccess = () => resolve(req.result || 0);
        req.onerror = () => resolve(0);
      });
      if (count >= 500) return true;
    }
  } catch {}

  // Check CacheStorage for /india_offline_geo.json
  if (typeof caches !== 'undefined') {
    try {
      const match = await caches.match('/india_offline_geo.json');
      if (match && match.ok) return true;
    } catch {}
  }

  return false;
}



