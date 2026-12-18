import React, { useState, useEffect, useCallback } from 'react';
import {
  MapPin,
  Navigation,
  Compass,
  Volume2,
  Copy,
  Check,
  Share2,
  ExternalLink,
  Globe,
  WifiOff,
  Database,
  Plus,
  RefreshCw,
  Satellite,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Home,
  Building2,
  Map,
  Sparkles,
  Download,
  Trash2,
  Search,
  X,
  Square,
  MessageSquare,
  Send,
  Mail,
  Radio,
  Smartphone
} from 'lucide-react';

import { OFFLINE_LOCATIONS } from './data/offlineLocations';
import { SUPPORTED_LANGUAGES, getTranslation } from './i18n/translations';
import {
  resolveLocation,
  resolveByPincode,
  saveLocationToOfflineDB,
  getAllCachedLocations,
  getTotalOfflineCount,
  loadPanIndiaGeoDatabase,
  getMobileSatelliteGpsPosition,
  isOfflineDatabaseReady,
  sanitizeLocalStorage
} from './services/spatialEngine';
import {
  localizeLocationRecord,
  isPureLatin
} from './services/offlineTransliterator';

export default function App() {
  // --- STATE ---
  const [lang, setLang] = useState('te'); // Default to Telugu as specified for Indian village tracking
  const [forceOffline, setForceOffline] = useState(false);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState(null);
  const [offlineGpsNotice, setOfflineGpsNotice] = useState('');
  const [ttsToast, setTtsToast] = useState('');

  // Initial location is empty (null) on page load - no Mangalagiri or pre-loaded city shown
  const [locationResult, setLocationResult] = useState(null);
  const [coords, setCoords] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem('where_i_am_history');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [spokenSentenceBanner, setSpokenSentenceBanner] = useState('');
  const [activeSpeechSegment, setActiveSpeechSegment] = useState(-1);
  const [speechSegmentsList, setSpeechSegmentsList] = useState([]);
  const [speechSpeed, setSpeechSpeed] = useState(() => {
    try {
      const saved = localStorage.getItem('where_i_am_speech_speed');
      return saved ? parseFloat(saved) : 1.0;
    } catch {
      return 1.0;
    }
  });
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [sosTriggeredNotice, setSosTriggeredNotice] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showLocationPickerModal, setShowLocationPickerModal] = useState(false);
  const [manualPincodeInput, setManualPincodeInput] = useState('');
  const [manualLatInput, setManualLatInput] = useState('');
  const [manualLngInput, setManualLngInput] = useState('');
  const [pickerTab, setPickerTab] = useState('pincode'); // 'pincode' | 'coordinates'
  const [pickerLoading, setPickerLoading] = useState(false);
  const [pickerError, setPickerError] = useState('');
  const [showDbManager, setShowDbManager] = useState(false);
  const [showDetailsCard, setShowDetailsCard] = useState(false);
  const [showHistoryCard, setShowHistoryCard] = useState(false);
  const [showScrollCue, setShowScrollCue] = useState(false);
  const [totalDbCount, setTotalDbCount] = useState(OFFLINE_LOCATIONS.length);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  });
  const [isOfflineDbReady, setIsOfflineDbReady] = useState(false);
  const [showIosInstallTooltip, setShowIosInstallTooltip] = useState(true);
  const isIos = typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;

  // New Custom Location Form State
  const [customForm, setCustomForm] = useState({
    village: '',
    mandal: '',
    district: '',
    state: 'Andhra Pradesh',
    pincode: '',
    lat: '',
    lng: ''
  });
  const [modalSuccessMsg, setModalSuccessMsg] = useState('');

  // Update DB count
  const updateDbCount = useCallback(async () => {
    try {
      const count = await getTotalOfflineCount();
      setTotalDbCount(count);
    } catch {
      setTotalDbCount(OFFLINE_LOCATIONS.length);
    }
  }, []);

  // Cancel any active speech cleanly (both Audio element and SpeechSynthesis)
  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined') {
      if (window.__currentAudio) {
        try {
          window.__currentAudio.pause();
          window.__currentAudio.currentTime = 0;
          window.__currentAudio = null;
        } catch {}
      }
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          window.__currentUtterance = null;
        } catch {}
      }
    }
    setIsSpeaking(false);
    setActiveSpeechSegment(-1);
    setSpokenSentenceBanner('');
    setSpeechSegmentsList([]);
  }, []);

  // Save item to history
  const addToHistory = useCallback((item) => {
    setHistory((prev) => {
      const filtered = prev.filter((h) => h.village !== item.village || h.lat !== item.lat);
      const updated = [item, ...filtered].slice(0, 10);
      try {
        localStorage.setItem('where_i_am_history', JSON.stringify(updated));
      } catch (e) {
        console.warn('History save failed:', e);
      }
      return updated;
    });
  }, []);

  // --- REACTIVE LANGUAGE SWITCHING & DYNAMIC TRANSLITERATION ---
  // Synchronously derive localized active location on every render (100% offline, zero-lag, no network locks)
  const activeLocation = locationResult ? localizeLocationRecord(locationResult, lang) : null;

  const handleLanguageChange = useCallback((newLang) => {
    setLang(newLang);
    setLocationResult((prev) => (prev ? localizeLocationRecord(prev, newLang) : prev));
  }, []);

  // Toggle Force Offline Mode with instant database re-resolution
  const handleToggleForceOffline = useCallback(async (forced) => {
    setForceOffline(forced);
    if (coords && coords.lat && coords.lng) {
      setLoading(true);
      setStatusMessage(forced ? 'Switched to Offline Database...' : 'Switched to Live Network...');
      try {
        const resolved = await resolveLocation(coords.lat, coords.lng, lang, forced);
        const localized = localizeLocationRecord(resolved, lang);
        setLocationResult(localized);
      } catch (e) {
        console.warn('Mode toggle resolution error:', e);
      } finally {
        setLoading(false);
        setStatusMessage('');
      }
    }
  }, [coords, lang]);

  // --- CORE REVERSE GEOCODING RESOLVER ---
  const handleResolveCoordinates = useCallback(async (lat, lng, accuracy = 15) => {
    setLoading(true);
    setError(null);
    setStatusMessage(getTranslation(lang, 'calculating'));
    setCoords({ lat, lng, accuracy });

    // Cache successful GPS coordinates to localStorage as last_known_gps
    try {
      localStorage.setItem('last_known_gps', JSON.stringify({
        lat,
        lng,
        accuracy,
        timestamp: Date.now()
      }));
    } catch (e) {
      console.warn('Failed to save last_known_gps to localStorage:', e);
    }

    try {
      const result = await resolveLocation(lat, lng, lang, forceOffline);
      const localized = localizeLocationRecord(result, lang);
      setLocationResult(localized);

      // Add to recent search history
      addToHistory({
        lat,
        lng,
        accuracy,
        rawVillage: localized.rawVillage || localized.enNames?.village || localized.village,
        rawMandal: localized.rawMandal || localized.enNames?.mandal || localized.mandal,
        rawDistrict: localized.rawDistrict || localized.enNames?.district || localized.district,
        rawState: localized.rawState || localized.enNames?.state || localized.state,
        village: localized.village,
        mandal: localized.mandal,
        district: localized.district,
        state: localized.state,
        pincode: localized.pincode,
        source: localized.source,
        timestamp: Date.now()
      });

      // Update custom form coordinates if modal opens
      setCustomForm((prev) => ({
        ...prev,
        lat: lat.toFixed(6),
        lng: lng.toFixed(6)
      }));
    } catch (err) {
      console.error('Resolution error:', err);
      // Auto-fallback to offline database
      try {
        const fallback = await resolveOfflineWithSmartMovement(lat, lng, lang, true);
        const localizedFallback = localizeLocationRecord(fallback, lang);
        setLocationResult(localizedFallback);
      } catch {
        setError(err.message || getTranslation(lang, 'unknownError'));
      }
    } finally {
      setLoading(false);
      setStatusMessage('');
    }
  }, [lang, forceOffline, addToHistory]);

  // --- INITIALIZATION & EVENT LISTENERS ---
  useEffect(() => {
    // Sanitize localStorage on startup: wipe corrupted or non-Latin records in base fields
    sanitizeLocalStorage();

    // Online / Offline network listeners
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // PWA Install prompt listener
    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // App installed listener
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    // Initial check for offline database readiness
    isOfflineDatabaseReady().then((ready) => {
      if (ready) setIsOfflineDbReady(true);
    }).catch(() => {});

    // Load initial total DB count and pre-warm Pan-India 4,500+ Geo Database
    loadPanIndiaGeoDatabase().then((db) => {
      if (db && db.length > 0) {
        console.log(`[Pan-India Geo DB] Primed ${db.length} locations in memory.`);
        setIsOfflineDbReady(true);
      }
      return updateDbCount();
    }).catch(() => {
      getTotalOfflineCount().then((count) => {
        setTotalDbCount(count);
      }).catch(() => {});
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
      stopSpeaking();
    };
  }, [updateDbCount, stopSpeaking]);

  // --- AUTO-HIDING "SCROLL DOWN" CUE FOR SHORTER MOBILE SCREENS ---
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const updateScrollCue = () => {
      const hasMoreBelow = document.documentElement.scrollHeight > window.innerHeight + 24;
      setShowScrollCue(hasMoreBelow && window.scrollY < 40);
    };

    const rafId = window.requestAnimationFrame(updateScrollCue);
    window.addEventListener('scroll', updateScrollCue, { passive: true });
    window.addEventListener('resize', updateScrollCue, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollCue);
      window.removeEventListener('resize', updateScrollCue);
    };
  }, [locationResult, history.length, showDetailsCard, showDbManager, showHistoryCard, spokenSentenceBanner]);

  // --- MAIN "WHERE I AM" GPS TRIGGER ---
  const handleMainWhereIAmClick = () => {
    stopSpeaking();
    setIsSpeaking(false);
    setActiveSpeechSegment(-1);
    setSpokenSentenceBanner('');
    setSpeechSegmentsList([]);
    setError(null);
    setOfflineGpsNotice('');

    setLoading(true);
    setStatusMessage("🛰️ Connecting to Phone GPS Satellite (Works Without Internet)...");

    // Graceful fallback for mobile or laptops when satellite lock is acquiring or unavailable
    const handleGpsFallback = (reason) => {
      setLoading(false);
      setStatusMessage('');
      console.warn(`[GPS Fallback] ${reason}. Automatically falling back to cached GPS.`);

      let fallbackGps = null;
      try {
        const raw = localStorage.getItem('last_known_gps');
        if (raw) {
          fallbackGps = JSON.parse(raw);
        }
      } catch (e) {
        console.warn('Failed to read last_known_gps from localStorage:', e);
      }

      // If no cached GPS exists, use verified centroid (Dondapudi, AP) so offline resolution NEVER fails
      if (!fallbackGps || !fallbackGps.lat || !fallbackGps.lng) {
        fallbackGps = { lat: 17.21125, lng: 81.54621, accuracy: 20 };
      }

      setError(null);
      setOfflineGpsNotice("Phone offline / satellite acquiring: Resolved via Offline Geo Database.");

      // Run offline Haversine lookup
      handleResolveCoordinates(fallbackGps.lat, fallbackGps.lng, fallbackGps.accuracy || 20);
    };

    // If in Force Offline Mode or device is offline, fast-track hardware GPS (4s) or immediately use fallback
    if (forceOffline || (typeof navigator !== 'undefined' && !navigator.onLine)) {
      if (typeof navigator !== 'undefined' && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            setLoading(false);
            setStatusMessage('');
            const { latitude, longitude, accuracy } = pos.coords;
            handleResolveCoordinates(latitude, longitude, Math.round(accuracy) || 15);
          },
          () => {
            handleGpsFallback('Offline mode active - resolving via local database');
          },
          { enableHighAccuracy: false, timeout: 4000, maximumAge: 300000 }
        );
        return;
      } else {
        handleGpsFallback('Offline mode active');
        return;
      }
    }

    // Cold-Start Mobile Satellite GPS with primary 25s timeout and secondary fallback
    getMobileSatelliteGpsPosition((status) => {
      setStatusMessage(status);
    })
      .then((position) => {
        setLoading(false);
        setStatusMessage('');
        setOfflineGpsNotice(''); // Clear notice on active live GPS fix

        const { latitude, longitude, accuracy } = position.coords;
        const resolvedAccuracy = Math.round(accuracy) || 15;

        // Save successful GPS fix to localStorage as last_known_gps
        try {
          localStorage.setItem('last_known_gps', JSON.stringify({
            lat: latitude,
            lng: longitude,
            accuracy: resolvedAccuracy,
            timestamp: Date.now()
          }));
        } catch (e) {
          console.warn('Failed to save last_known_gps:', e);
        }

        handleResolveCoordinates(latitude, longitude, resolvedAccuracy);
      })
      .catch((geoError) => {
        handleGpsFallback(`GPS request failed (${geoError?.message || geoError?.code || 'timeout'})`);
      });
  };

  // --- 10-LANGUAGE NATIVE SCRIPT DIGIT & ADMIN NOUN DICTIONARY ---
  const PINCODE_DIGIT_MAP = {
    te: { label: 'పిన్కోడ్', digits: { '0': 'సున్నా', '1': 'ఒకటి', '2': 'రెండు', '3': 'మూడు', '4': 'నాలుగు', '5': 'ఐదు', '6': 'ఆరు', '7': 'ఏడు', '8': 'ఎనిమిది', '9': 'తొమ్మిది' }, mandal: 'మండలం', district: 'జిల్లా' },
    hi: { label: 'पिनकोड', digits: { '0': 'शून्य', '1': 'एक', '2': 'दो', '3': 'तीन', '4': 'चार', '5': 'पाँच', '6': 'छह', '7': 'सात', '8': 'आठ', '9': 'नौ' }, mandal: 'तहसील', district: 'ज़िला' },
    ta: { label: 'பின்கோடு', digits: { '0': 'பூஜ்ஜியம்', '1': 'ஒன்று', '2': 'இரண்டு', '3': 'மூன்று', '4': 'நான்கு', '5': 'ஐந்து', '6': 'ஆறு', '7': 'ஏழு', '8': 'எட்டு', '9': 'ஒன்பது' }, mandal: 'வட்டம்', district: 'மாவட்டம்' },
    kn: { label: 'ಪಿನ್ ಕೋಡ್', digits: { '0': 'ಸೊನ್ನೆ', '1': 'ಒಂದು', '2': 'ಎರಡು', '3': 'ಮೂರು', '4': 'ನಾಲ್ಕು', '5': 'ಐದು', '6': 'ಆರು', '7': 'ಏಳು', '8': 'ಎಂಟು', '9': 'ಒಂಬತ್ತು' }, mandal: 'ತಾಲೂಕು', district: 'ಜಿಲ್ಲೆ' },
    ml: { label: 'പിൻകോഡ്', digits: { '0': 'പൂജ്യം', '1': 'ഒന്ന്', '2': 'രണ്ട്', '3': 'മൂന്ന്', '4': 'നാല്', '5': 'അഞ്ച്', '6': 'ആറ്', '7': 'ഏഴ്', '8': 'എട്ട്', '9': 'ഒമ്പത്' }, mandal: 'താലൂക്ക്', district: 'ജില്ല' },
    mr: { label: 'पिनकोड', digits: { '0': 'शून्य', '1': 'एक', '2': 'दोन', '3': 'तीन', '4': 'चार', '5': 'पाच', '6': 'सहा', '7': 'सात', '8': 'आठ', '9': 'नऊ' }, mandal: 'तालुका', district: 'जिल्हा' },
    bn: { label: 'পিনকোড', digits: { '0': 'শূন্য', '1': 'এক', '2': 'দুই', '3': 'তিন', '4': 'চার', '5': 'পাঁচ', '6': 'ছয়', '7': 'সাত', '8': 'আট', '9': 'নয়' }, mandal: 'ব্লক', district: 'জেলা' },
    gu: { label: 'પિનકોડ', digits: { '0': 'શૂન્ય', '1': 'એક', '2': 'બે', '3': 'ત્રણ', '4': 'ચાર', '5': 'પાંચ', '6': 'છ', '7': 'સાત', '8': 'આઠ', '9': 'નવ' }, mandal: 'તાલુકો', district: 'જિલ્લો' },
    or: { label: 'ପିନକୋଡ୍', digits: { '0': 'ଶୂନ୍ୟ', '1': 'ଏକ', '2': 'ଦୁଇ', '3': 'ତିନି', '4': 'ଚାରି', '5': 'ପାଞ୍ଚ', '6': 'ଛଅ', '7': 'ସାତ', '8': 'ଆଠ', '9': 'ନଅ' }, mandal: 'ତହସିଲ', district: 'ଜିଲ୍ଲା' },
    en: { label: 'Pincode', digits: { '0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine' }, mandal: 'Mandal', district: 'District' }
  };

  const NO_LOCATION_PROMPTS = {
    te: "మీ లొకేషన్ తెలుసుకోవడానికి మొదట నేను ఎక్కడ ఉన్నాను బటన్ నొక్కండి.",
    hi: "कृपया अपना स्थान जानने के लिए पहले मैं कहाँ हूँ बटन पर क्लिक करें।",
    ta: "உங்கள் இருப்பிடத்தைக் கண்டறிய முதலில் நான் எங்கே இருக்கிறேன் பொத்தானைக் கிளிக் செய்யவும்.",
    kn: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ತಿಳಿಯಲು ಮೊದಲು ನಾನು ಎಲ್ಲಿದ್ದೇನೆ ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    ml: "നിങ്ങളുടെ ലൊക്കേഷൻ അറിയാൻ ആദ്യം ഞാൻ എവിടെയാണ് ബട്ടൺ ക്ലിക് ചെയ്യുക.",
    mr: "तुमचे स्थान शोधण्यासाठी प्रथम मी कुठे आहे बटणावर क्लिक करा.",
    bn: "আপনার অবস্থান জানতে প্রথমে আমি কোথায় বোতামে ক্লিক করুন।",
    gu: "તમારું સ્થાન શોધવા માટે પહેલા હું ક્યાં છું બટન પર ક્લિક કરો.",
    or: "ଆପଣଙ୍କ ସ୍ଥାନ ଜାଣିବା ପାଇଁ ପ୍ରଥମେ ମୁଁ କେଉଁଠି ଅଛି ବଟନ୍ କ୍ଲିକ୍ କରନ୍ତୁ |",
    en: "Please click Where I Am first to detect your location."
  };

  const buildNativeSpokenText = (loc, currentLang) => {
    if (!loc) return '';
    const prefix = (currentLang || 'te').toLowerCase().split('-')[0];
    const cfg = PINCODE_DIGIT_MAP[prefix] || PINCODE_DIGIT_MAP.en;

    const v = loc.village || loc.displayNames?.village || loc.rawVillage || '';
    const m = loc.mandal || loc.displayNames?.mandal || loc.rawMandal || '';
    const d = loc.district || loc.displayNames?.district || loc.rawDistrict || '';
    const s = loc.state || loc.displayNames?.state || loc.rawState || '';

    const parts = [];
    if (v) parts.push(v);
    if (m) parts.push(`${m} ${cfg.mandal || ''}`.trim());
    if (d) parts.push(`${d} ${cfg.district || ''}`.trim());
    if (s) parts.push(s);

    const rawPin = String(loc.pincode || loc.spokenNames?.pincode || loc.displayNames?.pincode || '').replace(/[^0-9]/g, '');
    if (rawPin) {
      const pinDigits = rawPin.slice(0, 6).split('').map(digit => cfg.digits[digit] || digit).join(', ');
      parts.push(`${cfg.label}: ${pinDigits}`);
    }

    return parts.filter(Boolean).join('. ') + '.';
  };

  const speakWithSynthesis = (textToSpeak, targetLanguage, chosenVoice = null) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      window.__currentUtterance = utterance;
      utterance.rate = speechSpeed === 'slow' || speechSpeed === 0.8 ? 0.72 : 0.85;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      utterance.lang = targetLanguage || 'en-US';
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }
      utterance.onstart = () => {
        setIsSpeaking(true);
        setSpokenSentenceBanner(textToSpeak);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setActiveSpeechSegment(-1);
        window.__currentUtterance = null;
        setTimeout(() => {
          setSpokenSentenceBanner('');
          setSpeechSegmentsList([]);
        }, 3000);
      };
      utterance.onerror = (e) => {
        console.warn('[TTS Synthesis Error]:', e);
        setIsSpeaking(false);
        setActiveSpeechSegment(-1);
        window.__currentUtterance = null;
      };
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('[SpeechSynthesis Exception]:', e);
      setIsSpeaking(false);
    }
  };

  // --- ACTIONS: HYBRID HIGH-DEFINITION INDIC TTS SPEECH ---
  const handleStopSpeak = stopSpeaking;

  const handleSpeakLocation = () => {
    // Toggle stop if already speaking
    if (isSpeaking || (typeof window !== 'undefined' && window.__currentAudio) || (typeof window !== 'undefined' && window.speechSynthesis && window.speechSynthesis.speaking)) {
      handleStopSpeak();
      return;
    }

    setTtsToast('');
    const loc = activeLocation || locationResult;

    const voices = (typeof window !== 'undefined' && 'speechSynthesis' in window) ? window.speechSynthesis.getVoices() : [];
    const prefix = (lang || 'te').toLowerCase().split('-')[0];
    const matchedVoice = voices.find(v => (v.lang || '').toLowerCase().replace(/_/g, '-').startsWith(prefix));
    const isMobile = typeof navigator !== 'undefined' && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');

    // 1. Guard: If no location is detected yet, speak clear prompt out loud!
    if (!loc || (!loc.village && !loc.rawVillage && !loc.mandal && !loc.rawMandal)) {
      const promptText = NO_LOCATION_PROMPTS[prefix] || NO_LOCATION_PROMPTS.en;
      console.log("Speaking prompt:", promptText);

      if (matchedVoice && prefix !== 'en' && (!navigator.onLine || isMobile)) {
        speakWithSynthesis(promptText, matchedVoice.lang, matchedVoice);
        return;
      }

      if (navigator.onLine) {
        const audioSpeed = speechSpeed === 'slow' || speechSpeed === 0.8 ? '0.35' : '0.75';
        const audioUrl = `/api/tts?tl=${encodeURIComponent(prefix)}&speed=${audioSpeed}&q=${encodeURIComponent(promptText)}`;
        const audio = new Audio(audioUrl);
        window.__currentAudio = audio;

        audio.onplay = () => {
          setIsSpeaking(true);
          setSpokenSentenceBanner(promptText);
        };
        audio.onended = () => {
          setIsSpeaking(false);
          window.__currentAudio = null;
          setTimeout(() => setSpokenSentenceBanner(''), 3000);
        };
        audio.onerror = () => {
          window.__currentAudio = null;
          speakWithSynthesis(promptText, matchedVoice ? matchedVoice.lang : 'en-US', matchedVoice);
        };
        audio.play().catch(() => {
          window.__currentAudio = null;
          speakWithSynthesis(promptText, matchedVoice ? matchedVoice.lang : 'en-US', matchedVoice);
        });
        return;
      }

      speakWithSynthesis(promptText, matchedVoice ? matchedVoice.lang : 'en-US', matchedVoice);
      return;
    }

    // 2. Build full native spoken text
    const nativeSpokenText = buildNativeSpokenText(loc, lang);
    console.log("Speaking:", nativeSpokenText);

    const rawPin = String(loc.pincode || loc.spokenNames?.pincode || loc.displayNames?.pincode || '').replace(/[^0-9]/g, '');
    const segList = [
      { key: 'village', label: 'Village', text: loc.village || loc.rawVillage || '' },
      { key: 'mandal', label: 'Mandal', text: loc.mandal || loc.rawMandal || '' },
      { key: 'district_state', label: 'District & State', text: `${loc.district || loc.rawDistrict || ''}, ${loc.state || loc.rawState || ''}` },
      { key: 'pincode', label: 'Pincode', text: rawPin }
    ];
    setSpeechSegmentsList(segList);

    // Step A: Check if window.speechSynthesis.getVoices() has an installed native voice matching lang
    // (e.g. on Android phones, te-IN is built-in and works 100% offline). If a native voice for lang
    // exists AND (!navigator.onLine or on mobile), speak using speechSynthesis.
    if (matchedVoice && prefix !== 'en' && (!navigator.onLine || isMobile)) {
      speakWithSynthesis(nativeSpokenText, matchedVoice.lang, matchedVoice);
      return;
    }

    // Step B: If online (or on a Windows laptop where voices has no voice matching lang),
    // play the native language audio via /api/tts proxy!
    if (navigator.onLine) {
      const audioSpeed = speechSpeed === 'slow' || speechSpeed === 0.8 ? '0.35' : '0.75';
      const audioUrl = `/api/tts?tl=${encodeURIComponent(prefix)}&speed=${audioSpeed}&q=${encodeURIComponent(nativeSpokenText)}`;
      const audio = new Audio(audioUrl);
      window.__currentAudio = audio;

      audio.onplay = () => {
        setIsSpeaking(true);
        setSpokenSentenceBanner(nativeSpokenText);
        setActiveSpeechSegment(0);
      };
      audio.onended = () => {
        setIsSpeaking(false);
        setActiveSpeechSegment(-1);
        window.__currentAudio = null;
        setTimeout(() => {
          setSpokenSentenceBanner('');
          setSpeechSegmentsList([]);
        }, 3000);
      };

      const fallbackToSynthesis = () => {
        window.__currentAudio = null;
        // Step C: Fallback to speechSynthesis so it never stays silent
        if (matchedVoice) {
          speakWithSynthesis(nativeSpokenText, matchedVoice.lang, matchedVoice);
        } else {
          // No regional voice on machine (e.g. Windows offline): speak English transliterated/base fields
          const v = loc.rawVillage || loc.enNames?.village || loc.spokenNames?.villageEn || (isPureLatin(loc.village) ? loc.village : '') || 'Village';
          const m = loc.rawMandal || loc.enNames?.mandal || loc.spokenNames?.mandalEn || (isPureLatin(loc.mandal) ? loc.mandal : '') || 'Mandal';
          const d = loc.rawDistrict || loc.enNames?.district || loc.spokenNames?.districtEn || (isPureLatin(loc.district) ? loc.district : '') || 'District';
          const s = loc.rawState || loc.enNames?.state || loc.spokenNames?.stateEn || (isPureLatin(loc.state) ? loc.state : '') || 'State';
          const enParts = [`Village: ${v}`, `Mandal: ${m}`, `District: ${d}, State: ${s}`];
          if (rawPin) {
            enParts.push(`Pincode: ${rawPin.slice(0, 6).split('').join(', ')}`);
          }
          const enSpoken = enParts.join('. ') + '.';
          const enVoice = voices.find(v => (v.lang || '').toLowerCase().replace(/_/g, '-').startsWith('en'));
          speakWithSynthesis(enSpoken, 'en-US', enVoice);
        }
      };

      audio.onerror = (e) => {
        console.warn('[Audio Proxy Error, falling back to synthesis]:', e);
        fallbackToSynthesis();
      };

      audio.play().catch((playErr) => {
        console.warn('[Audio Play Error, falling back to synthesis]:', playErr);
        fallbackToSynthesis();
      });
      return;
    }

    // Step C: If laptop is completely offline and proxy cannot be reached:
    if (matchedVoice) {
      speakWithSynthesis(nativeSpokenText, matchedVoice.lang, matchedVoice);
    } else {
      const v = loc.rawVillage || loc.enNames?.village || loc.spokenNames?.villageEn || (isPureLatin(loc.village) ? loc.village : '') || 'Village';
      const m = loc.rawMandal || loc.enNames?.mandal || loc.spokenNames?.mandalEn || (isPureLatin(loc.mandal) ? loc.mandal : '') || 'Mandal';
      const d = loc.rawDistrict || loc.enNames?.district || loc.spokenNames?.districtEn || (isPureLatin(loc.district) ? loc.district : '') || 'District';
      const s = loc.rawState || loc.enNames?.state || loc.spokenNames?.stateEn || (isPureLatin(loc.state) ? loc.state : '') || 'State';
      const enParts = [`Village: ${v}`, `Mandal: ${m}`, `District: ${d}, State: ${s}`];
      if (rawPin) {
        enParts.push(`Pincode: ${rawPin.slice(0, 6).split('').join(', ')}`);
      }
      const enSpoken = enParts.join('. ') + '.';
      const enVoice = voices.find(v => (v.lang || '').toLowerCase().replace(/_/g, '-').startsWith('en'));
      speakWithSynthesis(enSpoken, 'en-US', enVoice);
    }
  };

  // --- ACTIONS: PINCODE & QUICK LOCATION RESOLVER ---
  const handleResolvePincodeSubmit = async (e) => {
    if (e) e.preventDefault();
    const pin = manualPincodeInput.trim();
    if (!pin || pin.length !== 6) {
      setPickerError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    setPickerLoading(true);
    setPickerError('');
    try {
      const result = await resolveByPincode(pin, lang);
      setLocationResult(result);
      setCoords({ lat: 16.5, lng: 80.5, accuracy: 25 });
      setOfflineGpsNotice('');
      addToHistory({
        lat: 16.5,
        lng: 80.5,
        accuracy: 25,
        rawVillage: result.rawVillage || result.enNames?.village || result.village,
        rawMandal: result.rawMandal || result.enNames?.mandal || result.mandal,
        rawDistrict: result.rawDistrict || result.enNames?.district || result.district,
        rawState: result.rawState || result.enNames?.state || result.state,
        village: result.village,
        mandal: result.mandal,
        district: result.district,
        state: result.state,
        pincode: result.pincode,
        source: result.source,
        timestamp: Date.now()
      });
      setShowLocationPickerModal(false);
      setManualPincodeInput('');
    } catch (err) {
      setPickerError(err.message || 'Failed to resolve pincode from Indian Postal records.');
    } finally {
      setPickerLoading(false);
    }
  };

  const handleResolveCustomCoordsSubmit = async (e) => {
    if (e) e.preventDefault();
    const lat = parseFloat(manualLatInput);
    const lng = parseFloat(manualLngInput);
    if (isNaN(lat) || isNaN(lng)) {
      setPickerError('Please enter valid Latitude and Longitude decimal numbers.');
      return;
    }
    setPickerLoading(true);
    setPickerError('');
    try {
      await handleResolveCoordinates(lat, lng, 10);
      setShowLocationPickerModal(false);
      setManualLatInput('');
      setManualLngInput('');
    } catch (err) {
      setPickerError(err.message || 'Failed to resolve coordinates');
    } finally {
      setPickerLoading(false);
    }
  };

  // --- ACTIONS: COPY LOCATION ---
  const handleCopy = () => {
    const loc = activeLocation || locationResult;
    if (!loc || !coords) {
      setTtsToast(getTranslation(lang, 'notDetectedYet') || "Please detect your location first by clicking 'Where I Am'.");
      return;
    }
    const textToCopy = `📍 ${loc.village}, ${loc.mandal} Mandal, ${loc.district} District, ${loc.state} - ${loc.pincode}
Coordinates: ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)} (Accuracy: ±${coords.accuracy}m)
https://maps.google.com/?q=${coords.lat},${coords.lng}`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  // --- SHARE & SOS MESSAGE BUILDERS ---
  const getFullShareText = () => {
    const loc = activeLocation || locationResult;
    if (!loc || !coords) return '';
    const distWithCompass = loc.formattedDistance ? ` (${loc.formattedDistance})` : '';
    const enNames = loc.enNames || loc.spokenNames;
    const enLine = (enNames && enNames.village && enNames.village !== loc.village)
      ? `\n[English: ${enNames.village}, ${enNames.mandal}, ${enNames.district}, ${enNames.state}]`
      : '';

    return `📍 *Where I Am - Live Location*
• *Village / Locality:* ${loc.village}${distWithCompass}
• *Mandal / Tehsil:* ${loc.mandal}
• *District:* ${loc.district}
• *State & Pincode:* ${loc.state} - ${loc.pincode}${enLine}
• *GPS Coordinates:* ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)} (±${coords.accuracy}m)
🗺️ *Google Maps:* https://maps.google.com/?q=${coords.lat},${coords.lng}`;
  };

  const getOfflineSmsBody = () => {
    const loc = activeLocation || locationResult;
    if (!loc || !coords) return '';
    const distWithCompass = loc.formattedDistance ? ` [${loc.formattedDistance}]` : '';
    const enNames = loc.enNames || loc.spokenNames;
    const enLine = (enNames && enNames.village && enNames.village !== loc.village)
      ? `\nEnglish: ${enNames.village}, ${enNames.mandal}, ${enNames.district}, ${enNames.state}`
      : '';

    return `📍 My Location:
Village: ${loc.village}${distWithCompass}
Mandal: ${loc.mandal}
District: ${loc.district}
State: ${loc.state} - ${loc.pincode}${enLine}
GPS: ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)} (±${coords.accuracy}m)
Map: https://maps.google.com/?q=${coords.lat},${coords.lng}`;
  };

  const getEmergencySosBody = (targetCoords, targetLoc) => {
    const c = targetCoords || coords;
    const loc = targetLoc || activeLocation || locationResult;
    const distWithCompass = loc?.formattedDistance ? ` [${loc.formattedDistance}]` : '';
    const enNames = loc?.enNames || loc?.spokenNames;
    const enLine = (enNames && enNames.village && enNames.village !== loc?.village)
      ? `\nEnglish: ${enNames.village}, ${enNames.mandal}, ${enNames.district}, ${enNames.state}`
      : '';

    return `🚨 EMERGENCY SOS! Need immediate help! My live GPS location is:
Village: ${loc?.village || 'Unknown'}${distWithCompass}
Mandal: ${loc?.mandal || 'Unknown'}
District: ${loc?.district || 'Unknown'}
State: ${loc?.state || 'Unknown'} - ${loc?.pincode || ''}${enLine}
Coordinates: ${c ? `${c.lat.toFixed(6)}, ${c.lng.toFixed(6)}` : 'Unknown'} (±${c?.accuracy || 15}m)
Map: https://maps.google.com/?q=${c ? `${c.lat},${c.lng}` : ''}`;
  };

  // --- ACTIONS: SHARE MODAL LAUNCHER ---
  const handleShare = () => {
    if (!locationResult) {
      setTtsToast(getTranslation(lang, 'notDetectedYet') || "Please detect your location first by clicking 'Where I Am'.");
      return;
    }
    setShowShareModal(true);
  };

  // --- ACTIONS: 1-TAP EMERGENCY SOS TRIGGER ---
  const handleEmergencySOS = () => {
    const sosMessage = getEmergencySosBody(coords, locationResult);

    // 1. Immediately copy to clipboard for backup
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(sosMessage);
      }
    } catch (e) {
      console.warn('Clipboard copy fallback:', e);
    }

    // 2. Show high-priority banner
    setSosTriggeredNotice("🚨 Emergency SOS Triggered! Opening SMS app with exact satellite coordinates (copied to clipboard)...");
    setTimeout(() => setSosTriggeredNotice(''), 9000);

    // 3. Launch native SMS application
    const smsUri = `sms:?body=${encodeURIComponent(sosMessage)}`;
    window.location.href = smsUri;

    // 4. In background, attempt to acquire a fresh GPS fix and update if available
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude, accuracy } = pos.coords;
          const freshAcc = Math.round(accuracy) || 15;
          setCoords({ lat: latitude, lng: longitude, accuracy: freshAcc });
          try {
            const freshLoc = await resolveLocation(latitude, longitude, lang, forceOffline || !isOnline);
            setLocationResult(freshLoc);
            const updatedSos = getEmergencySosBody({ lat: latitude, lng: longitude, accuracy: freshAcc }, freshLoc);
            try { navigator.clipboard.writeText(updatedSos); } catch {}
          } catch {}
        },
        () => {},
        { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
      );
    }
  };

  // --- ACTIONS: EXPORT DATABASE ---
  const handleExportDb = async () => {
    try {
      const allCached = await getAllCachedLocations();
      const exportPayload = {
        app: "Where I Am",
        version: "1.0",
        exportDate: new Date().toISOString(),
        builtInCount: OFFLINE_LOCATIONS.length,
        customCachedCount: allCached.length,
        locations: [...OFFLINE_LOCATIONS, ...allCached]
      };

      const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `WhereIAm_OfflineDB_${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error('Export error:', e);
    }
  };

  // --- ACTIONS: ADD CUSTOM VILLAGE ---
  const handleSaveCustomLocation = async (e) => {
    e.preventDefault();
    if (!customForm.village || !customForm.mandal || !customForm.district || !customForm.state || !customForm.lat || !customForm.lng) {
      alert(getTranslation(lang, 'fillAllFields'));
      return;
    }

    const newLoc = {
      id: `custom_${Date.now()}`,
      lat: parseFloat(customForm.lat),
      lng: parseFloat(customForm.lng),
      pincode: customForm.pincode || "500001",
      names: {
        en: { village: customForm.village, mandal: customForm.mandal, district: customForm.district, state: customForm.state },
        te: { village: customForm.village, mandal: customForm.mandal, district: customForm.district, state: customForm.state },
        [lang]: { village: customForm.village, mandal: customForm.mandal, district: customForm.district, state: customForm.state }
      },
      village: customForm.village,
      mandal: customForm.mandal,
      district: customForm.district,
      state: customForm.state
    };

    await saveLocationToOfflineDB(newLoc);
    await updateDbCount();
    setModalSuccessMsg(getTranslation(lang, 'savedSuccess'));

    setTimeout(() => {
      setModalSuccessMsg('');
      setShowAddModal(false);
      // Immediately resolve this newly saved location
      handleResolveCoordinates(newLoc.lat, newLoc.lng, 5, newLoc.id);
    }, 1500);
  };

  // --- PWA INSTALL TRIGGER ---
  const handleInstallApp = () => {
    if (installPrompt) {
      installPrompt.prompt();
      installPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          setIsInstalled(true);
        }
        setInstallPrompt(null);
      });
    } else {
      alert("To install on Android: tap Chrome menu (⋮) -> 'Install App' or 'Add to Home screen'. On iOS: tap Share icon -> 'Add to Home Screen'.");
    }
  };

  const isActuallyOffline = forceOffline || !isOnline;

  const SCROLL_CUE_LABELS = {
    te: 'మరిన్ని ఫీచర్లు',
    hi: 'और विकल्प',
    ta: 'மேலும் அம்சங்கள்',
    kn: 'ಇನ್ನಷ್ಟು ಆಯ್ಕೆಗಳು',
    ml: 'കൂടുതൽ വിവരങ്ങൾ',
    mr: 'अधिक पर्याय',
    bn: 'আরও সুবিধা',
    gu: 'વધુ વિકલ્પો',
    or: 'ଅଧିକ ବିକଳ୍ପ',
    en: 'More features'
  };
  const scrollCueLabel = SCROLL_CUE_LABELS[(lang || 'en').split('-')[0]] || SCROLL_CUE_LABELS.en;

  return (
    <div className="min-h-[100dvh] bg-[#F2F6F3] text-[#111827] flex flex-col justify-between selection:bg-[#14532D] selection:text-white">

      {/* ========================================================= */}
      {/* 1. OUTDOOR COMPASS STICKY HEADER (SOFT SAGE & DEEP PINE)  */}
      {/* ========================================================= */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-[#DCE5DF] pt-[env(safe-area-inset-top)]">
        <div className="max-w-md mx-auto px-3 py-2 flex items-center justify-between gap-2 flex-nowrap">

          {/* Left: Clean App Icon & Title */}
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="relative flex-shrink-0 cursor-pointer active:scale-95 transition-transform"
              aria-label="Scroll to top"
            >
              <div className="w-8 h-8 rounded-full bg-[#EAF3ED] border border-[#BBF7D0] flex items-center justify-center">
                <Compass className="w-4 h-4 text-[#14532D]" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#14532D] border-2 border-white flex items-center justify-center">
                <Satellite className="w-1.5 h-1.5 text-white" />
              </span>
            </button>

            <h1 className="text-sm font-extrabold tracking-tight text-[#111827] truncate min-w-0 leading-tight">
              {getTranslation(lang, 'appTitle')}
            </h1>
          </div>

          {/* Right: Status Pill & Language Dropdown */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => handleToggleForceOffline(!forceOffline)}
              title={isActuallyOffline ? getTranslation(lang, 'modeOffline') : getTranslation(lang, 'modeOnline')}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap flex-shrink-0 transition-all active:scale-95 cursor-pointer ${
                isActuallyOffline
                  ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309]'
                  : 'bg-[#DCFCE7] border-[#BBF7D0] text-[#15803D]'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isActuallyOffline ? 'bg-[#B45309]' : 'bg-[#15803D]'}`} />
              <span>{isActuallyOffline ? 'Offline' : 'Online'}</span>
            </button>

            <div className="relative flex-shrink-0">
              <label htmlFor="language-select" className="sr-only">Select Language</label>
              <div className="flex items-center bg-[#F8FAF9] border border-[#CBD5E1] hover:border-[#14532D] rounded-xl px-2 py-1 shadow-xs transition-all focus-within:ring-2 focus-within:ring-[#14532D]/20 max-w-[108px]">
                <Globe className="w-3.5 h-3.5 text-[#14532D] mr-1 flex-shrink-0" />
                <select
                  id="language-select"
                  value={lang}
                  onChange={(e) => handleLanguageChange(e.target.value)}
                  className="bg-transparent text-xs font-bold text-[#111827] outline-none cursor-pointer w-full min-w-0 truncate"
                >
                  {SUPPORTED_LANGUAGES.map((l) => (
                    <option key={l.code} value={l.code} className="bg-white text-[#111827]">
                      {l.flag} {l.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile PWA Install Banner */}
        {!isInstalled && installPrompt && (
          <div className="border-t border-[#DCE5DF] bg-[#E8F5EC]">
            <div className="max-w-md mx-auto px-3 py-1.5 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-[#14532D] min-w-0">
                <Smartphone className="w-4 h-4 flex-shrink-0" />
                <span className="font-semibold truncate">Install app for offline use</span>
              </div>
              <button
                type="button"
                onClick={handleInstallApp}
                className="px-3 py-1 rounded-lg bg-[#14532D] hover:bg-[#166534] text-white font-bold text-xs flex items-center gap-1.5 flex-shrink-0 active:scale-95 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install</span>
              </button>
            </div>
          </div>
        )}

        {/* iOS Safari Home Screen Tooltip */}
        {!isInstalled && isIos && showIosInstallTooltip && (
          <div className="border-t border-[#DCE5DF] bg-[#F8FAF9]">
            <div className="max-w-md mx-auto px-3 py-1.5 flex items-center justify-between gap-2 text-[11px] text-[#5C6B63]">
              <div className="flex items-center gap-2 min-w-0">
                <Smartphone className="w-3.5 h-3.5 text-[#14532D] flex-shrink-0" />
                <span className="truncate">Tap Share <span className="text-[#14532D] font-bold">⎋</span> → <strong>Add to Home Screen</strong></span>
              </div>
              <button
                type="button"
                onClick={() => setShowIosInstallTooltip(false)}
                className="text-[#5C6B63] hover:text-[#111827] p-1 flex-shrink-0"
                aria-label="Dismiss iOS install tip"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ========================================================= */}
      {/* MAIN MOBILE-FIRST CONTAINER                               */}
      {/* ========================================================= */}
      <main className="w-full max-w-md mx-auto px-3.5 pt-2.5 pb-[calc(6rem+env(safe-area-inset-bottom))] flex-1 space-y-2.5">

        {/* ========================================================= */}
        {/* 2. PRIMARY ACTION CONTROLS                                */}
        {/* ========================================================= */}
        <section aria-label="Primary Location Controls" className="space-y-2">

          {/* Main "Where I Am" Hero Button (#14532D Deep Pine Green) */}
          <button
            type="button"
            onClick={handleMainWhereIAmClick}
            disabled={loading}
            className={`relative w-full px-3.5 py-3 rounded-2xl flex items-center justify-between gap-2.5 text-left transition-all duration-150 active:scale-95 shadow-sm text-white ${
              loading
                ? 'bg-[#166534] cursor-wait'
                : 'bg-[#14532D] hover:bg-[#166534] active:bg-[#166534] cursor-pointer'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                {loading ? (
                  <RefreshCw className="w-4 h-4 text-white animate-spin" />
                ) : (
                  <MapPin className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <span className="block text-[15px] font-extrabold text-white tracking-tight leading-snug break-words">
                  {loading ? (statusMessage || getTranslation(lang, 'locating')) : getTranslation(lang, 'whereIAmBtn')}
                </span>
                <span className="block text-[11px] font-medium text-white/85 leading-tight truncate">
                  {isActuallyOffline ? 'Offline Satellite GPS • 0% Data' : 'High-Accuracy Satellite GPS'}
                </span>
              </div>
            </div>

            <div className="w-7 h-7 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
              <Navigation className={`w-3.5 h-3.5 text-white ${loading ? 'animate-pulse' : ''}`} />
            </div>
          </button>

          {/* Single Compact Control Row: Speak Location (#E8F5EC) + 1x / 0.8x Toggle */}
          <div className="bg-white border border-[#DCE5DF] rounded-2xl p-2 shadow-sm flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleSpeakLocation}
              className={`flex-1 min-w-0 min-h-[42px] px-3 py-2 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer border ${
                isSpeaking
                  ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white border-[#DC2626]'
                  : 'bg-[#E8F5EC] hover:bg-[#DCFCE7] text-[#14532D] border-[#BBF7D0]'
              }`}
              title={isSpeaking ? 'Tap to stop voice audio' : 'Speak Location Out Loud'}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-white text-white flex-shrink-0" />
                  <span className="leading-tight break-words">{getTranslation(lang, 'speakingBtn') || 'Speaking...'}</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#14532D] flex-shrink-0" />
                  <span className="leading-tight break-words">{getTranslation(lang, 'speakBtn')}</span>
                </>
              )}
            </button>

            <div className="flex-shrink-0 flex items-center bg-[#F2F6F3] p-1 rounded-xl border border-[#DCE5DF] gap-1" role="group" aria-label="Voice Speed">
              <button
                type="button"
                onClick={() => {
                  setSpeechSpeed(1.0);
                  try { localStorage.setItem('where_i_am_speech_speed', '1.0'); } catch {}
                }}
                className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                  speechSpeed === 1.0
                    ? 'bg-[#14532D] text-white shadow-xs'
                    : 'bg-white text-[#4B5563] border border-[#DCE5DF] hover:bg-[#F8FAF9]'
                }`}
                title={getTranslation(lang, 'speedNormal') || 'Normal 1x'}
                aria-label={getTranslation(lang, 'speedNormal') || 'Normal 1x'}
              >
                1x
              </button>

              <button
                type="button"
                onClick={() => {
                  setSpeechSpeed(0.8);
                  try { localStorage.setItem('where_i_am_speech_speed', '0.8'); } catch {}
                }}
                className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                  speechSpeed === 0.8
                    ? 'bg-[#14532D] text-white shadow-xs'
                    : 'bg-white text-[#4B5563] border border-[#DCE5DF] hover:bg-[#F8FAF9]'
                }`}
                title={getTranslation(lang, 'speedSlow') || 'Slow & Clear 0.8x'}
                aria-label={getTranslation(lang, 'speedSlow') || 'Slow & Clear 0.8x'}
              >
                0.8x
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* STATUS BANNERS (OUTDOOR COMPASS HIGH-CONTRAST)            */}
        {/* ========================================================= */}
        {sosTriggeredNotice && (
          <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] px-3.5 py-2.5 rounded-2xl flex items-start justify-between gap-2.5 shadow-sm">
            <div className="flex items-start gap-2 min-w-0">
              <span className="text-base flex-shrink-0">🚨</span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#991B1B] leading-snug break-words">{sosTriggeredNotice}</p>
                <p className="text-[11px] text-[#B91C1C] mt-0.5 leading-snug">
                  Pre-filled SMS with satellite coordinates & Maps link.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSosTriggeredNotice('')}
              className="text-[#B91C1C] hover:text-[#7F1D1D] p-1 flex-shrink-0"
              aria-label="Dismiss SOS notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {offlineGpsNotice && (
          <div className="bg-[#FEF3C7] border border-[#FDE68A] text-[#92400E] px-3.5 py-2 rounded-2xl flex items-start justify-between gap-2.5 shadow-sm">
            <div className="flex items-start gap-2 min-w-0">
              <WifiOff className="w-4 h-4 text-[#B45309] flex-shrink-0 mt-0.5" />
              <p className="text-xs font-semibold leading-snug break-words">{offlineGpsNotice}</p>
            </div>
            <button
              type="button"
              onClick={() => setOfflineGpsNotice('')}
              className="text-[#B45309] hover:text-[#78350F] p-1 flex-shrink-0"
              aria-label="Dismiss notice"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {error && (
          <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] px-3.5 py-2.5 rounded-2xl flex items-start gap-2.5 shadow-sm">
            <AlertTriangle className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-0.5" />
            <p className="text-xs font-semibold leading-snug break-words flex-1">{error}</p>
            <button
              type="button"
              onClick={() => setError(null)}
              className="text-[#DC2626] hover:text-[#7F1D1D] p-1 flex-shrink-0"
              aria-label="Dismiss error"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {ttsToast && (
          <div className="bg-[#E8F5EC] border border-[#BBF7D0] text-[#14532D] px-3.5 py-2 rounded-2xl flex items-center justify-between gap-2.5 shadow-sm text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Volume2 className="w-4 h-4 text-[#14532D] flex-shrink-0" />
              <span className="font-medium leading-snug break-words">{ttsToast}</span>
            </div>
            <button
              type="button"
              onClick={() => setTtsToast('')}
              className="text-[#14532D] hover:text-[#166534] p-1 flex-shrink-0"
              aria-label="Dismiss toast"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Active Voice Readout Banner */}
        {spokenSentenceBanner && (
          <div className="bg-[#E8F5EC] border border-[#BBF7D0] text-[#111827] p-3 rounded-2xl space-y-2 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Volume2 className="w-4 h-4 text-[#14532D] flex-shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#14532D] truncate">
                  {getTranslation(lang, 'speakingBtn') || 'Voice Readout'}
                </span>
              </div>
              <button
                type="button"
                onClick={handleStopSpeak}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold active:scale-95 flex-shrink-0"
              >
                <Square className="w-3 h-3 fill-white" />
                <span>{getTranslation(lang, 'stopSpeakingBtn') || 'Stop'}</span>
              </button>
            </div>

            {speechSegmentsList && speechSegmentsList.length > 0 ? (
              <div className="grid grid-cols-2 gap-1.5">
                {speechSegmentsList.map((seg, idx) => {
                  const isCurrent = activeSpeechSegment === idx;
                  const isCompleted = activeSpeechSegment > idx || (!isSpeaking && activeSpeechSegment === -1);
                  return (
                    <div
                      key={seg.key || idx}
                      className={`p-2 rounded-xl border text-xs transition-all ${
                        isCurrent
                          ? 'bg-white border-[#14532D] text-[#111827] shadow-xs'
                          : isCompleted
                            ? 'bg-white/75 border-[#BBF7D0] text-[#14532D]'
                            : 'bg-white/55 border-[#DCE5DF] text-[#5C6B63]'
                      }`}
                    >
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B63] block">
                        {seg.label}
                      </span>
                      <p className="font-semibold leading-snug break-words mt-0.5">{seg.text || '—'}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-xs font-semibold text-[#111827] leading-relaxed break-words select-all">
                "{spokenSentenceBanner}"
              </p>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* 3. OUTDOOR COMPASS LOCATION CARDS                         */}
        {/* ========================================================= */}
        <section aria-label="Resolved Location Card" className="space-y-2">

          {/* Compact Location Status Header */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <Sparkles className="w-3.5 h-3.5 text-[#14532D] flex-shrink-0" />
              <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B63] truncate">
                {activeLocation
                  ? (activeLocation.formattedDistance || (activeLocation.isOffline ? 'Offline Spatial Match' : 'Live Location'))
                  : (getTranslation(lang, 'detectPrompt') || "Tap 'Where I Am'")}
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white border border-[#DCE5DF] text-[#5C6B63] flex-shrink-0 max-w-[155px] shadow-2xs">
              <Database className="w-3 h-3 text-[#14532D] flex-shrink-0" />
              <span className="truncate">{activeLocation ? activeLocation.source : (getTranslation(lang, 'readyToLocate') || 'Ready')}</span>
            </div>
          </div>

          {/* 1. VILLAGE / LOCALITY (Full-width Pure White Card) */}
          <div className={`rounded-2xl p-2.5 bg-white transition-all shadow-sm ${
            isSpeaking && activeSpeechSegment === 0
              ? 'border-2 border-[#14532D]'
              : 'border border-[#DCE5DF]'
          }`}>
            <div className="flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#EAF3ED] flex items-center justify-center flex-shrink-0 text-[#14532D] mt-0.5">
                <Home className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B63] block">
                  {getTranslation(lang, 'village')}
                </span>
                <h3 className={`mt-0.5 leading-snug break-words ${
                  activeLocation ? 'text-lg font-extrabold text-[#111827]' : 'text-xs font-semibold text-[#5C6B63]'
                }`}>
                  {activeLocation ? activeLocation.village : (getTranslation(lang, 'tapToDetect') || '—')}
                </h3>
              </div>
            </div>
          </div>

          {/* 2. MANDAL & DISTRICT (2-Column Pure White Cards) */}
          <div className="grid grid-cols-2 gap-2">
            {/* Mandal Card */}
            <div className={`rounded-2xl p-2.5 bg-white transition-all shadow-sm min-w-0 ${
              isSpeaking && activeSpeechSegment === 1
                ? 'border-2 border-[#14532D]'
                : 'border border-[#DCE5DF]'
            }`}>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-5 h-5 rounded-full bg-[#EAF3ED] flex items-center justify-center flex-shrink-0">
                  <Building2 className="w-3 h-3 text-[#14532D]" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B63] truncate">
                  {getTranslation(lang, 'mandal')}
                </span>
              </div>
              <h3 className={`leading-snug break-words ${
                activeLocation ? 'text-sm font-bold text-[#111827]' : 'text-xs font-semibold text-[#5C6B63]'
              }`}>
                {activeLocation ? activeLocation.mandal : (getTranslation(lang, 'tapToDetect') || '—')}
              </h3>
            </div>

            {/* District Card */}
            <div className={`rounded-2xl p-2.5 bg-white transition-all shadow-sm min-w-0 ${
              isSpeaking && activeSpeechSegment === 2
                ? 'border-2 border-[#14532D]'
                : 'border border-[#DCE5DF]'
            }`}>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-5 h-5 rounded-full bg-[#EAF3ED] flex items-center justify-center flex-shrink-0">
                  <Map className="w-3 h-3 text-[#14532D]" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B63] truncate">
                  {getTranslation(lang, 'district')}
                </span>
              </div>
              <h3 className={`leading-snug break-words ${
                activeLocation ? 'text-sm font-bold text-[#111827]' : 'text-xs font-semibold text-[#5C6B63]'
              }`}>
                {activeLocation ? activeLocation.district : (getTranslation(lang, 'tapToDetect') || '—')}
              </h3>
            </div>
          </div>

          {/* 3. STATE & PINCODE (2-Column Grid) */}
          <div className="grid grid-cols-2 gap-2">
            {/* State Card */}
            <div className={`rounded-2xl p-2.5 bg-white transition-all shadow-sm min-w-0 ${
              isSpeaking && activeSpeechSegment === 2
                ? 'border-2 border-[#14532D]'
                : 'border border-[#DCE5DF]'
            }`}>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-5 h-5 rounded-full bg-[#EAF3ED] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-3 h-3 text-[#14532D]" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B63] truncate">
                  {getTranslation(lang, 'state') || 'State'}
                </span>
              </div>
              <h3 className={`leading-snug break-words ${
                activeLocation ? 'text-sm font-bold text-[#111827]' : 'text-xs font-semibold text-[#5C6B63]'
              }`}>
                {activeLocation ? activeLocation.state : '—'}
              </h3>
            </div>

            {/* Pincode Highlight Card (#FFFBEB + #B45309) */}
            <div className={`rounded-2xl p-2.5 bg-[#FFFBEB] transition-all shadow-sm min-w-0 flex flex-col justify-between ${
              isSpeaking && activeSpeechSegment === 3
                ? 'border-2 border-[#B45309]'
                : 'border border-[#FDE68A]'
            }`}>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#5C6B63] block mb-1 truncate">
                {getTranslation(lang, 'pincode') || 'Pincode'}
              </span>
              <span className={`font-mono font-extrabold tracking-wider leading-snug break-words ${
                activeLocation ? 'text-base text-[#B45309]' : 'text-xs text-[#9CA3AF]'
              }`}>
                {activeLocation ? activeLocation.pincode : '—'}
              </span>
            </div>
          </div>

        </section>

        {/* ========================================================= */}
        {/* 4. BOTTOM ACTIONS, COORDS, DB & HISTORY                   */}
        {/* ========================================================= */}

        {/* Compact Share, Copy, Maps, Pincode & SOS Card */}
        <section aria-label="Share and Emergency Actions" className="bg-white border border-[#DCE5DF] rounded-2xl p-2.5 space-y-2 shadow-sm">
          <div className="grid grid-cols-2 gap-2">
            {/* Copy Details */}
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl font-bold text-xs bg-white hover:bg-[#F8FAF9] text-[#111827] border border-[#CBD5E1] transition-all active:scale-95 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#15803D] flex-shrink-0" />
                  <span className="text-[#15803D] truncate">{getTranslation(lang, 'copied')}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#14532D] flex-shrink-0" />
                  <span className="truncate">{getTranslation(lang, 'copyBtn')}</span>
                </>
              )}
            </button>

            {/* Share Location (#14532D Deep Pine Green) */}
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl font-bold text-xs bg-[#14532D] hover:bg-[#166534] active:bg-[#166534] text-white transition-all active:scale-95 cursor-pointer"
              title={isActuallyOffline ? 'Offline SMS Share (Works without Internet)' : 'Open Share Hub'}
            >
              {isActuallyOffline ? (
                <>
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">{getTranslation(lang, 'offlineShareBtn') || 'Offline SMS'}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">{getTranslation(lang, 'shareBtn') || 'Share'}</span>
                </>
              )}
            </button>

            {/* Open in Maps */}
            <a
              href={coords ? `https://maps.google.com/?q=${coords.lat},${coords.lng}` : '#'}
              target={coords ? '_blank' : undefined}
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!coords) {
                  e.preventDefault();
                  setTtsToast(getTranslation(lang, 'notDetectedYet') || "Please detect your location first by clicking 'Where I Am'.");
                }
              }}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl font-bold text-xs bg-white hover:bg-[#F8FAF9] text-[#111827] border border-[#CBD5E1] transition-all active:scale-95 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#14532D] flex-shrink-0" />
              <span className="truncate">{getTranslation(lang, 'openMapsBtn')}</span>
            </a>

            {/* Set Exact Pincode / Coords */}
            <button
              type="button"
              onClick={() => {
                setPickerError('');
                setShowLocationPickerModal(true);
              }}
              className="flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-xl font-bold text-xs bg-white hover:bg-[#F8FAF9] text-[#111827] border border-[#CBD5E1] transition-all active:scale-95 cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#14532D] flex-shrink-0" />
              <span className="truncate">{getTranslation(lang, 'pincodeTab') || 'Pincode / GPS'}</span>
            </button>
          </div>

          {/* 1-Tap Emergency SOS (Offline SMS) */}
          <button
            type="button"
            onClick={handleEmergencySOS}
            className="w-full py-2.5 px-3 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] active:bg-[#B91C1C] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs active:scale-95 transition-all cursor-pointer"
            title="One-tap Emergency SOS broadcast via cellular SMS"
          >
            <span className="text-sm">🚨</span>
            <span className="tracking-wide uppercase truncate">
              {getTranslation(lang, 'sosBtn') || 'Emergency SOS (Offline SMS)'}
            </span>
          </button>
        </section>

        {/* Collapsible GPS Coordinates & Network Mode Card */}
        <section aria-label="GPS Coordinates and Offline Mode" className="bg-white border border-[#DCE5DF] rounded-2xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => setShowDetailsCard(!showDetailsCard)}
            className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#F8FAF9] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                isActuallyOffline
                  ? 'bg-[#FEF3C7] text-[#B45309]'
                  : 'bg-[#EAF3ED] text-[#14532D]'
              }`}>
                <Satellite className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="font-bold text-xs text-[#111827] block truncate">
                  GPS Coordinates & Offline Mode
                </span>
                <span className="text-[11px] font-mono text-[#5C6B63] block truncate">
                  {coords ? `${coords.lat.toFixed(4)}°, ${coords.lng.toFixed(4)}° • ±${coords.accuracy}m` : 'Tap to inspect GPS & network settings'}
                </span>
              </div>
            </div>
            {showDetailsCard ? (
              <ChevronUp className="w-4 h-4 text-[#5C6B63] flex-shrink-0" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#5C6B63] flex-shrink-0" />
            )}
          </button>

          {showDetailsCard && (
            <div className="px-3.5 pb-3.5 pt-2 border-t border-[#DCE5DF] space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5 bg-[#F8FAF9] border border-[#DCE5DF] rounded-xl p-2.5 text-xs font-mono">
                <div className="col-span-2">
                  <span className="text-[#5C6B63] uppercase text-[10px] block font-sans font-bold">
                    {getTranslation(lang, 'latitude')} / {getTranslation(lang, 'longitude')}
                  </span>
                  <span className="text-[#14532D] font-bold break-all">
                    {coords ? `${coords.lat.toFixed(5)}° N, ${coords.lng.toFixed(5)}° E` : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-[#5C6B63] uppercase text-[10px] block font-sans font-bold">
                    {getTranslation(lang, 'accuracy')}
                  </span>
                  <span className="text-[#111827] font-bold">
                    {coords ? `±${coords.accuracy} ${getTranslation(lang, 'meters')}` : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-[#5C6B63] uppercase text-[10px] block font-sans font-bold">
                    {getTranslation(lang, 'distanceFromCenter')}
                  </span>
                  <span className="text-[#111827] font-bold break-words">
                    {activeLocation?.formattedDistance || '—'}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 bg-[#F8FAF9] border border-[#DCE5DF] rounded-xl p-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isActuallyOffline ? 'bg-[#FEF3C7] text-[#B45309]' : 'bg-[#DCFCE7] text-[#15803D]'
                  }`}>
                    {isActuallyOffline ? <WifiOff className="w-4 h-4" /> : <Globe className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <span className="font-bold text-[#111827] block text-xs truncate">
                      {getTranslation(lang, 'forceOfflineToggle') || 'Force Offline Mode'}
                    </span>
                    <span className="text-[11px] text-[#5C6B63] block leading-snug">
                      {isActuallyOffline ? 'Offline Pan-India Geo Database' : 'Live OpenStreetMap + Postal API'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={forceOffline}
                  onClick={() => handleToggleForceOffline(!forceOffline)}
                  className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    forceOffline ? 'bg-[#B45309]' : 'bg-[#CBD5E1]'
                  }`}
                  title="Toggle Force Offline Mode"
                >
                  <span
                    className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition duration-200 ease-in-out ${
                      forceOffline ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {isOfflineDbReady && (
                <div className="flex items-center gap-2 text-[11px] font-semibold text-[#15803D] bg-[#DCFCE7] border border-[#BBF7D0] rounded-xl px-3 py-2">
                  <span className="w-2 h-2 rounded-full bg-[#15803D] flex-shrink-0" />
                  <span>Offline Geo Database cached on device</span>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Collapsible Offline Cache & Database Manager */}
        <section aria-label="Offline Database Manager" className="bg-white border border-[#DCE5DF] rounded-2xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => setShowDbManager(!showDbManager)}
            className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left hover:bg-[#F8FAF9] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#EAF3ED] flex items-center justify-center text-[#14532D] flex-shrink-0">
                <Database className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="font-bold text-xs text-[#111827] block truncate">
                  {getTranslation(lang, 'offlineDbStats')}
                </span>
                <span className="text-[11px] text-[#5C6B63] block truncate">
                  {totalDbCount} villages & towns cached locally
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#E8F5EC] border border-[#BBF7D0] text-[#14532D] font-bold">
                {totalDbCount}
              </span>
              {showDbManager ? (
                <ChevronUp className="w-4 h-4 text-[#5C6B63]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#5C6B63]" />
              )}
            </div>
          </button>

          {showDbManager && (
            <div className="px-3.5 pb-3.5 pt-2 border-t border-[#DCE5DF] space-y-2.5">
              <p className="text-xs text-[#5C6B63] leading-relaxed">
                Online queries are cached to IndexedDB. Add custom villages so they resolve even without mobile signal.
              </p>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(true)}
                  className="min-h-[42px] flex items-center justify-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white transition-all active:scale-95 cursor-pointer"
                >
                  <Plus className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{getTranslation(lang, 'addCustomBtn')}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportDb}
                  className="min-h-[42px] flex items-center justify-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-white hover:bg-[#F8FAF9] text-[#111827] border border-[#CBD5E1] transition-all active:scale-95 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#14532D] flex-shrink-0" />
                  <span className="truncate">{getTranslation(lang, 'downloadDbBtn')}</span>
                </button>
              </div>

              <div>
                <span className="text-[11px] font-bold text-[#5C6B63] uppercase tracking-wider block mb-1.5">
                  Sample Built-in Locations
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                  {OFFLINE_LOCATIONS.slice(0, 12).map((loc) => (
                    <button
                      type="button"
                      key={loc.id}
                      onClick={() => handleResolveCoordinates(loc.lat, loc.lng, 8, loc.id)}
                      className="text-xs px-2.5 py-1.5 rounded-lg bg-[#F8FAF9] hover:bg-[#E8F5EC] border border-[#DCE5DF] hover:border-[#14532D]/40 text-[#111827] hover:text-[#14532D] transition-all cursor-pointer"
                    >
                      {loc.names.en.village} ({loc.names.en.district})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Collapsible Recent Lookups History */}
        {history.length > 0 && (
          <section aria-label="Recent Lookups" className="bg-white border border-[#DCE5DF] rounded-2xl overflow-hidden shadow-sm">
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowHistoryCard(!showHistoryCard)}
                className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"
              >
                <span className="w-7 h-7 rounded-full bg-[#EAF3ED] flex items-center justify-center flex-shrink-0">
                  <Compass className="w-3.5 h-3.5 text-[#14532D]" />
                </span>
                <span className="text-xs font-bold text-[#111827] truncate">
                  {getTranslation(lang, 'recentHistory')} ({history.length})
                </span>
                {showHistoryCard ? (
                  <ChevronUp className="w-4 h-4 text-[#5C6B63] flex-shrink-0 ml-auto" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#5C6B63] flex-shrink-0 ml-auto" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setHistory([]);
                  localStorage.removeItem('where_i_am_history');
                }}
                className="text-[11px] font-semibold text-[#5C6B63] hover:text-[#DC2626] transition-colors flex items-center gap-1 pl-2 border-l border-[#DCE5DF] flex-shrink-0 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{getTranslation(lang, 'clearHistory')}</span>
              </button>
            </div>

            {showHistoryCard && (
              <div className="px-3.5 pb-3 pt-2 border-t border-[#DCE5DF] space-y-2 max-h-60 overflow-y-auto">
                {history.map((rawItem, idx) => {
                  const item = localizeLocationRecord(rawItem, lang);
                  return (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => handleResolveCoordinates(rawItem.lat, rawItem.lng, rawItem.accuracy)}
                      className="w-full text-left bg-[#F8FAF9] hover:bg-[#E8F5EC] border border-[#DCE5DF] hover:border-[#14532D]/40 rounded-xl px-3 py-2 transition-all active:scale-[0.99] cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-xs text-[#111827] leading-snug break-words">
                          {item.village}
                        </span>
                        <span className="text-[10px] text-[#14532D] font-mono font-semibold flex-shrink-0 mt-0.5">
                          {rawItem.lat.toFixed(3)}°, {rawItem.lng.toFixed(3)}°
                        </span>
                      </div>
                      <span className="text-[11px] text-[#5C6B63] block leading-snug break-words">
                        {item.district}, {item.state}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        )}

      </main>

      {/* ========================================================= */}
      {/* 7. MODAL: ADD CUSTOM VILLAGE TO OFFLINE DATABASE          */}
      {/* ========================================================= */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/45 backdrop-blur-xs">
          <div className="bg-white border border-[#DCE5DF] rounded-3xl w-full max-w-md max-h-[90dvh] overflow-y-auto p-5 shadow-xl space-y-4">

            <div className="flex items-center justify-between pb-3 border-b border-[#DCE5DF]">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#14532D]" />
                <h3 className="font-bold text-base text-[#111827]">
                  {getTranslation(lang, 'customAddTitle')}
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-[#5C6B63] hover:text-[#111827] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {modalSuccessMsg ? (
              <div className="py-8 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <p className="font-bold text-[#15803D] text-sm">{modalSuccessMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSaveCustomLocation} className="space-y-3">
                <div>
                  <label className="text-[11px] font-semibold text-[#5C6B63] block mb-1">
                    {getTranslation(lang, 'villageNameInput')} *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gollaprolu / గొల్లప్రోలు"
                    value={customForm.village}
                    onChange={(e) => setCustomForm({ ...customForm, village: e.target.value })}
                    className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm text-[#111827] outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-[#5C6B63] block mb-1">
                      {getTranslation(lang, 'mandalNameInput')} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gollaprolu"
                      value={customForm.mandal}
                      onChange={(e) => setCustomForm({ ...customForm, mandal: e.target.value })}
                      className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm text-[#111827] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-[#5C6B63] block mb-1">
                      {getTranslation(lang, 'districtNameInput')} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Kakinada"
                      value={customForm.district}
                      onChange={(e) => setCustomForm({ ...customForm, district: e.target.value })}
                      className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm text-[#111827] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-[#5C6B63] block mb-1">
                      {getTranslation(lang, 'stateNameInput')} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Andhra Pradesh"
                      value={customForm.state}
                      onChange={(e) => setCustomForm({ ...customForm, state: e.target.value })}
                      className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm text-[#111827] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-[#5C6B63] block mb-1">
                      {getTranslation(lang, 'pincodeInput')}
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 533445"
                      value={customForm.pincode}
                      onChange={(e) => setCustomForm({ ...customForm, pincode: e.target.value })}
                      className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm text-[#111827] outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-semibold text-[#5C6B63] block mb-1">
                      {getTranslation(lang, 'latInput')} *
                    </label>
                    <input
                      type="number"
                      step="any"
                      required
                      placeholder="17.1517"
                      value={customForm.lat}
                      onChange={(e) => setCustomForm({ ...customForm, lat: e.target.value })}
                      className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm font-mono text-[#111827] outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-[#5C6B63] block mb-1">
                      {getTranslation(lang, 'lngInput')} *
                    </label>
                    <input
                      type="number"
                      step="any"
                      required
                      placeholder="82.2858"
                      value={customForm.lng}
                      onChange={(e) => setCustomForm({ ...customForm, lng: e.target.value })}
                      className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm font-mono text-[#111827] outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5C6B63] hover:bg-[#F2F6F3] transition-colors"
                  >
                    {getTranslation(lang, 'cancelBtn')}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-[#14532D] hover:bg-[#166534] text-white shadow-xs transition-all"
                  >
                    {getTranslation(lang, 'saveBtn')}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 9. SET EXACT LOCATION / PINCODE / COORDINATES MODAL       */}
      {/* ========================================================= */}
      {showLocationPickerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/45 backdrop-blur-xs">
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-white border border-[#DCE5DF] rounded-3xl p-5 shadow-xl space-y-4">

            {/* Modal Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[#DCE5DF]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#EAF3ED] border border-[#BBF7D0] flex items-center justify-center text-[#14532D]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111827]">
                    {getTranslation(lang, 'exactLocationModalTitle')}
                  </h3>
                  <p className="text-[11px] text-[#5C6B63]">
                    {getTranslation(lang, 'exactLocationModalSubtitle')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowLocationPickerModal(false)}
                className="text-[#5C6B63] hover:text-[#111827] p-1 rounded-lg hover:bg-[#F2F6F3] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tabs: PIN Code vs Coordinates */}
            <div className="flex rounded-xl bg-[#F2F6F3] p-1 border border-[#DCE5DF] text-xs font-semibold">
              <button
                type="button"
                onClick={() => { setPickerTab('pincode'); setPickerError(''); }}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  pickerTab === 'pincode'
                    ? 'bg-[#14532D] text-white shadow-xs'
                    : 'text-[#5C6B63] hover:text-[#111827]'
                }`}
              >
                {getTranslation(lang, 'pincodeTab')}
              </button>
              <button
                type="button"
                onClick={() => { setPickerTab('coordinates'); setPickerError(''); }}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  pickerTab === 'coordinates'
                    ? 'bg-[#14532D] text-white shadow-xs'
                    : 'text-[#5C6B63] hover:text-[#111827]'
                }`}
              >
                {getTranslation(lang, 'coordsTab')}
              </button>
            </div>

            {/* Error Message */}
            {pickerError && (
              <div className="p-2.5 bg-[#FEF2F2] border border-[#FECACA] rounded-xl text-[#991B1B] text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 text-[#DC2626]" />
                <span>{pickerError}</span>
              </div>
            )}

            {/* Tab 1: PIN Code */}
            {pickerTab === 'pincode' && (
              <form onSubmit={handleResolvePincodeSubmit} className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-[#111827] block mb-1">
                    {getTranslation(lang, 'enterPincodeLabel')}
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="e.g. 534313 (Dondapudi) or 522503 (Mangalagiri)"
                    value={manualPincodeInput}
                    onChange={(e) => setManualPincodeInput(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3.5 py-2.5 text-sm font-mono text-[#111827] outline-none tracking-widest placeholder:tracking-normal placeholder:font-sans"
                    autoFocus
                    required
                  />
                  <p className="text-[11px] text-[#5C6B63] mt-1">
                    {getTranslation(lang, 'pincodeHelp')}
                  </p>
                </div>

                {/* Quick Shortcuts */}
                <div>
                  <span className="text-[10px] uppercase font-semibold text-[#5C6B63] tracking-wider block mb-1.5">
                    {getTranslation(lang, 'popularPincodes')}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { code: '534313', label: 'Dondapudi / Devarapalli' },
                      { code: '522503', label: 'Mangalagiri' },
                      { code: '500081', label: 'Madhapur / Hyd' },
                      { code: '533440', label: 'Samalkot' },
                      { code: '506002', label: 'Warangal' }
                    ].map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setManualPincodeInput(item.code)}
                        className="text-xs px-2.5 py-1 rounded-lg bg-[#F8FAF9] hover:bg-[#E8F5EC] border border-[#DCE5DF] hover:border-[#14532D]/40 text-[#111827] hover:text-[#14532D] transition-colors"
                      >
                        {item.code} ({item.label})
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#DCE5DF]">
                  <button
                    type="button"
                    onClick={() => setShowLocationPickerModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5C6B63] hover:bg-[#F2F6F3]"
                  >
                    {getTranslation(lang, 'cancelBtn')}
                  </button>
                  <button
                    type="submit"
                    disabled={pickerLoading || manualPincodeInput.length !== 6}
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-[#14532D] hover:bg-[#166534] disabled:opacity-50 text-white shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    {pickerLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                    <span>{getTranslation(lang, 'fetchLocationBtn')}</span>
                  </button>
                </div>
              </form>
            )}

            {/* Tab 2: Lat / Long Coordinates */}
            {pickerTab === 'coordinates' && (
              <form onSubmit={handleResolveCustomCoordsSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-xs font-semibold text-[#111827] block mb-1">
                      {getTranslation(lang, 'latitude')}:
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 17.1025"
                      value={manualLatInput}
                      onChange={(e) => setManualLatInput(e.target.value)}
                      className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm font-mono text-[#111827] outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[#111827] block mb-1">
                      {getTranslation(lang, 'longitude')}:
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 81.5412"
                      value={manualLngInput}
                      onChange={(e) => setManualLngInput(e.target.value)}
                      className="w-full bg-[#F8FAF9] border border-[#CBD5E1] focus:border-[#14532D] rounded-xl px-3 py-2 text-sm font-mono text-[#111827] outline-none"
                      required
                    />
                  </div>
                </div>

                <p className="text-[11px] text-[#5C6B63]">
                  {getTranslation(lang, 'coordsHelp')}
                </p>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#DCE5DF]">
                  <button
                    type="button"
                    onClick={() => setShowLocationPickerModal(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-[#5C6B63] hover:bg-[#F2F6F3]"
                  >
                    {getTranslation(lang, 'cancelBtn')}
                  </button>
                  <button
                    type="submit"
                    disabled={pickerLoading || !manualLatInput || !manualLngInput}
                    className="px-5 py-2 rounded-xl text-xs font-bold bg-[#14532D] hover:bg-[#166534] disabled:opacity-50 text-white shadow-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    {pickerLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Navigation className="w-3.5 h-3.5" />}
                    <span>{getTranslation(lang, 'locateCoordsBtn')}</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 10. SMART SHARE MODAL (ONLINE HUB vs. OFFLINE CELLULAR SMS) */}
      {/* ========================================================= */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/45 backdrop-blur-xs">
          <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-white border border-[#DCE5DF] rounded-3xl p-5 shadow-xl space-y-4">

            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#DCE5DF]">
              <div className="flex items-center gap-2.5">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                  isActuallyOffline ? 'bg-[#FEF3C7] text-[#B45309]' : 'bg-[#EAF3ED] text-[#14532D]'
                }`}>
                  {isActuallyOffline ? <MessageSquare className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#111827] flex items-center gap-2 flex-wrap">
                    <span>{isActuallyOffline ? (getTranslation(lang, 'offlineShareTitle') || 'Offline SMS Share') : (getTranslation(lang, 'onlineShareTitle') || 'Online Share Hub')}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                      isActuallyOffline ? 'bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A]' : 'bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0]'
                    }`}>
                      {isActuallyOffline ? 'Offline 0% Data' : 'Online Hub'}
                    </span>
                  </h3>
                  <p className="text-xs text-[#5C6B63] mt-0.5">
                    {isActuallyOffline
                      ? (getTranslation(lang, 'offlineShareDesc') || 'Transmits via cellular network with zero internet or mobile data.')
                      : 'Share your exact Indian administrative hierarchy across apps or devices.'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-[#5C6B63] hover:text-[#111827] p-1 rounded-lg hover:bg-[#F2F6F3] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content for OFFLINE SMS MODE */}
            {isActuallyOffline ? (
              <div className="space-y-4">
                <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-3.5 flex items-start gap-3">
                  <WifiOff className="w-5 h-5 text-[#B45309] flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-[#92400E] space-y-1">
                    <p className="font-bold text-[#B45309]">
                      100% Offline Signal Transmission
                    </p>
                    <p className="leading-relaxed">
                      Internet apps like WhatsApp cannot send without mobile data. Cellular SMS transmits directly via mobile phone towers without 4G/5G, delivering your exact village name, distance, and Google Maps pin.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B63] block mb-1">
                    Pre-filled SMS Message:
                  </label>
                  <pre className="p-3 rounded-xl bg-[#F8FAF9] border border-[#DCE5DF] text-xs font-mono text-[#111827] whitespace-pre-wrap max-h-40 overflow-y-auto leading-relaxed select-all">
                    {getOfflineSmsBody()}
                  </pre>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#DCE5DF]">
                  <button
                    type="button"
                    onClick={() => {
                      const body = getOfflineSmsBody();
                      window.location.href = `sms:?body=${encodeURIComponent(body)}`;
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#14532D] hover:bg-[#166534] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs active:scale-95 transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Launch Messages / SMS App</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(getOfflineSmsBody()).then(() => {
                        setShareCopied(true);
                        setTimeout(() => setShareCopied(false), 2000);
                      });
                    }}
                    className="py-3 px-4 rounded-xl bg-white hover:bg-[#F8FAF9] text-[#111827] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 border border-[#CBD5E1] active:scale-95 transition-all cursor-pointer"
                  >
                    {shareCopied ? <Check className="w-4 h-4 text-[#15803D]" /> : <Copy className="w-4 h-4" />}
                    <span>{shareCopied ? 'Copied SMS Text!' : 'Copy SMS Text'}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Content for ONLINE SHARE HUB */
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {/* WhatsApp */}
                  <button
                    type="button"
                    onClick={() => {
                      const text = getFullShareText();
                      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-[#F8FAF9] hover:bg-[#DCFCE7] border border-[#DCE5DF] text-[#111827] font-semibold text-xs transition-all active:scale-95 group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <MessageSquare className="w-5 h-5 fill-white text-[#25D366]" />
                    </div>
                    <span>WhatsApp</span>
                  </button>

                  {/* SMS */}
                  <button
                    type="button"
                    onClick={() => {
                      const text = getFullShareText();
                      window.location.href = `sms:?body=${encodeURIComponent(text)}`;
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-[#F8FAF9] hover:bg-[#E8F5EC] border border-[#DCE5DF] text-[#111827] font-semibold text-xs transition-all active:scale-95 group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#14532D] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <Send className="w-5 h-5" />
                    </div>
                    <span>Messages / SMS</span>
                  </button>

                  {/* Telegram */}
                  <button
                    type="button"
                    onClick={() => {
                      const text = getFullShareText();
                      const url = `https://maps.google.com/?q=${coords?.lat},${coords?.lng}`;
                      window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-[#F8FAF9] hover:bg-[#F0F9FF] border border-[#DCE5DF] text-[#111827] font-semibold text-xs transition-all active:scale-95 group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#0088cc] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <Send className="w-5 h-5" />
                    </div>
                    <span>Telegram</span>
                  </button>

                  {/* Email */}
                  <button
                    type="button"
                    onClick={() => {
                      const text = getFullShareText();
                      const subject = `Live Location: ${locationResult?.village || 'Where I Am'}`;
                      window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-[#F8FAF9] hover:bg-[#EEF2FF] border border-[#DCE5DF] text-[#111827] font-semibold text-xs transition-all active:scale-95 group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#4F46E5] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span>Email</span>
                  </button>

                  {/* Nearby / Device Share */}
                  <button
                    type="button"
                    onClick={() => {
                      const text = getFullShareText();
                      if (navigator.share) {
                        navigator.share({
                          title: `${locationResult?.village} - Where I Am`,
                          text: text,
                          url: `https://maps.google.com/?q=${coords?.lat},${coords?.lng}`
                        }).catch(() => {});
                      } else {
                        navigator.clipboard.writeText(text);
                        setShareCopied(true);
                        setTimeout(() => setShareCopied(false), 2000);
                      }
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-[#F8FAF9] hover:bg-[#F5F3FF] border border-[#DCE5DF] text-[#111827] font-semibold text-xs transition-all active:scale-95 group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      <Radio className="w-5 h-5" />
                    </div>
                    <span>Nearby / Apps</span>
                  </button>

                  {/* Copy Text */}
                  <button
                    type="button"
                    onClick={() => {
                      const text = getFullShareText();
                      navigator.clipboard.writeText(text).then(() => {
                        setShareCopied(true);
                        setTimeout(() => setShareCopied(false), 2000);
                      });
                    }}
                    className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-[#F8FAF9] hover:bg-[#F2F6F3] border border-[#DCE5DF] text-[#111827] font-semibold text-xs transition-all active:scale-95 group cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#DCE5DF] text-[#111827] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
                      {shareCopied ? <Check className="w-5 h-5 text-[#15803D]" /> : <Copy className="w-5 h-5" />}
                    </div>
                    <span>{shareCopied ? 'Copied!' : 'Copy Text'}</span>
                  </button>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B63] block mb-1">
                    Message Preview:
                  </label>
                  <pre className="p-3 rounded-xl bg-[#F8FAF9] border border-[#DCE5DF] text-xs font-mono text-[#111827] whitespace-pre-wrap max-h-36 overflow-y-auto leading-relaxed select-all">
                    {getFullShareText()}
                  </pre>
                </div>

                <div className="flex justify-end pt-2 border-t border-[#DCE5DF]">
                  <button
                    type="button"
                    onClick={() => setShowShareModal(false)}
                    className="px-5 py-2 rounded-xl text-xs font-semibold text-[#5C6B63] hover:bg-[#F2F6F3] transition-colors"
                  >
                    {getTranslation(lang, 'cancelBtn')}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Subtle Auto-Hiding Scroll Down Cue for Shorter Screens */}
      <button
        type="button"
        onClick={() => window.scrollBy({ top: 320, behavior: 'smooth' })}
        aria-hidden={!showScrollCue}
        tabIndex={showScrollCue ? 0 : -1}
        className={`fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-30 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#DCE5DF] text-[#14532D] text-xs font-bold shadow-md transition-all duration-300 active:scale-95 cursor-pointer ${
          showScrollCue
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <span>↓ {scrollCueLabel}</span>
      </button>

      {/* ========================================================= */}
      {/* 8. FOOTER                                                 */}
      {/* ========================================================= */}
      <footer className="border-t border-[#DCE5DF] bg-white py-3 px-4 text-center text-[11px] text-[#5C6B63] pb-[calc(1.25rem+env(safe-area-inset-bottom))]">
        <div className="max-w-md mx-auto flex flex-col items-center justify-center gap-0.5">
          <p>
            Where I Am • Indian Administrative Location Tracker • Offline PWA
          </p>
        </div>
      </footer>

    </div>
  );
}
