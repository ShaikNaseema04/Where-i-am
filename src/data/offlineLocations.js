/**
 * Built-in Offline Spatial Dataset for Indian Administrative Hierarchy
 * Covers diverse villages/towns across AP, Telangana, Tamil Nadu, Karnataka,
 * Kerala, Maharashtra, Uttar Pradesh, West Bengal, Gujarat, and Odisha.
 */

export const OFFLINE_LOCATIONS = [
  // --- ANDHRA PRADESH ---
  {
    id: "ap-guntur-mangalagiri",
    lat: 16.4357,
    lng: 80.5694,
    pincode: "522503",
    names: {
      en: { village: "Mangalagiri", mandal: "Mangalagiri", district: "Guntur", state: "Andhra Pradesh" },
      te: { village: "మంగళగిరి", mandal: "మంగళగిరి", district: "గుంటూరు", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "मंगलगिरि", mandal: "मंगलगिरि", district: "गुंटूर", state: "आंध्र प्रदेश" },
      ta: { village: "மங்களகிரி", mandal: "மங்களகிரி", district: "குண்டூர்", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಮಂಗಳಗಿರಿ", mandal: "ಮಂಗಳಗಿರಿ", district: "ಗುಂಟೂರು", state: "ಆಂಧ್ರಪ್ರದೇಶ" },
      ml: { village: "മംഗളഗിരി", mandal: "മംഗളഗിരി", district: "ഗുണ്ടൂർ", state: "ആന്ധ്രാപ്രദേശ്" },
      mr: { village: "मंगलगिरी", mandal: "मंगलगिरी", district: "गुंटूर", state: "आंध्र प्रदेश" },
      bn: { village: "মঙ্গলাগিরি", mandal: "মঙ্গলাগিরি", district: "গুন্টুর", state: "অন্ধ্রপ্রদেশ" },
      gu: { village: "મંગલાગિરી", mandal: "મંગલાગિરી", district: "ગુંટૂર", state: "આંધ્રપ્રદેશ" },
      or: { village: "ମଙ୍ଗଳାଗିରି", mandal: "ମଙ୍ଗଳାଗିରି", district: "ଗୁଣ୍ଟୁର", state: "ଆନ୍ଧ୍ରପ୍ରଦେଶ" }
    }
  },
  {
    id: "ap-guntur-amaravati",
    lat: 16.5746,
    lng: 80.3577,
    pincode: "522020",
    names: {
      en: { village: "Amaravati Village", mandal: "Amaravati", district: "Guntur", state: "Andhra Pradesh" },
      te: { village: "అమరావతి గ్రామం", mandal: "అమరావతి", district: "గుంటూరు", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "अमरावती गाँव", mandal: "अमरावती", district: "गुंटूर", state: "आंध्र प्रदेश" },
      ta: { village: "அமராவதி கிராமம்", mandal: "அமராவதி", district: "குண்டூர்", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಅಮರಾವತಿ ಗ್ರಾಮ", mandal: "ಅಮರಾವತಿ", district: "ಗುಂಟೂರು", state: "ಆಂಧ್ರಪ್ರದೇಶ" },
      ml: { village: "അമരാവതി ഗ്രാമം", mandal: "അമരാവതി", district: "ഗുണ്ടൂർ", state: "ആന്ധ്രാപ്രദേശ്" },
      mr: { village: "अमरावती गाव", mandal: "अमरावती", district: "गुंटूर", state: "आंध्र प्रदेश" },
      bn: { village: "অমরাবতী গ্রাম", mandal: "অমরাবতী", district: "গুন্টুর", state: "অন্ধ্রপ্রদেশ" },
      gu: { village: "અમરાવતી ગામ", mandal: "અમરાવતી", district: "ગુંટૂર", state: "આંધ્રપ્રદેશ" },
      or: { village: "ଅମରାବତୀ ଗ୍ରାମ", mandal: "ଅମରାବତୀ", district: "ଗୁଣ୍ଟୁର", state: "ଆନ୍ଧ୍ରପ୍ରଦେଶ" }
    }
  },
  {
    id: "ap-guntur-tenali",
    lat: 16.2437,
    lng: 80.6400,
    pincode: "522201",
    names: {
      en: { village: "Tenali Town", mandal: "Tenali", district: "Guntur", state: "Andhra Pradesh" },
      te: { village: "తెనాలి", mandal: "తెనాలి", district: "గుంటూరు", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "तेनाली", mandal: "तेनाली", district: "गुंटूर", state: "आंध्र प्रदेश" },
      ta: { village: "தெனாலி", mandal: "தெனாலி", district: "குண்டூர்", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ತೆನಾಲಿ", mandal: "ತೆನಾಲಿ", district: "ಗುಂಟೂರು", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-westgodavari-dondapudi",
    lat: 17.21125,
    lng: 81.54621,
    pincode: "534318",
    rawVillage: "Dondapudi",
    rawMandal: "Gopalapuram",
    rawDistrict: "West Godavari",
    rawState: "Andhra Pradesh",
    names: {
      en: { village: "Dondapudi", mandal: "Gopalapuram", district: "West Godavari", state: "Andhra Pradesh" },
      te: { village: "దొండపూడి", mandal: "గోపాలపురం", district: "పశ్చిమ గోదావరి", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "डोंडापुड़ी", mandal: "गोपालपुरम", district: "पश्चिम गोदावरी", state: "आंध्र प्रदेश" },
      ta: { village: "தொண்டபுடி", mandal: "கோபாலபுரம்", district: "மேற்கு கோதாவரி", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ದೊಂಡಪುಡಿ", mandal: "ಗೋಪಾಲಪುರಂ", district: "ಪಶ್ಚಿಮ ಗೋದಾವರಿ", state: "ಆಂಧ್ರಪ್ರದೇಶ" },
      ml: { village: "ദൊണ്ടപുടി", mandal: "ഗോപാലപുരം", district: "പശ്ചിമ ഗോദാവരി", state: "ആന്ധ്രാപ്രദേശ്" },
      mr: { village: "डोंडापुडी", mandal: "गोपालपुरम", district: "पश्चिम गोदावरी", state: "आंध्र प्रदेश" },
      bn: { village: "ডোন্ডাপুডি", mandal: "গোপালপুরম", district: "পশ্চিম গোদাবরী", state: "অন্ধ্রপ্রদেশ" },
      gu: { village: "ડોન્ડાપુડી", mandal: "ગોપાલપુરમ", district: "પશ્ચિમ ગોદાવરી", state: "આંધ્રપ્રદેશ" },
      or: { village: "ଡୋଣ୍ଡାପୁଡ଼ି", mandal: "ଗୋପାଳପୁରମ", district: "ପଶ୍ଚିମ ଗୋଦାବରୀ", state: "ଆନ୍ଧ୍ରପ୍ରଦେଶ" }
    }
  },
  {
    id: "ap-kakinada-samalkot",
    lat: 17.0539,
    lng: 82.1695,
    pincode: "533440",
    names: {
      en: { village: "Samalkot", mandal: "Samalkot", district: "Kakinada", state: "Andhra Pradesh" },
      te: { village: "సామర్లకోట", mandal: "సామర్లకోట", district: "కాకినాడ", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "सामलकोट", mandal: "सामलकोट", district: "काकीनाडा", state: "आंध्र प्रदेश" },
      ta: { village: "சமல்கோட்", mandal: "சமல்கோட்", district: "காக்கிநாடா", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಸಾಮಲಕೋಟ", mandal: "ಸಾಮಲಕೋಟ", district: "ಕಾಕಿನಾಡ", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-kakinada-gollaprolu",
    lat: 17.1517,
    lng: 82.2858,
    pincode: "533445",
    names: {
      en: { village: "Gollaprolu", mandal: "Gollaprolu", district: "Kakinada", state: "Andhra Pradesh" },
      te: { village: "గొల్లప్రోలు", mandal: "గొల్లప్రోలు", district: "కాకినాడ", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "गोल्लाप्रोलु", mandal: "गोल्लाप्रोलु", district: "काकीनाडा", state: "आंध्र प्रदेश" },
      ta: { village: "கொல்லப்ரோலு", mandal: "கொல்லப்ரோலு", district: "காக்கிநாடா", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಗೊಲ್ಲಪ್ರೋಲು", mandal: "ಗೊಲ್ಲಪ್ರೋಲು", district: "ಕಾಕಿನಾಡ", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-chittoor-kuppam",
    lat: 12.7505,
    lng: 78.3662,
    pincode: "517425",
    names: {
      en: { village: "Kuppam Rural", mandal: "Kuppam", district: "Chittoor", state: "Andhra Pradesh" },
      te: { village: "కుప్పం గ్రామీణ", mandal: "కుప్పం", district: "చిత్తూరు", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "कुप्पम ग्रामीण", mandal: "कुप्पम", district: "चित्तूर", state: "आंध्र प्रदेश" },
      ta: { village: "குப்பம்", mandal: "குப்பம்", district: "சித்தூர்", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಕುಪ್ಪಂ", mandal: "ಕುಪ್ಪಂ", district: "ಚಿತ್ತೂರು", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-chittoor-palamaner",
    lat: 13.2008,
    lng: 78.7511,
    pincode: "517408",
    names: {
      en: { village: "Palamaner", mandal: "Palamaner", district: "Chittoor", state: "Andhra Pradesh" },
      te: { village: "పలమనేరు", mandal: "పలమనేరు", district: "చిత్తూరు", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "पलमनेर", mandal: "पलमनेर", district: "चित्तूर", state: "आंध्र प्रदेश" },
      ta: { village: "பலமனேர்", mandal: "பலமனேர்", district: "சித்தூர்", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಪಲಮನೇರು", mandal: "ಪಲಮನೇರು", district: "ಚಿತ್ತೂರು", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-krishna-gudivada",
    lat: 16.4344,
    lng: 80.9930,
    pincode: "521301",
    names: {
      en: { village: "Gudivada Rural", mandal: "Gudivada", district: "Krishna", state: "Andhra Pradesh" },
      te: { village: "గుడివాడ రూరల్", mandal: "గుడివాడ", district: "కృష్ణా", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "गुडिवाडा", mandal: "गुडिवाडा", district: "कृष्णा", state: "आंध्र प्रदेश" },
      ta: { village: "குடிவாடா", mandal: "குடிவாடா", district: "கிருஷ்ணா", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಗುಡಿವಾಡ", mandal: "ಗುಡಿವಾಡ", district: "ಕೃಷ್ಣಾ", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-krishna-pamarru",
    lat: 16.3262,
    lng: 80.9634,
    pincode: "521157",
    names: {
      en: { village: "Pamarru", mandal: "Pamarru", district: "Krishna", state: "Andhra Pradesh" },
      te: { village: "పామర్రు", mandal: "పామర్రు", district: "కృష్ణా", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "पामर्रु", mandal: "पामर्रु", district: "कृष्णा", state: "आंध्र प्रदेश" },
      ta: { village: "பாமற்று", mandal: "பாமற்று", district: "கிருஷ்ணா", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಪಾಮರ್ರು", mandal: "ಪಾಮರ್ರು", district: "ಕೃಷ್ಣಾ", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-vizag-bheemili",
    lat: 17.8913,
    lng: 83.4532,
    pincode: "531163",
    names: {
      en: { village: "Bheemunipatnam (Bheemili)", mandal: "Bheemunipatnam", district: "Visakhapatnam", state: "Andhra Pradesh" },
      te: { village: "భీమునిపట్నం (భీమిలి)", mandal: "భీమునిపట్నం", district: "విశాఖపట్నం", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "भीमुनिपटनम (भीमिली)", mandal: "भीमुनिपटनम", district: "विशाखापत्तनम", state: "आंध्र प्रदेश" },
      ta: { village: "பீமுனிபட்டினம்", mandal: "பீமுனிபட்டினம்", district: "விசாகப்பட்டினம்", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಭೀಮುನಿಪಟ್ನಂ", mandal: "ಭೀಮುನಿಪಟ್ನಂ", district: "ವಿಶಾಖಪಟ್ಟಣ", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-alluri-araku",
    lat: 18.3273,
    lng: 82.8775,
    pincode: "531149",
    names: {
      en: { village: "Araku Valley", mandal: "Araku Valley", district: "Alluri Sitharama Raju", state: "Andhra Pradesh" },
      te: { village: "అరకు లోయ", mandal: "అరకు లోయ", district: "అల్లూరి సీతారామరాజు", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "अराकू घाटी", mandal: "अराकू घाटी", district: "अल्लूरी सीताराम राजू", state: "आंध्र प्रदेश" },
      ta: { village: "அரக்கு பள்ளத்தாக்கு", mandal: "அரக்கு", district: "அல்லூரி சீதாராம ராஜு", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಅರಕು ಕಣಿವೆ", mandal: "ಅರಕು ಕಣಿವೆ", district: "ಅಲ್ಲೂರಿ ಸೀತಾರಾಮ ರಾಜು", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-westgodavari-bhimavaram",
    lat: 16.5449,
    lng: 81.5212,
    pincode: "534201",
    names: {
      en: { village: "Bhimavaram Rural", mandal: "Bhimavaram", district: "West Godavari", state: "Andhra Pradesh" },
      te: { village: "భీమవరం రూరల్", mandal: "భీమవరం", district: "పశ్చిమ గోదావరి", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "भीमावरम ग्रामीण", mandal: "भीमावरम", district: "पश्चिम गोदावरी", state: "आंध्र प्रदेश" },
      ta: { village: "பீமாவரம்", mandal: "பீமாவரம்", district: "மேற்கு கோதாவரி", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಭೀಮಾವರಂ", mandal: "ಭೀಮಾವರಂ", district: "ಪಶ್ಚಿಮ ಗೋದಾವರಿ", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },
  {
    id: "ap-tirupati-chandragiri",
    lat: 13.5857,
    lng: 79.3175,
    pincode: "517101",
    names: {
      en: { village: "Chandragiri", mandal: "Chandragiri", district: "Tirupati", state: "Andhra Pradesh" },
      te: { village: "చంద్రగిరి", mandal: "చంద్రగిరి", district: "తిరుపతి", state: "ఆంధ్రప్రదేశ్" },
      hi: { village: "चंद्रगिरि", mandal: "चंद्रगिरि", district: "तिरुपति", state: "आंध्र प्रदेश" },
      ta: { village: "சந்திரகிரி", mandal: "சந்திரகிரி", district: "திருப்பதி", state: "ஆந்திரப் பிரதேசம்" },
      kn: { village: "ಚಂದ್ರಗಿರಿ", mandal: "ಚಂದ್ರಗಿರಿ", district: "ತಿರುಪತಿ", state: "ಆಂಧ್ರಪ್ರದೇಶ" }
    }
  },

  // --- TELANGANA ---
  {
    id: "ts-warangal-wardhannapet",
    lat: 17.7667,
    lng: 79.6167,
    pincode: "506313",
    names: {
      en: { village: "Wardhannapet", mandal: "Wardhannapet", district: "Warangal", state: "Telangana" },
      te: { village: "వర్ధన్నపేట", mandal: "వర్ధన్నపేట", district: "వరంగల్", state: "తెలంగాణ" },
      hi: { village: "वर्धन्नापेट", mandal: "वर्धन्नापेट", district: "वारंगल", state: "तेलंगाना" },
      ta: { village: "வர்தன்னாபேட்டை", mandal: "வர்தன்னாபேட்டை", district: "வாரங்கல்", state: "தெலுங்கானா" },
      kn: { village: "ವರ್ಧನ್ನಪೇಟೆ", mandal: "ವರ್ಧನ್ನಪೇಟೆ", district: "ವಾರಂಗಲ್", state: "ತೆಲಂಗಾಣ" },
      ml: { village: "വർധന്നപേട്ട്", mandal: "വർധന്നപേട്ട്", district: "വാറങ്കൽ", state: "തെലങ്കാന" },
      mr: { village: "वर्धन्नापेठ", mandal: "वर्धन्नापेठ", district: "वारंगल", state: "तेलंगणा" },
      bn: { village: "বর্ধন্নাপেট", mandal: "বর্ধন্নাপেট", district: "ওয়ারাঙ্গল", state: "তেলেঙ্গানা" },
      gu: { village: "વર્ધન્નાપેટ", mandal: "વર્ધન્નાપેટ", district: "વારંગલ", state: "તેલંગાણા" },
      or: { village: "ବର୍ଦ୍ଧନ୍ନାପେଟ", mandal: "ବର୍ଦ୍ଧନ୍ନାପେଟ", district: "ଓ୍ବାରଙ୍ଗଲ", state: "ତେଲେଙ୍ଗାନା" }
    }
  },
  {
    id: "ts-warangal-kazipet",
    lat: 17.9814,
    lng: 79.5244,
    pincode: "506003",
    names: {
      en: { village: "Kazipet Village", mandal: "Kazipet", district: "Hanamkonda", state: "Telangana" },
      te: { village: "కాజీపేట గ్రామం", mandal: "కాజీపేట", district: "హన్మకొండ", state: "తెలంగాణ" },
      hi: { village: "काजीपेट", mandal: "काजीपेट", district: "हनमकोंडा", state: "तेलंगाना" },
      ta: { village: "காசிப்பேட்டை", mandal: "காசிப்பேட்டை", district: "ஹனம்கொண்டா", state: "தெலுங்கானா" },
      kn: { village: "ಕಾಜಿಪೇಟೆ", mandal: "ಕಾಜಿಪೇಟೆ", district: "ಹನಮಕೊಂಡ", state: "ತೆಲಂಗಾಣ" }
    }
  },
  {
    id: "ts-rangareddy-shamshabad",
    lat: 17.2605,
    lng: 78.3970,
    pincode: "501218",
    names: {
      en: { village: "Shamshabad Rural", mandal: "Shamshabad", district: "Rangareddy", state: "Telangana" },
      te: { village: "శంషాబాద్ రూరల్", mandal: "శంషాబాద్", district: "రంగారెడ్డి", state: "తెలంగాణ" },
      hi: { village: "शमशाबाद ग्रामीण", mandal: "शमशाबाद", district: "रंगारेड्डी", state: "तेलंगाना" },
      ta: { village: "சம்சாபாத்", mandal: "சம்சாபாத்", district: "ரெங்காரெட்டி", state: "தெலுங்கானா" },
      kn: { village: "ಶಂಶಾದ್ ಗ್ರಾಮೀಣ", mandal: "ಶಂಶಾದ್", district: "ರಂಗಾರೆಡ್ಡಿ", state: "ತೆಲಂಗಾಣ" }
    }
  },
  {
    id: "ts-rangareddy-ibrahimpatnam",
    lat: 17.1897,
    lng: 78.6475,
    pincode: "501506",
    names: {
      en: { village: "Ibrahimpatnam", mandal: "Ibrahimpatnam", district: "Rangareddy", state: "Telangana" },
      te: { village: "ఇబ్రహీంపట్నం", mandal: "ఇబ్రహీంపట్నం", district: "రంగారెడ్డి", state: "తెలంగాణ" },
      hi: { village: "इब्राहिमपटनम", mandal: "इब्राहिमपटनम", district: "रंगारेड्डी", state: "तेलंगाना" },
      ta: { village: "இப்ராஹிம்பட்டினம்", mandal: "இப்ராஹிம்பட்டினம்", district: "ரெங்காரெட்டி", state: "தெலுங்கானா" },
      kn: { village: "ಇಬ್ರಾಹಿಂಪಟ್ಟಣ", mandal: "ಇಬ್ರಾಹಿಂಪಟ್ಟಣ", district: "ರಂಗಾರೆಡ್ಡಿ", state: "ತೆಲಂಗಾಣ" }
    }
  },
  {
    id: "ts-karimnagar-huzurabad",
    lat: 18.2003,
    lng: 79.4005,
    pincode: "505468",
    names: {
      en: { village: "Huzurabad", mandal: "Huzurabad", district: "Karimnagar", state: "Telangana" },
      te: { village: "హుజూరాబాద్", mandal: "హుజూరాబాద్", district: "కరీంనగర్", state: "తెలంగాణ" },
      hi: { village: "हुजूराबाद", mandal: "हुजूराबाद", district: "करीमनगर", state: "तेलंगाना" },
      ta: { village: "ஹுசூராபாத்", mandal: "ஹுசூராபாத்", district: "கரீம்நகர்", state: "தெலுங்கானா" },
      kn: { village: "ಹುಜುರಾಬಾದ್", mandal: "ಹುಜುರಾಬಾದ್", district: "ಕರೀಂನಗರ", state: "ತೆಲಂಗಾಣ" }
    }
  },
  {
    id: "ts-karimnagar-choppadandi",
    lat: 18.5772,
    lng: 79.1717,
    pincode: "505415",
    names: {
      en: { village: "Choppadandi", mandal: "Choppadandi", district: "Karimnagar", state: "Telangana" },
      te: { village: "చొప్పదండి", mandal: "చొప్పదండి", district: "కరీంనగర్", state: "తెలంగాణ" },
      hi: { village: "चोपडंडी", mandal: "चोपडंडी", district: "करीमनगर", state: "तेलंगाना" },
      ta: { village: "சோப்படண்டி", mandal: "சோப்படண்டி", district: "கரீம்நகர்", state: "தெலுங்கானா" },
      kn: { village: "ಚೊಪ್ಪದಂಡಿ", mandal: "ಚೊಪ್ಪದಂಡಿ", district: "ಕರೀಂನಗರ", state: "ತೆಲಂಗಾಣ" }
    }
  },
  {
    id: "ts-nalgonda-miryalaguda",
    lat: 16.8711,
    lng: 79.5647,
    pincode: "508207",
    names: {
      en: { village: "Miryalaguda Rural", mandal: "Miryalaguda", district: "Nalgonda", state: "Telangana" },
      te: { village: "మిర్యాలగూడ రూరల్", mandal: "మిర్యాలగూడ", district: "నల్గొండ", state: "తెలంగాణ" },
      hi: { village: "मिर्यालगुडा", mandal: "मिर्यालगुडा", district: "नलगोंडा", state: "तेलंगाना" },
      ta: { village: "மிர்யாலகுடா", mandal: "மிர்யாலகுடா", district: "நல்கொண்டா", state: "தெலுங்கானா" },
      kn: { village: "ಮಿರ್ಯಾಲಗುಡ", mandal: "ಮಿರ್ಯಾಲಗುಡ", district: "ನಲಗೊಂಡ", state: "ತೆಲಂಗಾಣ" }
    }
  },
  {
    id: "ts-nalgonda-devarakonda",
    lat: 16.6970,
    lng: 78.9247,
    pincode: "508248",
    names: {
      en: { village: "Devarakonda", mandal: "Devarakonda", district: "Nalgonda", state: "Telangana" },
      te: { village: "దేవరకొండ", mandal: "దేవరకొండ", district: "నల్గొండ", state: "తెలంగాణ" },
      hi: { village: "देवराकोंडा", mandal: "देवराकोंडा", district: "नलगोंडा", state: "तेलंगाना" },
      ta: { village: "தேவரகொண்டா", mandal: "தேவரகொண்டா", district: "நல்கொண்டா", state: "தெலுங்கானா" },
      kn: { village: "ದೇವರಕೊಂಡ", mandal: "ದೇವರಕೊಂಡ", district: "ನಲಗೊಂಡ", state: "ತೆಲಂಗಾಣ" }
    }
  },
  {
    id: "ts-siddipet-rural",
    lat: 18.1018,
    lng: 78.8520,
    pincode: "502103",
    names: {
      en: { village: "Siddipet Rural", mandal: "Siddipet Rural", district: "Siddipet", state: "Telangana" },
      te: { village: "సిద్దిపేట గ్రామీణ", mandal: "సిద్దిపేట రూరల్", district: "సిద్దిపేట", state: "తెలంగాణ" },
      hi: { village: "सिद्दीपेट ग्रामीण", mandal: "सिद्दीपेट ग्रामीण", district: "सिद्दीपेट", state: "तेलंगाना" },
      ta: { village: "சித்திபேட்டை", mandal: "சித்திபேட்டை", district: "சித்திபேட்டை", state: "தெலுங்கானா" },
      kn: { village: "ಸಿದ್ಧಿಪೇಟೆ", mandal: "ಸಿದ್ಧಿಪೇಟೆ", district: "ಸಿದ್ಧಿಪೇಟೆ", state: "ತೆಲಂಗಾಣ" }
    }
  },

  // --- TAMIL NADU ---
  {
    id: "tn-thanjavur-thiruvaiyaru",
    lat: 10.8808,
    lng: 79.1039,
    pincode: "613204",
    names: {
      en: { village: "Thiruvaiyaru Village", mandal: "Thiruvaiyaru", district: "Thanjavur", state: "Tamil Nadu" },
      te: { village: "తిరువయ్యారు గ్రామం", mandal: "తిరువయ్యారు", district: "తంజావూరు", state: "తమిళనాడు" },
      hi: { village: "तिरुवैयारु", mandal: "तिरुवैयारु", district: "तंजावुर", state: "तमिलनाडु" },
      ta: { village: "திருவையாறு", mandal: "திருவையாறு", district: "தஞ்சாவூர்", state: "தமிழ்நாடு" },
      kn: { village: "ತಿರುವೈಯಾರು", mandal: "ತಿರುವೈಯಾರು", district: "ತಂಜಾವೂರು", state: "ತಮಿಳುನಾಡು" },
      ml: { village: "തിരുവയ്യാറ്", mandal: "തിരുവയ്യാറ്", district: "തഞ്ചാവൂർ", state: "തമിഴ്നാട്" },
      mr: { village: "तिरुवैयारु", mandal: "तिरुवैयारु", district: "तंजावर", state: "तमिळनाडू" },
      bn: { village: "তিরুভাইয়ারু", mandal: "তিরুভাইয়ারু", district: "তাঞ্জাভুর", state: "তামিলনাড়ু" },
      gu: { village: "તિરુવૈયારુ", mandal: "તિરુવૈયારુ", district: "તાંજોર", state: "તમિલનાડુ" },
      or: { village: "ତିରୁଭାଇୟାରୁ", mandal: "ତିରୁଭାଇୟାରୁ", district: "ଥାଞ୍ଜାଭୁର", state: "ତାମିଲନାଡୁ" }
    }
  },
  {
    id: "tn-thanjavur-kumbakonam",
    lat: 10.9602,
    lng: 79.3845,
    pincode: "612001",
    names: {
      en: { village: "Dharasuram", mandal: "Kumbakonam", district: "Thanjavur", state: "Tamil Nadu" },
      te: { village: "ధారాసురం", mandal: "కుంభకోణం", district: "తంజావూరు", state: "తమిళనాడు" },
      hi: { village: "धारासुरम", mandal: "कुंभकोणम", district: "तंजावुर", state: "तमिलनाडु" },
      ta: { village: "தாராசுரம்", mandal: "கும்பகோணம்", district: "தஞ்சாவூர்", state: "தமிழ்நாடு" },
      kn: { village: "ದಾರಾಸುರಂ", mandal: "ಕುಂಭಕೋಣಂ", district: "ತಂಜಾವೂರು", state: "ತಮಿಳುನಾಡು" }
    }
  },
  {
    id: "tn-coimbatore-pollachi",
    lat: 10.6609,
    lng: 77.0048,
    pincode: "642001",
    names: {
      en: { village: "Anaimalai", mandal: "Pollachi", district: "Coimbatore", state: "Tamil Nadu" },
      te: { village: "ఆనమలై", mandal: "పొల్లాచి", district: "కోయంబత్తూరు", state: "తమిళనాడు" },
      hi: { village: "आनाइमलाई", mandal: "पोल्लाची", district: "कोयंबटूर", state: "तमिलनाडु" },
      ta: { village: "ஆனைமலை", mandal: "பொள்ளாச்சி", district: "கோயம்புத்தூர்", state: "தமிழ்நாடு" },
      kn: { village: "ಆನೆಮಲೈ", mandal: "ಪೊಲ್ಲಾಚಿ", district: "ಕೊಯಮತ್ತೂರು", state: "ತಮಿಳುನಾಡು" }
    }
  },
  {
    id: "tn-kancheepuram-sriperumbudur",
    lat: 12.9699,
    lng: 79.9405,
    pincode: "602105",
    names: {
      en: { village: "Mambakkam", mandal: "Sriperumbudur", district: "Kancheepuram", state: "Tamil Nadu" },
      te: { village: "మాంబాక్కం", mandal: "శ్రీపెరంబుదూర్", district: "కాంచీపురం", state: "తమిళనాడు" },
      hi: { village: "मामबक्कम", mandal: "श्रीपेरंबुदूर", district: "कांचीपुरम", state: "तमिलनाडु" },
      ta: { village: "மாம்பாக்கம்", mandal: "ஸ்ரீபெரும்புதூர்", district: "காஞ்சிபுரம்", state: "தமிழ்நாடு" },
      kn: { village: "ಮಾಂಬಕ್ಕಂ", mandal: "ಶ್ರೀಪೆರಂಬುದೂರು", district: "ಕಾಂಚೀಪುರಂ", state: "ತಮಿಳುನಾಡು" }
    }
  },

  // --- KARNATAKA ---
  {
    id: "ka-mysuru-nanjangud",
    lat: 12.1186,
    lng: 76.6806,
    pincode: "571301",
    names: {
      en: { village: "Nanjangud Rural", mandal: "Nanjangud", district: "Mysuru", state: "Karnataka" },
      te: { village: "నంజనగూడు గ్రామీణ", mandal: "నంజనగూడు", district: "మైసూరు", state: "కర్ణాటక" },
      hi: { village: "नंजनगुड ग्रामीण", mandal: "नंजनगुड", district: "मैसूर", state: "कर्नाटक" },
      ta: { village: "நஞ்சன்கூடு", mandal: "நஞ்சன்கூடு", district: "மைசூர்", state: "கர்நாடகா" },
      kn: { village: "ನಂಜನಗೂಡು ಗ್ರಾಮೀಣ", mandal: "ನಂಜನಗೂಡು", district: "ಮೈಸೂರು", state: "ಕರ್ನಾಟಕ" },
      ml: { village: "നഞ്ചൻഗുഡ് ഗ്രാമം", mandal: "നഞ്ചൻഗുഡ്", district: "മൈസൂരു", state: "കർണാടക" },
      mr: { village: "नंजनगुड ग्रामीण", mandal: "नंजनगुड", district: "म्हैसूर", state: "कर्नाटक" },
      bn: { village: "নঞ্জানগুড গ্রামীণ", mandal: "নঞ্জানগুড", district: "মহীশূর", state: "কর্ণাটক" },
      gu: { village: "નંજનગુડ ગ્રામીણ", mandal: "નંજનગુડ", district: "મૈસુર", state: "કર્ણાટક" },
      or: { village: "ନଞ୍ଜନଗୁଡ଼ ଗ୍ରାମୀଣ", mandal: "ନଞ୍ଜନଗୁଡ଼", district: "ମୈସୁର", state: "କର୍ଣ୍ଣାଟକ" }
    }
  },
  {
    id: "ka-mandya-srirangapatna",
    lat: 12.4238,
    lng: 76.6953,
    pincode: "571438",
    names: {
      en: { village: "Ganjam Village", mandal: "Srirangapatna", district: "Mandya", state: "Karnataka" },
      te: { village: "గంజాం గ్రామం", mandal: "శ్రీరంగపట్నం", district: "మాండ్య", state: "కర్ణాటక" },
      hi: { village: "गंजम गाँव", mandal: "श्रीरंगपटन", district: "मंड्या", state: "कर्नाटक" },
      ta: { village: "கஞ்சம் கிராமம்", mandal: "ஸ்ரீரங்கப்பட்டினம்", district: "மாண்டியா", state: "கர்நாடகா" },
      kn: { village: "ಗಂಜಾಂ ಗ್ರಾಮ", mandal: "ಶ್ರೀರಂಗಪಟ್ಟಣ", district: "ಮಂಡ್ಯ", state: "ಕರ್ನಾಟಕ" }
    }
  },
  {
    id: "ka-ramanagara-channapatna",
    lat: 12.6517,
    lng: 77.2089,
    pincode: "562160",
    names: {
      en: { village: "Honganoor", mandal: "Channapatna", district: "Ramanagara", state: "Karnataka" },
      te: { village: "హొంగనూరు", mandal: "చన్నపట్న", district: "రామనగర", state: "కర్ణాటక" },
      hi: { village: "होंगनूर", mandal: "चन्नापटना", district: "रामनगर", state: "कर्नाटक" },
      ta: { village: "ஹொங்கனூர்", mandal: "சென்னப்பட்டினம்", district: "ராமநகரா", state: "கர்நாடகா" },
      kn: { village: "ಹೊಂಗನೂರು", mandal: "ಚನ್ನಪಟ್ಟಣ", district: "ರಾಮನಗರ", state: "ಕರ್ನಾಟಕ" }
    }
  },
  {
    id: "ka-udupi-malpe",
    lat: 13.3517,
    lng: 74.7042,
    pincode: "576108",
    names: {
      en: { village: "Malpe Village", mandal: "Udupi", district: "Udupi", state: "Karnataka" },
      te: { village: "మాల్పే గ్రామం", mandal: "ఉడిపి", district: "ఉడిపి", state: "కర్ణాటక" },
      hi: { village: "माल्पे गाँव", mandal: "उडुपी", district: "उडुपी", state: "कर्नाटक" },
      ta: { village: "மால்பே", mandal: "உடுப்பி", district: "உடுப்பி", state: "கர்நாடகா" },
      kn: { village: "ಮಲ್ಪೆ ಗ್ರಾಮ", mandal: "ಉಡುಪಿ", district: "ಉಡುಪಿ", state: "ಕರ್ನಾಟಕ" }
    }
  },

  // --- KERALA ---
  {
    id: "kl-alappuzha-mararikulam",
    lat: 9.6015,
    lng: 76.2996,
    pincode: "688523",
    names: {
      en: { village: "Mararikulam North", mandal: "Cherthala", district: "Alappuzha", state: "Kerala" },
      te: { village: "మరారికుళం నార్త్", mandal: "చేర్తలా", district: "ఆలప్పుళ", state: "కేరళ" },
      hi: { village: "मरारीकुलम उत्तर", mandal: "चेर्थला", district: "अलप्पुझा", state: "केरल" },
      ta: { village: "மாராரிக்குளம்", mandal: "சேர்த்தலை", district: "ஆலப்புழா", state: "கேரளா" },
      kn: { village: "ಮಾರಾರಿಕುಲಂ", mandal: "ಚೇರ್ತಲ", district: "ಆಲಪ್ಪುಳ", state: "ಕೇರಳ" },
      ml: { village: "മാരാരിക്കുളം വടക്ക്", mandal: "ചേർത്തല", district: "ആലപ്പുഴ", state: "കേരളം" },
      mr: { village: "मरारीकुलम उत्तर", mandal: "चेर्थला", district: "अलप्पुझा", state: "केरळ" },
      bn: { village: "মারারিকুলাম উত্তর", mandal: "চেরথালা", district: "আলাপ্পুঝা", state: "কেরল" },
      gu: { village: "મરારીકુલમ ઉત્તર", mandal: "ચેરથલા", district: "અલપ્પુઝા", state: "કેરળ" },
      or: { village: "ମରାରିକୁଲମ୍ ଉତ୍ତର", mandal: "ଚେର୍ଥଲା", district: "ଆଲାପ୍ପୁଝା", state: "କେରଳ" }
    }
  },
  {
    id: "kl-kottayam-kumarakom",
    lat: 9.6175,
    lng: 76.4301,
    pincode: "686563",
    names: {
      en: { village: "Kumarakom", mandal: "Kottayam", district: "Kottayam", state: "Kerala" },
      te: { village: "కుమారకోమ్", mandal: "కొట్టాయం", district: "కొట్టాయం", state: "కేరళ" },
      hi: { village: "कुमारकोम", mandal: "कोट्टायम", district: "कोट्टायम", state: "केरल" },
      ta: { village: "குமரகம்", mandal: "கோட்டயம்", district: "கோட்டயம்", state: "கேரளா" },
      kn: { village: "ಕುಮಾರಕೋಂ", mandal: "ಕೊಟ್ಟಾಯಂ", district: "ಕೊಟ್ಟಾಯಂ", state: "ಕೇರಳ" },
      ml: { village: "കുregisteredകം", mandal: "കോട്ടയം", district: "കോട്ടയം", state: "കേരളം" }
    }
  },

  // --- MAHARASHTRA ---
  {
    id: "mh-pune-baramati",
    lat: 18.1517,
    lng: 74.5772,
    pincode: "413102",
    names: {
      en: { village: "Malegaon Khurd", mandal: "Baramati", district: "Pune", state: "Maharashtra" },
      te: { village: "మాలెగావ్ ఖుర్ద్", mandal: "బారామతి", district: "పుణె", state: "మహారాష్ట్ర" },
      hi: { village: "मालेगांव खुर्द", mandal: "बारामती", district: "पुणे", state: "महाराष्ट्र" },
      ta: { village: "மலேகாவ் குர்த்", mandal: "பாராமதி", district: "புனே", state: "மகாராஷ்டிரா" },
      kn: { village: "ಮಾಲೆಗಾಂವ್ ಖುರ್ದ್", mandal: "ಬಾರಾಮತಿ", district: "ಪುಣೆ", state: "ಮಹಾರಾಷ್ಟ್ರ" },
      ml: { village: "മാലേഗാവ് ഖുർദ്", mandal: "ബാരാമതി", district: "പുനെ", state: "മഹാരാഷ്ട്ര" },
      mr: { village: "माळेगाव खुर्द", mandal: "बारामती", district: "पुणे", state: "महाराष्ट्र" },
      bn: { village: "মালেগাঁও খুরদ", mandal: "বারামতী", district: "পুনে", state: "মহারাষ্ট্র" },
      gu: { village: "માલેગાંવ ખુર્દ", mandal: "બારામતી", district: "પુણે", state: "મહારાષ્ટ્ર" },
      or: { village: "ମାଲେଗାଁଓ ଖୁର୍ଦ", mandal: "ବାରାମତୀ", district: "ପୁଣେ", state: "ମହାରାଷ୍ଟ୍ର" }
    }
  },
  {
    id: "mh-ahmednagar-shirdi",
    lat: 19.7667,
    lng: 74.4764,
    pincode: "423109",
    names: {
      en: { village: "Shirdi Rural", mandal: "Rahata", district: "Ahmednagar", state: "Maharashtra" },
      te: { village: "షిర్డీ గ్రామీణ", mandal: "రాహతా", district: "అహ్మద్‌నగర్", state: "మహారాష్ట్ర" },
      hi: { village: "शिर्डी ग्रामीण", mandal: "रहाता", district: "अहमदनगर", state: "महाराष्ट्र" },
      ta: { village: "சீரடி கிராமம்", mandal: "ராஹதா", district: "அகமத்நகர்", state: "மகாராஷ்டிரா" },
      kn: { village: "ಶಿರಡಿ ಗ್ರಾಮೀಣ", mandal: "ರಾಹತಾ", district: "ಅಹ್ಮದ್‌ನಗರ", state: "ಮಹಾರಾಷ್ಟ್ರ" },
      mr: { village: "शिर्डी ग्रामीण", mandal: "राहाता", district: "अहमदनगर", state: "महाराष्ट्र" }
    }
  },
  {
    id: "mh-raigad-alibag",
    lat: 18.6414,
    lng: 72.8722,
    pincode: "402201",
    names: {
      en: { village: "Nagaon Village", mandal: "Alibag", district: "Raigad", state: "Maharashtra" },
      te: { village: "నాగావ్ గ్రామం", mandal: "అలీబాగ్", district: "రాయ్‌గఢ్", state: "మహారాష్ట్ర" },
      hi: { village: "नागांव गाँव", mandal: "अलिबाग", district: "रायगढ़", state: "महाराष्ट्र" },
      ta: { village: "நாகாவ்", mandal: "அலிபாக்", district: "ராய்காட்", state: "மகாராஷ்டிரா" },
      kn: { village: "ನಾಗಾಂವ್", mandal: "ಅಲಿಬಾಗ್", district: "ರಾಯಗಡ", state: "ಮಹಾರಾಷ್ಟ್ರ" },
      mr: { village: "नागाव गाव", mandal: "अलिबाग", district: "रायगड", state: "महाराष्ट्र" }
    }
  },

  // --- UTTAR PRADESH ---
  {
    id: "up-varanasi-sarnath",
    lat: 25.3811,
    lng: 83.0214,
    pincode: "221007",
    names: {
      en: { village: "Sarnath Rural", mandal: "Varanasi", district: "Varanasi", state: "Uttar Pradesh" },
      te: { village: "సారనాథ్ గ్రామీణ", mandal: "వారణాసి", district: "వారణాసి", state: "ఉత్తరప్రదేశ్" },
      hi: { village: "सारनाथ ग्रामीण", mandal: "वाराणसी", district: "वाराणसी", state: "उत्तर प्रदेश" },
      ta: { village: "சாரநாத்", mandal: "வாரணாசி", district: "வாரணாசி", state: "உத்தரப் பிரதேசம்" },
      kn: { village: "ಸಾರನಾಥ ಗ್ರಾಮೀಣ", mandal: "ವಾರಣಾಸಿ", district: "ವಾರಣಾಸಿ", state: "ಉತ್ತರ ಪ್ರದೇಶ" },
      ml: { village: "സാരനാഥ്", mandal: "വാരാണസി", district: "വാരാണസി", state: "ഉത്തർപ്രദേശ്" },
      mr: { village: "सारनाथ ग्रामीण", mandal: "वाराणसी", district: "वाराणसी", state: "उत्तर प्रदेश" },
      bn: { village: "সারনাথ গ্রামীণ", mandal: "বারাণসী", district: "বারাণসী", state: "উত্তরপ্রদেশ" },
      gu: { village: "સારનાથ ગ્રામીણ", mandal: "વારાણસી", district: "વારાણસી", state: "ઉત્તર પ્રદેશ" },
      or: { village: "ସାରନାଥ ଗ୍ରାମୀଣ", mandal: "ବାରାଣସୀ", district: "ବାରାଣସୀ", state: "ଉତ୍ତର ପ୍ରଦେଶ" }
    }
  },
  {
    id: "up-mathura-vrindavan",
    lat: 27.5806,
    lng: 77.7006,
    pincode: "281121",
    names: {
      en: { village: "Sunrakh Village", mandal: "Vrindavan", district: "Mathura", state: "Uttar Pradesh" },
      te: { village: "సున్రఖ్ గ్రామం", mandal: "బృందావనం", district: "మథుర", state: "ఉత్తరప్రదేశ్" },
      hi: { village: "सुनरख गाँव", mandal: "वृंदावन", district: "मथुरा", state: "उत्तर प्रदेश" },
      ta: { village: "சுன்ராக்", mandal: "பிருந்தாவன்", district: "மதுரா", state: "உத்தரப் பிரதேசம்" },
      kn: { village: "ಸುನ್ರಖ್ ಗ್ರಾಮ", mandal: "ವೃಂದಾವನ", district: "ಮಥುರಾ", state: "ಉತ್ತರ ಪ್ರದೇಶ" }
    }
  },
  {
    id: "up-ayodhya-sohawal",
    lat: 26.7588,
    lng: 81.9989,
    pincode: "224188",
    names: {
      en: { village: "Sohawal Rural", mandal: "Sohawal", district: "Ayodhya", state: "Uttar Pradesh" },
      te: { village: "సోహవల్", mandal: "సోహవల్", district: "అయోధ్య", state: "ఉత్తరప్రదేశ్" },
      hi: { village: "सोहावल ग्रामीण", mandal: "सोहावल", district: "अयोध्या", state: "उत्तर प्रदेश" },
      ta: { village: "சோஹாவல்", mandal: "சோஹாவல்", district: "அயோத்தி", state: "உத்தரப் பிரதேசம்" },
      kn: { village: "ಸೋಹಾವಲ್", mandal: "ಸೋಹಾವಲ್", district: "ಅಯೋಧ್ಯಾ", state: "ಉತ್ತರ ಪ್ರದೇಶ" }
    }
  },

  // --- WEST BENGAL ---
  {
    id: "wb-birbhum-shantiniketan",
    lat: 23.6800,
    lng: 87.6833,
    pincode: "731235",
    names: {
      en: { village: "Prantik Village", mandal: "Bolpur-Sriniketan", district: "Birbhum", state: "West Bengal" },
      te: { village: "ప్రాంతిక్ గ్రామం", mandal: "బోల్పూర్-శ్రీనికేతన్", district: "బీర్భూమ్", state: "పశ్చిమ బెంగాల్" },
      hi: { village: "प्रांतिक गाँव", mandal: "बोलपुर-श्रीनिकेतन", district: "बीरभूम", state: "पश्चिम बंगाल" },
      ta: { village: "பிராந்திக்", mandal: "போல்பூர்", district: "பீர்பூம்", state: "மேற்கு வங்காளம்" },
      kn: { village: "ಪ್ರಾಂತಿಕ್", mandal: "ಬೋಲ್ಪುರ", district: "ಬೀರ್ಭೂಮ್", state: "ಪಶ್ಚಿಮ ಬಂಗಾಳ" },
      ml: { village: "പ്രാന്തിക് ഗ്രാമം", mandal: "ബോൽപൂർ", district: "ബീർഭൂം", state: "പശ്ചിമ ബംഗാൾ" },
      mr: { village: "प्रांतिक गाव", mandal: "बोलपूर", district: "बीरभूम", state: "पश्चिम बंगाल" },
      bn: { village: "প্রান্তিক গ্রাম", mandal: "বোলপুর-শ্রীনিকেতন", district: "বীরভূম", state: "পশ্চিমবঙ্গ" },
      gu: { village: "પ્રાંતિક ગામ", mandal: "બોલપુર", district: "બીરભૂમ", state: "પશ્ચિમ બંગાળ" },
      or: { village: "ପ୍ରାନ୍ତିକ ଗ୍ରାମ", mandal: "ବୋଲପୁର", district: "ବୀରଭୂମ", state: "ପଶ୍ଚିମ ବଙ୍ଗ" }
    }
  },
  {
    id: "wb-darjeeling-kurseong",
    lat: 26.8814,
    lng: 88.2789,
    pincode: "734203",
    names: {
      en: { village: "Makaibari Tea Village", mandal: "Kurseong", district: "Darjeeling", state: "West Bengal" },
      te: { village: "మకైబారి గ్రామం", mandal: "కుర్సియాంగ్", district: "డార్జిలింగ్", state: "పశ్చిమ బెంగాల్" },
      hi: { village: "मकईबारी गाँव", mandal: "कुर्सियांग", district: "दार्जिलिंग", state: "पश्चिम बंगाल" },
      ta: { village: "மகாய்பாரி", mandal: "குர்சியோங்", district: "டார்ஜிலிங்", state: "மேற்கு வங்காளம்" },
      kn: { village: "ಮಕೈಬಾರಿ", mandal: "ಕುರ್ಸಿಯಾಂಗ್", district: "ಡಾರ್ಜಿಲಿಂಗ್", state: "ಪಶ್ಚಿಮ ಬಂಗಾಳ" },
      bn: { village: "মকাইবাড়ি গ্রাম", mandal: "কার্শিয়াং", district: "দার্জিলিং", state: "পশ্চিমবঙ্গ" }
    }
  },

  // --- GUJARAT ---
  {
    id: "gj-anand-rural",
    lat: 22.5645,
    lng: 72.9289,
    pincode: "388001",
    names: {
      en: { village: "Mogri Village", mandal: "Anand", district: "Anand", state: "Gujarat" },
      te: { village: "మోగ్రి గ్రామం", mandal: "ఆనంద్", district: "ఆనంద్", state: "గుజరాత్" },
      hi: { village: "मोगरी गाँव", mandal: "आनंद", district: "आनंद", state: "गुजरात" },
      ta: { village: "மோக்ரி கிராமம்", mandal: "ஆனந்த்", district: "ஆனந்த்", state: "குஜராத்" },
      kn: { village: "ಮೊಗ್ರಿ ಗ್ರಾಮ", mandal: "ಆನಂದ್", district: "ಆನಂದ್", state: "ಗುಜರಾತ್" },
      ml: { village: "മോഗ്രി", mandal: "ആനന്ദ്", district: "ആനന്ദ്", state: "ഗുജറാത്ത്" },
      mr: { village: "मोगरी गाव", mandal: "आनंद", district: "आनंद", state: "गुजरात" },
      bn: { village: "মোগরি গ্রাম", mandal: "আনন্দ", district: "আনন্দ", state: "গুজরাট" },
      gu: { village: "મોગરી ગામ", mandal: "આણંદ", district: "આણંદ", state: "ગુજરાત" },
      or: { village: "ମୋଗ୍ରି ଗ୍ରାମ", mandal: "ଆନନ୍ଦ", district: "ଆନନ୍ଦ", state: "ଗୁଜରାଟ" }
    }
  },
  {
    id: "gj-kutch-dholavira",
    lat: 23.8864,
    lng: 70.2156,
    pincode: "370165",
    names: {
      en: { village: "Dholavira Village", mandal: "Bhachau", district: "Kutch", state: "Gujarat" },
      te: { village: "ధోలవీర గ్రామం", mandal: "భచౌ", district: "కచ్", state: "గుజరాత్" },
      hi: { village: "धोलावीरा गाँव", mandal: "भचाऊ", district: "कच्छ", state: "गुजरात" },
      ta: { village: "தோலாவீரா", mandal: "பச்சாவ்", district: "கட்ச்", state: "குஜராத்" },
      kn: { village: "ಧೋಲಾವೀರ", mandal: "ಭಚಾವು", district: "ಕಚ್ಛ", state: "ಗುಜರಾತ್" },
      gu: { village: "ધોળાવીરા ગામ", mandal: "ભચાઉ", district: "કચ્છ", state: "ગુજરાત" }
    }
  },

  // --- ODISHA ---
  {
    id: "or-puri-pipli",
    lat: 20.1167,
    lng: 85.8333,
    pincode: "752104",
    names: {
      en: { village: "Pipli Artisan Village", mandal: "Pipili", district: "Puri", state: "Odisha" },
      te: { village: "పిప్లీ గ్రామం", mandal: "పిపిలి", district: "పూరి", state: "ఒడిశా" },
      hi: { village: "पिपिली गाँव", mandal: "पिपिली", district: "पुरी", state: "ओडिशा" },
      ta: { village: "பிப்லி", mandal: "பிப்லி", district: "பூரி", state: "ஒடிசா" },
      kn: { village: "ಪಿಪ್ಲಿ", mandal: "ಪಿಪಿಲಿ", district: "ಪುರಿ", state: "ಒಡಿಶಾ" },
      ml: { village: "പിപ്ലി", mandal: "പിപ്പിലി", district: "പുരി", state: "ഒഡീഷ" },
      mr: { village: "पिपली गाव", mandal: "पिपली", district: "पुरी", state: "ओडिशा" },
      bn: { village: "পিপলি গ্রাম", mandal: "পিপলি", district: "পুরী", state: "ওড়িশা" },
      gu: { village: "પિપલી ગામ", mandal: "પિપિલી", district: "પુરી", state: "ઓડિશા" },
      or: { village: "ପିପିଲି କଳା ଗ୍ରାମ", mandal: "ପିପିଲି", district: "ପୁରୀ", state: "ଓଡ଼ିଶା" }
    }
  },
  {
    id: "or-puri-konark",
    lat: 19.8876,
    lng: 86.0945,
    pincode: "752111",
    names: {
      en: { village: "Chandrabhaga", mandal: "Konark", district: "Puri", state: "Odisha" },
      te: { village: "చంద్రభాగ", mandal: "కోణార్క్", district: "పూరి", state: "ఒడిశా" },
      hi: { village: "चंद्रभागा", mandal: "कोणार्क", district: "पुरी", state: "ओडिशा" },
      ta: { village: "சந்திரபாகா", mandal: "கொனார்க்", district: "பூரி", state: "ஒடிசா" },
      kn: { village: "ಚಂದ್ರಭಾಗ", mandal: "ಕೋಣಾರ್ಕ್", district: "ಪುರಿ", state: "ಒಡಿಶಾ" },
      or: { village: "ଚନ୍ଦ୍ରଭାଗା", mandal: "କୋଣାର୍କ", district: "ପୁରୀ", state: "ଓଡ଼ିଶା" }
    }
  }
];

/**
 * Helper to get localized names for a location entry with safe fallback to English
 */
export function getLocalizedLocationName(location, lang = 'en') {
  if (!location || !location.names) return null;
  const langNames = location.names[lang] || location.names['en'];
  const fallback = location.names['en'] || {};

  return {
    village: langNames.village || fallback.village || "Unknown Village",
    mandal: langNames.mandal || fallback.mandal || "Unknown Mandal",
    district: langNames.district || fallback.district || "Unknown District",
    state: langNames.state || fallback.state || "Unknown State"
  };
}
