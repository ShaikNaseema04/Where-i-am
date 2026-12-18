/**
 * Complete Multilingual Script Converter & Transliteration Service for "Where I Am"
 * 
 * Guarantees 100% localized native script output for Village, Mandal, District, and State
 * across all 10 supported Indian languages:
 * 'en' (English), 'te' (Telugu), 'hi' (Hindi), 'ta' (Tamil), 'kn' (Kannada),
 * 'ml' (Malayalam), 'mr' (Marathi), 'bn' (Bengali), 'gu' (Gujarati), 'or' (Odia).
 * 
 * Three-tier Localization Architecture:
 * - Step A: Built-in Native Dictionaries for States, Major Districts & Administrative Nouns.
 * - Step B: Google Input Tools Neural Transliteration API (with persistent in-memory/localStorage cache).
 * - Step C: 100% Offline Phonetic Roman-to-Indic Script Transliterator Fallback for all 9 Indic scripts.
 */

// ============================================================================
// STEP A: BUILT-IN ADMINISTRATIVE NOUNS & GEOGRAPHIC DICTIONARIES
// ============================================================================

export const ADMIN_NOUNS = {
  mandal: {
    en: 'Mandal',
    te: 'మండలం',
    hi: 'मंडल',
    ta: 'மண்டலம்',
    kn: 'ಮಂಡಲ',
    ml: 'മണ്ഡലം',
    mr: 'मंडळ',
    bn: 'মণ্ডল',
    gu: 'મંડળ',
    or: 'ମଣ୍ଡଳ'
  },
  district: {
    en: 'District',
    te: 'జిల్లా',
    hi: 'जिला',
    ta: 'மாவட்டம்',
    kn: 'ಜಿಲ್ಲೆ',
    ml: 'ജില്ല',
    mr: 'जिल्हा',
    bn: 'জেলা',
    gu: 'જિલ્લો',
    or: 'ଜିଲ୍ଲା'
  },
  tehsil: {
    en: 'Tehsil',
    te: 'తహసీల్',
    hi: 'तहसील',
    ta: 'வட்டம்',
    kn: 'ತಹಶೀಲ್',
    ml: 'താലൂക്ക്',
    mr: 'तहसील',
    bn: 'তহশিল',
    gu: 'તહેસીલ',
    or: 'ତହସିଲ'
  },
  taluk: {
    en: 'Taluk',
    te: 'తాలూకా',
    hi: 'तालुका',
    ta: 'தாலுகா',
    kn: 'ತಾಲೂಕು',
    ml: 'താലൂക്ക്',
    mr: 'तालुका',
    bn: 'তালুক',
    gu: 'તાલુકો',
    or: 'ତାଲୁକା'
  },
  village: {
    en: 'Village',
    te: 'గ్రామం',
    hi: 'गांव',
    ta: 'கிராமம்',
    kn: 'ಗ್ರಾಮ',
    ml: 'ഗ്രാമം',
    mr: 'गाव',
    bn: 'গ্রাম',
    gu: 'ગામ',
    or: 'ଗ୍ରାମ'
  },
  state: {
    en: 'State',
    te: 'రాష్ట్రం',
    hi: 'राज्य',
    ta: 'மாநிலம்',
    kn: 'ರಾಜ್ಯ',
    ml: 'സംസ്ഥാനം',
    mr: 'राज्य',
    bn: 'রাজ্য',
    gu: 'રાજ્ય',
    or: 'ରାଜ୍ୟ'
  }
};

/**
 * Native Names for All Indian States & Major Union Territories
 */
export const STATE_DICTIONARY = {
  'andhra pradesh': {
    en: 'Andhra Pradesh',
    te: 'ఆంధ్రప్రదేశ్',
    hi: 'आंध्र प्रदेश',
    ta: 'ஆந்திரப் பிரதேசம்',
    kn: 'ಆಂಧ್ರಪ್ರದೇಶ',
    ml: 'ആന്ധ്രാപ്രദേശ്',
    mr: 'आंध्र प्रदेश',
    bn: 'অন্ধ্রপ্রদেশ',
    gu: 'આંધ્ર પ્રદેશ',
    or: 'ଆନ୍ଧ୍ର ପ୍ରଦେଶ'
  },
  'telangana': {
    en: 'Telangana',
    te: 'తెలంగాణ',
    hi: 'तेलंगाना',
    ta: 'தெலுங்கானா',
    kn: 'ತೆಲಂಗಾಣ',
    ml: 'തെലങ്കാന',
    mr: 'तेलंगणा',
    bn: 'তেলেঙ্গানা',
    gu: 'તેલંગાણા',
    or: 'ତେଲେଙ୍ଗାନା'
  },
  'tamil nadu': {
    en: 'Tamil Nadu',
    te: 'తమిళనాడు',
    hi: 'तमिलनाडु',
    ta: 'தமிழ்நாடு',
    kn: 'ತಮಿಳುನಾಡು',
    ml: 'തമിഴ്‌നാട്',
    mr: 'तमिळनाडू',
    bn: 'তামিলনাড়ু',
    gu: 'તમિલનાડુ',
    or: 'ତାମିଲନାଡୁ'
  },
  'karnataka': {
    en: 'Karnataka',
    te: 'కర్ణాటక',
    hi: 'कर्नाटक',
    ta: 'கர்நாடகா',
    kn: 'ಕರ್ನಾಟಕ',
    ml: 'കർണാടക',
    mr: 'कर्नाटक',
    bn: 'কর্ণাটক',
    gu: 'કર્ણાટક',
    or: 'କର୍ଣ୍ଣାଟକ'
  },
  'kerala': {
    en: 'Kerala',
    te: 'కేరళ',
    hi: 'केरल',
    ta: 'கேரளா',
    kn: 'ಕೇರಳ',
    ml: 'കേരളം',
    mr: 'केरळ',
    bn: 'কেরল',
    gu: 'કેરળ',
    or: 'କେରଳ'
  },
  'maharashtra': {
    en: 'Maharashtra',
    te: 'మహారాష్ట్ర',
    hi: 'महाराष्ट्र',
    ta: 'மகாராஷ்டிரா',
    kn: 'ಮಹಾರಾಷ್ಟ್ರ',
    ml: 'മഹാരാഷ്ട്ര',
    mr: 'महाराष्ट्र',
    bn: 'মহারাষ্ট্র',
    gu: 'મહારાષ્ટ્ર',
    or: 'ମହାରାଷ୍ଟ୍ର'
  },
  'uttar pradesh': {
    en: 'Uttar Pradesh',
    te: 'ఉత్తరప్రదేశ్',
    hi: 'उत्तर प्रदेश',
    ta: 'உத்தரப் பிரதேசம்',
    kn: 'ಉತ್ತರ ಪ್ರದೇಶ',
    ml: 'ഉത്തർപ്രദേശ്',
    mr: 'उत्तर प्रदेश',
    bn: 'উত্তর প্রদেশ',
    gu: 'ઉત્તર પ્રદેશ',
    or: 'ଉତ୍ତର ପ୍ରଦେଶ'
  },
  'west bengal': {
    en: 'West Bengal',
    te: 'పశ్చిమ బెంగాల్',
    hi: 'पश्चिम बंगाल',
    ta: 'மேற்கு வங்காளம்',
    kn: 'ಪಶ್ಚಿಮ ಬಂಗಾಳ',
    ml: 'പശ്ചിമ ബംഗാൾ',
    mr: 'पश्चिम बंगाल',
    bn: 'পশ্চিমবঙ্গ',
    gu: 'પશ્ચિમ બંગાળ',
    or: 'ପଶ୍ଚିମ ବଙ୍ଗ'
  },
  'gujarat': {
    en: 'Gujarat',
    te: 'గుజరాత్',
    hi: 'गुजरात',
    ta: 'குஜராத்',
    kn: 'ಗುಜರಾತ್',
    ml: 'ഗുജറാത്ത്',
    mr: 'गुजरात',
    bn: 'গুজরাত',
    gu: 'ગુજરાત',
    or: 'ଗୁଜରାଟ'
  },
  'odisha': {
    en: 'Odisha',
    te: 'ఒడిశా',
    hi: 'ओडिशा',
    ta: 'ஒடிசா',
    kn: 'ಒಡಿಶಾ',
    ml: 'ഒഡീഷ',
    mr: 'ओडिशा',
    bn: 'ওড়িশা',
    gu: 'ઓડિશા',
    or: 'ଓଡ଼ିଶା'
  },
  'orissa': {
    en: 'Odisha',
    te: 'ఒడిశా',
    hi: 'ओडिशा',
    ta: 'ஒடிசா',
    kn: 'ಒಡಿಶಾ',
    ml: 'ഒഡീഷ',
    mr: 'ओडिशा',
    bn: 'ওড়িশা',
    gu: 'ઓડિશા',
    or: 'ଓଡ଼ିଶା'
  },
  'rajasthan': {
    en: 'Rajasthan',
    te: 'రాజస్థాన్',
    hi: 'राजस्थान',
    ta: 'ராஜஸ்தான்',
    kn: 'ರಾಜಸ್ಥಾನ',
    ml: 'രാജസ്ഥാൻ',
    mr: 'राजस्थान',
    bn: 'রাজস্থান',
    gu: 'રાજસ્થાન',
    or: 'ରାଜସ୍ଥାନ'
  },
  'madhya pradesh': {
    en: 'Madhya Pradesh',
    te: 'మధ్యప్రదేశ్',
    hi: 'मध्य प्रदेश',
    ta: 'மத்தியப் பிரதேசம்',
    kn: 'ಮಧ್ಯಪ್ರದೇಶ',
    ml: 'മധ്യപ്രദേശ്',
    mr: 'मध्य प्रदेश',
    bn: 'মধ্যপ্রদেশ',
    gu: 'મધ્ય પ્રદેશ',
    or: 'ମଧ୍ୟ ପ୍ରଦେଶ'
  },
  'bihar': {
    en: 'Bihar',
    te: 'బీహార్',
    hi: 'बिहार',
    ta: 'பீகார்',
    kn: 'ಬಿಹಾರ',
    ml: 'ബിഹാർ',
    mr: 'बिहार',
    bn: 'বিহার',
    gu: 'બિહાર',
    or: 'ବିହାର'
  },
  'punjab': {
    en: 'Punjab',
    te: 'పంజాబ్',
    hi: 'पंजाब',
    ta: 'பஞ்சாப்',
    kn: 'ಪಂಜಾಬ್',
    ml: 'പഞ്ചാബ്',
    mr: 'पंजाब',
    bn: 'পাঞ্জাব',
    gu: 'પંજાબ',
    or: 'ପଞ୍ଜାବ'
  },
  'haryana': {
    en: 'Haryana',
    te: 'హర్యానా',
    hi: 'हरियाणा',
    ta: 'ஹரியானா',
    kn: 'ಹರಿಯಾಣ',
    ml: 'ഹരിയാന',
    mr: 'हरियाणा',
    bn: 'হরিয়ানা',
    gu: 'હરિયાણા',
    or: 'ହରିୟାଣା'
  },
  'delhi': {
    en: 'Delhi',
    te: 'ఢిల్లీ',
    hi: 'दिल्ली',
    ta: 'டெல்லி',
    kn: 'ದೆಹಲಿ',
    ml: 'ഡൽഹി',
    mr: 'दिल्ली',
    bn: 'দিল্লি',
    gu: 'દિલ્હી',
    or: 'ଦିଲ୍ଲୀ'
  },
  'assam': {
    en: 'Assam',
    te: 'అస్సాం',
    hi: 'असम',
    ta: 'அசாம்',
    kn: 'ಅಸ್ಸಾಂ',
    ml: 'അസം',
    mr: 'आसाम',
    bn: 'অসম',
    gu: 'આસામ',
    or: 'ଆସାମ'
  },
  'goa': {
    en: 'Goa',
    te: 'గోవా',
    hi: 'गोवा',
    ta: 'கோவா',
    kn: 'ಗೋವಾ',
    ml: 'ഗോവ',
    mr: 'गोवा',
    bn: 'গোয়া',
    gu: 'ગોવા',
    or: 'ଗୋଆ'
  }
};

/**
 * Native Names for Major Indian Districts (AP, TS, TN, KA, MH, etc.)
 */
export const DISTRICT_DICTIONARY = {
  // Andhra Pradesh Districts
  'east godavari': {
    en: 'East Godavari',
    te: 'తూర్పు గోదావరి',
    hi: 'पूर्वी गोदावरी',
    ta: 'கிழக்கு கோதாவரி',
    kn: 'ಪೂರ್ವ ಗೋದಾವರಿ',
    ml: 'കിഴക്കൻ ഗോദാവരി',
    mr: 'पूर्व गोदावरी',
    bn: 'পূর্ব গোদাবরী',
    gu: 'પૂર્વ ગોદાવરી',
    or: 'ପୂର୍ବ ଗୋଦାବରୀ'
  },
  'west godavari': {
    en: 'West Godavari',
    te: 'పశ్చిమ గోదావరి',
    hi: 'पश्चिम गोदावरी',
    ta: 'மேற்கு கோதாவரி',
    kn: 'ಪಶ್ಚಿಮ ಗೋದಾವರಿ',
    ml: 'പടിഞ്ഞാറൻ ഗോദാവരി',
    mr: 'पश्चिम गोदावरी',
    bn: 'পশ্চিম গোদাবরী',
    gu: 'પશ્ચિમ ગોદાવરી',
    or: 'ପଶ୍ଚିମ ଗୋଦାବରୀ'
  },
  'kakinada': {
    en: 'Kakinada',
    te: 'కాకినాడ',
    hi: 'काकीनाडा',
    ta: 'காக்கிநாடா',
    kn: 'ಕಾಕಿನಾಡ',
    ml: 'കാക്കിനട',
    mr: 'काकीनाडा',
    bn: 'কাকিনাডা',
    gu: 'કાકીનાડા',
    or: 'କାକିନାଡ଼ା'
  },
  'konaseema': {
    en: 'Konaseema',
    te: 'కోనసీమ',
    hi: 'कोनासीमा',
    ta: 'கோனசீமா',
    kn: 'ಕೋನಸೀಮಾ',
    ml: 'കോനസീമ',
    mr: 'कोनासीमा',
    bn: 'কোনাসীমা',
    gu: 'કોનાસીમા',
    or: 'କୋଣସୀମା'
  },
  'eluru': {
    en: 'Eluru',
    te: 'ఏలూరు',
    hi: 'एलूरु',
    ta: 'ஏலூரு',
    kn: 'ಏಲೂರು',
    ml: 'ഏലൂരു',
    mr: 'एलुरु',
    bn: 'এলুরু',
    gu: 'એલુરુ',
    or: 'ଏଲୁରୁ'
  },
  'krishna': {
    en: 'Krishna',
    te: 'కృష్ణా',
    hi: 'कृष्णा',
    ta: 'கிருஷ்ணா',
    kn: 'ಕೃಷ್ಣಾ',
    ml: 'കൃഷ്ണ',
    mr: 'कृष्णा',
    bn: 'কৃষ্ণা',
    gu: 'કૃષ્ણા',
    or: 'କୃଷ୍ଣା'
  },
  'ntr': {
    en: 'NTR',
    te: 'ఎన్టీఆర్',
    hi: 'एनटीआर',
    ta: 'என்டிஆர்',
    kn: 'ಎನ್ಟಿಆರ್',
    ml: 'എൻടിആർ',
    mr: 'एनटीआर',
    bn: 'এনটিআর',
    gu: 'એનટીઆર',
    or: 'ଏନଟିଆର'
  },
  'guntur': {
    en: 'Guntur',
    te: 'గుంటూరు',
    hi: 'गुंटूर',
    ta: 'குண்டூர்',
    kn: 'ಗುಂಟೂರು',
    ml: 'ഗുണ്ടൂർ',
    mr: 'गुंटूर',
    bn: 'গুন্টুর',
    gu: 'ગુંટૂર',
    or: 'ଗୁଣ୍ଟୁର'
  },
  'bapatla': {
    en: 'Bapatla',
    te: 'బాపట్ల',
    hi: 'बापटला',
    ta: 'பாபட்லா',
    kn: 'ಬಾಪಟ್ಲ',
    ml: 'ബാപട്ല',
    mr: 'बापटला',
    bn: 'বাপটলা',
    gu: 'બાપટલા',
    or: 'ବାପଟଲା'
  },
  'palnadu': {
    en: 'Palnadu',
    te: 'పల్నాడు',
    hi: 'पलनाडु',
    ta: 'பல்நாடு',
    kn: 'ಪಲ್ನಾಡು',
    ml: 'പൽനാട്',
    mr: 'पलनाडु',
    bn: 'পলনাডু',
    gu: 'પલનાડુ',
    or: 'ପଲନାଡୁ'
  },
  'prakasam': {
    en: 'Prakasam',
    te: 'ప్రకాశం',
    hi: 'प्रकाशम',
    ta: 'பிரகாசம்',
    kn: 'ಪ್ರಕಾಶಂ',
    ml: 'പ്രകാശം',
    mr: 'प्रकाशम',
    bn: 'প্রকাশম',
    gu: 'પ્રકાશમ',
    or: 'ପ୍ରକାଶମ'
  },
  'nellore': {
    en: 'Nellore',
    te: 'నెల్లూరు',
    hi: 'नेल्लोर',
    ta: 'நெல்லூர்',
    kn: 'ನೆಲ್ಲೂರು',
    ml: 'നെല്ലൂർ',
    mr: 'नेल्लोर',
    bn: 'নেলোর',
    gu: 'નેલ્લોર',
    or: 'ନେଲୋର'
  },
  'visakhapatnam': {
    en: 'Visakhapatnam',
    te: 'విశాఖపట్నం',
    hi: 'विशाखापट्टनम',
    ta: 'விசாகப்பட்டினம்',
    kn: 'ವಿಶಾಖಪಟ್ಟಣ',
    ml: 'വിശാഖപട്ടണം',
    mr: 'विशाखापट्टणम',
    bn: 'বিশাখাপত্তনম',
    gu: 'વિશાખાપટ્ટનમ',
    or: 'ବିଶାଖାପାଟଣା'
  },
  'anakapalli': {
    en: 'Anakapalli',
    te: 'అనకాపల్లి',
    hi: 'अनकापल्ली',
    ta: 'அனகாபள்ளி',
    kn: 'ಅನಕಾಪಲ್ಲಿ',
    ml: 'അനകാപള്ളി',
    mr: 'अनकापल्ली',
    bn: 'অনকাপল্লী',
    gu: 'અનકાપલ્લી',
    or: 'ଅନକାପଲ୍ଲୀ'
  },
  'vizianagaram': {
    en: 'Vizianagaram',
    te: 'విజయనగరం',
    hi: 'विजयनगरम',
    ta: 'விஜயநகரம்',
    kn: 'ವಿಜಯನಗರಂ',
    ml: 'വിജയനഗരം',
    mr: 'विजयनगरम',
    bn: 'বিজয়নগরম',
    gu: 'વિજયનગરમ',
    or: 'ବିଜୟନଗରମ'
  },
  'srikakulam': {
    en: 'Srikakulam',
    te: 'శ్రీకాకుళం',
    hi: 'श्रीकाकुलम',
    ta: 'ஸ்ரீகாகுளம்',
    kn: 'ಶ್ರೀಕಾಕುಳಂ',
    ml: 'ശ്രീകാകുളം',
    mr: 'श्रीकाकुलम',
    bn: 'শ্রীকাকুলাম',
    gu: 'શ્રીકાકુલમ',
    or: 'ଶ୍ରୀକାକୁଲମ'
  },
  'kurnool': {
    en: 'Kurnool',
    te: 'కర్నూలు',
    hi: 'कर्नूल',
    ta: 'கர்நூல்',
    kn: 'ಕರ್ನೂಲು',
    ml: 'കർണൂൽ',
    mr: 'कुर्नूल',
    bn: 'কুর্নুল',
    gu: 'કુર્નૂલ',
    or: 'କୁର୍ନୁଲ'
  },
  'nandyal': {
    en: 'Nandyal',
    te: 'నంద్యాల',
    hi: 'नंद्याल',
    ta: 'நந்தியால்',
    kn: 'ನಂದ್ಯಾಲ',
    ml: 'നന്ത്യാൽ',
    mr: 'नंद्याल',
    bn: 'নন্দিয়াল',
    gu: 'નંદ્યાલ',
    or: 'ନନ୍ଦ୍ୟାଲ'
  },
  'anantapur': {
    en: 'Anantapur',
    te: 'అనంతపురం',
    hi: 'अनंतपुर',
    ta: 'அனந்தபூர்',
    kn: 'ಅನಂತಪುರ',
    ml: 'അനന്തപൂർ',
    mr: 'अनंतपूर',
    bn: 'অনন্তপুর',
    gu: 'અનંતપુર',
    or: 'ଅନନ୍ତପୁର'
  },
  'chittoor': {
    en: 'Chittoor',
    te: 'చిత్తూరు',
    hi: 'चित्तूर',
    ta: 'சித்தூர்',
    kn: 'ಚಿತ್ತೂರು',
    ml: 'ചിറ്റൂർ',
    mr: 'चित्तूर',
    bn: 'চিত্তুর',
    gu: 'ચિત્તૂર',
    or: 'ଚିତ୍ତୁର'
  },
  'tirupati': {
    en: 'Tirupati',
    te: 'తిరుపతి',
    hi: 'तिरुपति',
    ta: 'திருப்பதி',
    kn: 'ತಿರುಪತಿ',
    ml: 'തിരുപ്പതി',
    mr: 'तिरुपती',
    bn: 'তিরুপতি',
    gu: 'તિરુપતિ',
    or: 'ତିରୁପତି'
  },
  'kadapa': {
    en: 'Kadapa',
    te: 'కడప',
    hi: 'कडपा',
    ta: 'கடப்பா',
    kn: 'ಕಡಪ',
    ml: 'കടപ്പ',
    mr: 'कडप्पा',
    bn: 'কাদাপা',
    gu: 'કડપા',
    or: 'କଡ଼ପା'
  },

  // Telangana Districts
  'hyderabad': {
    en: 'Hyderabad',
    te: 'హైదరాబాద్',
    hi: 'हैदराबाद',
    ta: 'ஹைதராபாத்',
    kn: 'ಹೈದರಾಬಾದ್',
    ml: 'ഹൈദരാബാദ്',
    mr: 'हैदराबाद',
    bn: 'হায়দরাবাদ',
    gu: 'હૈદરાબાદ',
    or: 'ହାଇଦ୍ରାବାଦ'
  },
  'rangareddy': {
    en: 'Rangareddy',
    te: 'రంగారెడ్డి',
    hi: 'रंगारेड्डी',
    ta: 'ரங்காரெட்டி',
    kn: 'ರಂಗಾರೆಡ್ಡಿ',
    ml: 'രംഗറെഡ്ഡി',
    mr: 'रंगारेड्डी',
    bn: 'রঙ্গারেড্ডি',
    gu: 'રંગારેડ્ડી',
    or: 'ରଙ୍ଗାରେଡ୍ଡୀ'
  },
  'medchal': {
    en: 'Medchal-Malkajgiri',
    te: 'మేడ్చల్-మల్కాజ్‌గిరి',
    hi: 'मेडचल-मलकाजगिरी',
    ta: 'மேட்சல்-மல்காஜ்கிரி',
    kn: 'ಮೇಡ್ಚಲ್-ಮಲ್ಕಾಜ್‌ಗಿರಿ',
    ml: 'മേഡ്ചൽ-മൽകാജ്ഗിരി',
    mr: 'मेडचल-मलकाजगिरी',
    bn: 'মেদচল-মলকাজগিরি',
    gu: 'મેડચલ-મલકાજગિરી',
    or: 'ମେଡଚଲ-ମଲକାଜଗିରି'
  },
  'warangal': {
    en: 'Warangal',
    te: 'వరంగల్',
    hi: 'वारंगल',
    ta: 'வாரங்கல்',
    kn: 'ವಾರಂಗಲ್',
    ml: 'വാറങ്കൽ',
    mr: 'वारंगळ',
    bn: 'ওয়ারাঙ্গল',
    gu: 'વારંગલ',
    or: 'ୱାରଙ୍ଗଲ'
  },
  'hanumakonda': {
    en: 'Hanumakonda',
    te: 'హనుమకొండ',
    hi: 'हनुमकोंडा',
    ta: 'ஹனுமகோண்டா',
    kn: 'ಹನುಮಕೊಂಡ',
    ml: 'ഹനുമകൊണ്ട',
    mr: 'हनुमकोंडा',
    bn: 'হনুমাণ্ডা',
    gu: 'હનુમકોંડા',
    or: 'ହନୁମକୋଣ୍ଡା'
  },
  'karimnagar': {
    en: 'Karimnagar',
    te: 'కరీంనగర్',
    hi: 'करीमनगर',
    ta: 'கரீம்நகர்',
    kn: 'ಕರೀಂನಗರ',
    ml: 'കരിംനഗർ',
    mr: 'करीमनगर',
    bn: 'করিম নগর',
    gu: 'કરીમનગર',
    or: 'କରୀମନଗର'
  },
  'nizamabad': {
    en: 'Nizamabad',
    te: 'నిజామాబాద్',
    hi: 'निजामाबाद',
    ta: 'நிசாமாபாத்',
    kn: 'ನಿಜಾಮಾಬಾದ್',
    ml: 'നിസാമാബാദ്',
    mr: 'निझामाबाद',
    bn: 'নিজামাবাদ',
    gu: 'નિઝામાબાદ',
    or: 'ନିଜାମାବାଦ'
  },
  'khammam': {
    en: 'Khammam',
    te: 'ఖమ్మం',
    hi: 'खम्मम',
    ta: 'கம்மம்',
    kn: 'ಖಮ್ಮಂ',
    ml: 'ഖമ്മം',
    mr: 'खम्मम',
    bn: 'খাম্মাম',
    gu: 'ખમ્મમ',
    or: 'ଖମ୍ମମ'
  },
  'nalgonda': {
    en: 'Nalgonda',
    te: 'నల్గొండ',
    hi: 'नलगोंडा',
    ta: 'நல்கொண்டா',
    kn: 'ನಲ್ಗೊಂಡ',
    ml: 'നൽഗൊണ്ട',
    mr: 'नलगोंडा',
    bn: 'নলগোন্ডা',
    gu: 'નલગોંડા',
    or: 'ନଲଗୋଣ୍ଡା'
  },
  'siddipet': {
    en: 'Siddipet',
    te: 'సిద్దిపేట',
    hi: 'सिद्दीपेट',
    ta: 'சித்திபேட்டை',
    kn: 'ಸಿದ್ಧಿಪೇಟೆ',
    ml: 'സിദ്ധിപേട്ട',
    mr: 'सिद्दीपेट',
    bn: 'সিদ্দিপেট',
    gu: 'સિદ્દીપેટ',
    or: 'ସିଦ୍ଦିପେଟ'
  },

  // Major Districts Across India
  'thanjavur': {
    en: 'Thanjavur',
    te: 'తంజావూరు',
    hi: 'तंजावुर',
    ta: 'தஞ்சாவூர்',
    kn: 'ತಂಜಾವೂರು',
    ml: 'തഞ്ചാവൂർ',
    mr: 'तंजावर',
    bn: 'তাঞ্জাভুর',
    gu: 'તંજાવુર',
    or: 'ଥଞ୍ଜାଭୁର'
  },
  'mysuru': {
    en: 'Mysuru',
    te: 'మైసూరు',
    hi: 'मैसूरु',
    ta: 'மைசூர்',
    kn: 'ಮೈಸೂರು',
    ml: 'മൈസൂരു',
    mr: 'म्हैसूर',
    bn: 'মহীশূর',
    gu: 'મૈસૂર',
    or: 'ମହୀଶୂର'
  },
  'mysore': {
    en: 'Mysuru',
    te: 'మైసూరు',
    hi: 'मैसूरु',
    ta: 'மைசூர்',
    kn: 'ಮೈಸೂರು',
    ml: 'മൈസൂരു',
    mr: 'म्हैसूर',
    bn: 'মহীশূর',
    gu: 'મૈસૂર',
    or: 'ମହୀଶୂର'
  },
  'alappuzha': {
    en: 'Alappuzha',
    te: 'అలప్పుళ',
    hi: 'अलप्पुझा',
    ta: 'ஆலப்புழா',
    kn: 'ಅಲಪ್ಪುಳ',
    ml: 'ആലപ്പുഴ',
    mr: 'अलप्पुळा',
    bn: 'আলাপ্পুঝা',
    gu: 'અલપ્પુઝા',
    or: 'ଆଲାପୁଝା'
  },
  'pune': {
    en: 'Pune',
    te: 'పూణే',
    hi: 'पुणे',
    ta: 'புனே',
    kn: 'ಪುಣೆ',
    ml: 'പുനെ',
    mr: 'पुणे',
    bn: 'পুনে',
    gu: 'પુણે',
    or: 'ପୁଣେ'
  },
  'varanasi': {
    en: 'Varanasi',
    te: 'వారణాసి',
    hi: 'वाराणसी',
    ta: 'வாரணாசி',
    kn: 'ವಾರಣಾಸಿ',
    ml: 'വാരാണസി',
    mr: 'वाराणसी',
    bn: 'বারাণসী',
    gu: 'વારાણસી',
    or: 'ବାରାଣସୀ'
  },
  'birbhum': {
    en: 'Birbhum',
    te: 'బీర్భూమ్',
    hi: 'बीरभूम',
    ta: 'பீரபூம்',
    kn: 'ಬೀರ್ಭೂಮ್',
    ml: 'ബിർഭൂം',
    mr: 'बीरभूम',
    bn: 'বীরভূম',
    gu: 'બીરભૂમ',
    or: 'ବୀରଭୂମ'
  },
  'anand': {
    en: 'Anand',
    te: 'ఆనంద్',
    hi: 'आणंद',
    ta: 'ஆனந்த்',
    kn: 'ಆನಂದ್',
    ml: 'ആനന്ദ്',
    mr: 'आणंद',
    bn: 'আনন্দ',
    gu: 'આણંદ',
    or: 'ଆନନ୍ଦ'
  },
  'puri': {
    en: 'Puri',
    te: 'పూరి',
    hi: 'पुरी',
    ta: 'பூரி',
    kn: 'ಪುರಿ',
    ml: 'പുരി',
    mr: 'पुरी',
    bn: 'পুরী',
    gu: 'પુરી',
    or: 'ପୁରୀ'
  }
};

/**
 * Common Village / Mandal Name Suffix phonetic replacements for natural Indic sound
 */
const COMMON_SUFFIX_MAP = [
  { match: /puram$/i, te: 'పురం', hi: 'पुरम', ta: 'புரம்', kn: 'ಪುರಂ', ml: 'പുരം', mr: 'पूर', bn: 'পুর', gu: 'પુરમ', or: 'ପୁରମ' },
  { match: /pudi$/i, te: 'పూడి', hi: 'पुडी', ta: 'பூடி', kn: 'ಪುಡಿ', ml: 'പുഡി', mr: 'पुडी', bn: 'পুডি', gu: 'પુડી', or: 'ପୁଡି' },
  { match: /palli$/i, te: 'పల్లి', hi: 'पल्ली', ta: 'பள்ளி', kn: 'ಪಳ್ಳಿ', ml: 'പള്ളി', mr: 'पल्ली', bn: 'পল্লী', gu: 'પલ્લી', or: 'ପଲ୍ଲୀ' },
  { match: /pally$/i, te: 'పల్లి', hi: 'पल्ली', ta: 'பள்ளி', kn: 'ಪಳ್ಳಿ', ml: 'പള്ളി', mr: 'पल्ली', bn: 'পল্লী', gu: 'પલ્લી', or: 'ପଲ୍ଲୀ' },
  { match: /pet$/i, te: 'పేట', hi: 'पेट', ta: 'பேட்டை', kn: 'ಪೇಟೆ', ml: 'പേട്ട', mr: 'पेठ', bn: 'পেট', gu: 'પેટ', or: 'ପେଟ' },
  { match: /peta$/i, te: 'పేట', hi: 'पेटा', ta: 'பேட்டை', kn: 'ಪೇಟೆ', ml: 'പേട്ട', mr: 'पेटा', bn: 'পেটা', gu: 'પેટા', or: 'ପେଟା' },
  { match: /nagar$/i, te: 'నగర్', hi: 'नगर', ta: 'நகர்', kn: 'ನಗರ', ml: 'നഗർ', mr: 'नगर', bn: 'নগর', gu: 'નગર', or: 'ନଗର' },
  { match: /bad$/i, te: 'బాద్', hi: 'बाद', ta: 'பாத்', kn: 'ಬಾದ್', ml: 'ബാദ്', mr: 'बाद', bn: 'বাদ', gu: 'બાદ', or: 'ବାଦ' },
  { match: /guda$/i, te: 'గూడ', hi: 'गुड़ा', ta: 'கூடா', kn: 'ಗೂಡ', ml: 'ഗുഡ', mr: 'गुडा', bn: 'গুডা', gu: 'ગુડા', or: 'ଗୁଡ଼ା' },
  { match: /konda$/i, te: 'కొండ', hi: 'कोंडा', ta: 'கொண்டா', kn: 'ಕೊಂಡ', ml: 'കൊണ്ട', mr: 'कोंडा', bn: 'কোন্ডা', gu: 'કોંડા', or: 'କୋଣ୍ଡା' },
  { match: /cheruvu$/i, te: 'చెరువు', hi: 'चेरुवू', ta: 'செருவு', kn: 'ಚೆರುವು', ml: 'ചെറുവ്', mr: 'चेरुवू', bn: 'চেরুভু', gu: 'ચેરૂવૂ', or: 'ଚେରୁଭୁ' },
  { match: /palem$/i, te: 'పాలెం', hi: 'पालेम', ta: 'பாலெம்', kn: 'ಪಾಲೆಂ', ml: 'പാലം', mr: 'पालेम', bn: 'পালেম', gu: 'પાલેમ', or: 'ପାଲେମ' },
  { match: /kota$/i, te: 'కోట', hi: 'कोटा', ta: 'கோட்டை', kn: 'ಕೋಟೆ', ml: 'കോട്ട', mr: 'कोटा', bn: 'কোটা', gu: 'કોટા', or: 'କୋଟା' },
  { match: /patnam$/i, te: 'పట్నం', hi: 'पटनम', ta: 'பட்டினம்', kn: 'ಪಟ್ಟಣ', ml: 'പട്ടണം', mr: 'पट्टण', bn: 'পত্তনম', gu: 'પટનમ', or: 'ପାଟଣା' },
  { match: /valasa$/i, te: 'వలస', hi: 'वलसा', ta: 'வலசா', kn: 'ವಲಸ', ml: 'വലസ', mr: 'वलसा', bn: 'ভলসা', gu: 'વલસા', or: 'ଭଲସା' }
];

// In-Memory Transliteration Cache
const MEMORY_CACHE = new Map();

// Load persistent cache from localStorage
if (typeof localStorage !== 'undefined') {
  try {
    const saved = localStorage.getItem('where_i_am_translit_cache_v2');
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.entries(parsed).forEach(([k, v]) => MEMORY_CACHE.set(k, v));
    }
  } catch (e) {
    console.warn('[ScriptConverter] Cache restore skipped:', e);
  }
}

function saveToPersistentCache(key, value) {
  MEMORY_CACHE.set(key, value);
  if (typeof localStorage !== 'undefined') {
    try {
      const obj = {};
      let count = 0;
      // Store up to 500 entries
      for (const [k, v] of MEMORY_CACHE.entries()) {
        if (count++ > 500) break;
        obj[k] = v;
      }
      localStorage.setItem('where_i_am_translit_cache_v2', JSON.stringify(obj));
    } catch {
      // localStorage may be full or disabled
    }
  }
}

// Clean administrative words from string
export function cleanAdminSuffix(name) {
  if (!name) return '';
  return String(name)
    .replace(/\s+(mandal|mandalam|tehsil|taluk|taluka|subdistrict|district|division|village)\b/gi, '')
    .trim();
}

// Check if string contains any Latin characters (A-Z)
export function hasLatinCharacters(str) {
  return /[a-zA-Z]/.test(String(str || ''));
}

// ============================================================================
// STEP C: 100% OFFLINE PHONETIC ROMAN-TO-INDIC SCRIPT TRANSLITERATOR
// ============================================================================

const INDIC_ALPHABETS = {
  // Devanagari (Hindi, Marathi)
  hi: {
    vowels: { a: 'अ', aa: 'आ', i: 'इ', ee: 'ई', u: 'उ', oo: 'ऊ', e: 'ए', ai: 'ऐ', o: 'ओ', au: 'औ' },
    matras: { a: '', aa: 'ा', i: 'ि', ee: 'ी', u: 'ु', oo: 'ू', e: 'े', ai: 'ै', o: 'ो', au: 'ौ', virama: '्' },
    consonants: {
      k: 'क', kh: 'ख', g: 'ग', gh: 'घ', ng: 'ङ',
      ch: 'च', chh: 'छ', j: 'ज', jh: 'झ', ny: 'ञ',
      t: 'त', th: 'थ', d: 'द', dh: 'ध', n: 'न',
      tt: 'ट', tth: 'ठ', dd: 'ड', ddh: 'ढ', nn: 'ण',
      p: 'प', ph: 'फ', f: 'फ़', b: 'ब', bh: 'भ', m: 'म',
      y: 'य', r: 'र', l: 'ल', v: 'व', w: 'व',
      sh: 'श', shh: 'ष', s: 'स', h: 'ह'
    },
    anusvara: 'ं'
  },
  mr: {
    vowels: { a: 'अ', aa: 'आ', i: 'इ', ee: 'ई', u: 'उ', oo: 'ऊ', e: 'ए', ai: 'ऐ', o: 'ओ', au: 'औ' },
    matras: { a: '', aa: 'ा', i: 'ि', ee: 'ी', u: 'ु', oo: 'ू', e: 'े', ai: 'ै', o: 'ो', au: 'ौ', virama: '्' },
    consonants: {
      k: 'क', kh: 'ख', g: 'ग', gh: 'घ', ng: 'ङ',
      ch: 'च', chh: 'छ', j: 'ज', jh: 'झ', ny: 'ञ',
      t: 'त', th: 'थ', d: 'द', dh: 'ध', n: 'न',
      tt: 'ट', tth: 'ठ', dd: 'ड', ddh: 'ढ', nn: 'ण',
      p: 'प', ph: 'फ', f: 'फ', b: 'ब', bh: 'भ', m: 'म',
      y: 'य', r: 'र', l: 'ल', v: 'व', w: 'व',
      sh: 'श', shh: 'ष', s: 'स', h: 'ह'
    },
    anusvara: 'ं'
  },
  // Telugu
  te: {
    vowels: { a: 'అ', aa: 'ఆ', i: 'ఇ', ee: 'ఈ', u: 'ఉ', oo: 'ఊ', e: 'ఎ', ai: 'ఐ', o: 'ఒ', au: 'ఔ' },
    matras: { a: '', aa: 'ా', i: 'ి', ee: 'ీ', u: 'ు', oo: 'ూ', e: 'ే', ai: 'ై', o: 'ో', au: 'ౌ', virama: '్' },
    consonants: {
      k: 'క', kh: 'ఖ', g: 'గ', gh: 'ఘ', ng: 'ఙ',
      ch: 'చ', chh: 'ఛ', j: 'జ', jh: 'ఝ', ny: 'ఞ',
      t: 'త', th: 'థ', d: 'ద', dh: 'ధ', n: 'న',
      tt: 'ట', tth: 'ఠ', dd: 'డ', ddh: 'ఢ', nn: 'ణ',
      p: 'ప', ph: 'ఫ', f: 'ఫ', b: 'బ', bh: 'భ', m: 'మ',
      y: 'య', r: 'ర', l: 'ల', v: 'వ', w: 'వ',
      sh: 'శ', shh: 'ష', s: 'స', h: 'హ'
    },
    anusvara: 'ం'
  },
  // Tamil
  ta: {
    vowels: { a: 'அ', aa: 'ஆ', i: 'இ', ee: 'ஈ', u: 'உ', oo: 'ஊ', e: 'எ', ai: 'ஐ', o: 'ஒ', au: 'ஔ' },
    matras: { a: '', aa: 'ா', i: 'ி', ee: 'ீ', u: 'ு', oo: 'ூ', e: 'ெ', ai: 'ை', o: 'ொ', au: 'ௌ', virama: '்' },
    consonants: {
      k: 'க', kh: 'க', g: 'க', gh: 'க', ng: 'ங',
      ch: 'ச', chh: 'ச', j: 'ஜ', jh: 'ச', ny: 'ஞ',
      t: 'த', th: 'த', d: 'த', dh: 'த', n: 'ந',
      tt: 'ட', tth: 'ட', dd: 'ட', ddh: 'ட', nn: 'ண',
      p: 'ப', ph: 'ப', f: 'ப', b: 'ப', bh: 'ப', m: 'ம',
      y: 'ய', r: 'ர', l: 'ல', v: 'வ', w: 'வ',
      sh: 'ஷ', shh: 'ஷ', s: 'ஸ', h: 'ஹ'
    },
    anusvara: 'ம்'
  },
  // Kannada
  kn: {
    vowels: { a: 'ಅ', aa: 'ಆ', i: 'ಇ', ee: 'ಈ', u: 'ಉ', oo: 'ಊ', e: 'ಎ', ai: 'ಐ', o: 'ಒ', au: 'ಔ' },
    matras: { a: '', aa: 'ಾ', i: 'ಿ', ee: 'ೀ', u: 'ು', oo: 'ೂ', e: 'ೆ', ai: 'ೈ', o: 'ೊ', au: 'ೌ', virama: '್' },
    consonants: {
      k: 'ಕ', kh: 'ಖ', g: 'ಗ', gh: 'ಘ', ng: 'ಙ',
      ch: 'ಚ', chh: 'ಛ', j: 'ಜ', jh: 'ಝ', ny: 'ಞ',
      t: 'ತ', th: 'ಥ', d: 'ದ', dh: 'ಧ', n: 'ನ',
      tt: 'ಟ', tth: 'ಠ', dd: 'ಡ', ddh: 'ಢ', nn: 'ಣ',
      p: 'ಪ', ph: 'ಫ', f: 'ಫ', b: 'ಬ', bh: 'ಭ', m: 'ಮ',
      y: 'ಯ', r: 'ರ', l: 'ಲ', v: 'ವ', w: 'ವ',
      sh: 'ಶ', shh: 'ಷ', s: 'ಸ', h: 'ಹ'
    },
    anusvara: 'ಂ'
  },
  // Malayalam
  ml: {
    vowels: { a: 'അ', aa: 'ആ', i: 'ഇ', ee: 'ഈ', u: 'ഉ', oo: 'ഊ', e: 'എ', ai: 'ഐ', o: 'ഒ', au: 'ഔ' },
    matras: { a: '', aa: 'ാ', i: 'ി', ee: 'ീ', u: 'ു', oo: 'ൂ', e: 'െ', ai: 'ൈ', o: 'ൊ', au: 'ൌ', virama: '്' },
    consonants: {
      k: 'ക', kh: 'ഖ', g: 'ഗ', gh: 'ഘ', ng: 'ങ',
      ch: 'ച', chh: 'ഛ', j: 'ജ', jh: 'ഝ', ny: 'ഞ',
      t: 'ത', th: 'ഥ', d: 'ദ', dh: 'ധ', n: 'ന',
      tt: 'ട', tth: 'ഠ', dd: 'ഡ', ddh: 'ഢ', nn: 'ണ',
      p: 'പ', ph: 'ഫ', f: 'ഫ', b: 'ബ', bh: 'ഭ', m: 'മ',
      y: 'യ', r: 'ര', l: 'ല', v: 'വ', w: 'വ',
      sh: 'ശ', shh: 'ഷ', s: 'സ', h: 'ഹ'
    },
    anusvara: 'ം'
  },
  // Bengali
  bn: {
    vowels: { a: 'অ', aa: 'আ', i: 'ই', ee: 'ঈ', u: 'উ', oo: 'ঊ', e: 'এ', ai: 'ঐ', o: 'ও', au: 'ঔ' },
    matras: { a: '', aa: 'া', i: 'ি', ee: 'ী', u: 'ু', oo: 'ূ', e: 'ে', ai: 'ৈ', o: 'ো', au: 'ৌ', virama: '্' },
    consonants: {
      k: 'ক', kh: 'খ', g: 'গ', gh: 'ঘ', ng: 'ঙ',
      ch: 'চ', chh: 'ছ', j: 'জ', jh: 'ঝ', ny: 'ঞ',
      t: 'ত', th: 'থ', d: 'দ', dh: 'ধ', n: 'ন',
      tt: 'ট', tth: 'ঠ', dd: 'ড', ddh: 'ঢ', nn: 'ণ',
      p: 'প', ph: 'ফ', f: 'ফ', b: 'ব', bh: 'ভ', m: 'ম',
      y: 'য', r: 'র', l: 'ল', v: 'ভ', w: 'ও',
      sh: 'শ', shh: 'ষ', s: 'স', h: 'হ'
    },
    anusvara: 'ং'
  },
  // Gujarati
  gu: {
    vowels: { a: 'અ', aa: 'આ', i: 'ઇ', ee: 'ઈ', u: 'ઉ', oo: 'ઊ', e: 'એ', ai: 'ઐ', o: 'ઓ', au: 'ઔ' },
    matras: { a: '', aa: 'ા', i: 'િ', ee: 'ી', u: 'ુ', oo: 'ૂ', e: 'ે', ai: 'ૈ', o: 'ો', au: 'ૌ', virama: '્' },
    consonants: {
      k: 'ક', kh: 'ખ', g: 'ગ', gh: 'ઘ', ng: 'ઙ',
      ch: 'ચ', chh: 'છ', j: 'જ', jh: 'ઝ', ny: 'ઞ',
      t: 'ત', th: 'થ', d: 'દ', dh: 'ધ', n: 'ન',
      tt: 'ટ', tth: 'ઠ', dd: 'ડ', ddh: 'ઢ', nn: 'ણ',
      p: 'પ', ph: 'ફ', f: 'ફ', b: 'બ', bh: 'ભ', m: 'મ',
      y: 'ય', r: 'ર', l: 'લ', v: 'વ', w: 'વ',
      sh: 'શ', shh: 'ષ', s: 'સ', h: 'હ'
    },
    anusvara: 'ં'
  },
  // Odia
  or: {
    vowels: { a: 'ଅ', aa: 'ଆ', i: 'ଇ', ee: 'ଈ', u: 'ଉ', oo: 'ଊ', e: 'ଏ', ai: 'ଐ', o: 'ଓ', au: 'ଔ' },
    matras: { a: '', aa: 'ା', i: 'ି', ee: 'ୀ', u: 'ୁ', oo: 'ୂ', e: 'େ', ai: 'ୈ', o: 'ୋ', au: 'ୌ', virama: '୍' },
    consonants: {
      k: 'କ', kh: 'ଖ', g: 'ଗ', gh: 'ଘ', ng: 'ଙ',
      ch: 'ଚ', chh: 'ଛ', j: 'ଜ', jh: 'ଝ', ny: 'ଞ',
      t: 'ତ', th: 'ଥ', d: 'ଦ', dh: 'ଧ', n: 'ନ',
      tt: 'ଟ', tth: 'ଠ', dd: 'ଡ', ddh: 'ଢ', nn: 'ଣ',
      p: 'ପ', ph: 'ଫ', f: 'ଫ', b: 'ବ', bh: 'ଭ', m: 'ମ',
      y: 'ଯ', r: 'ର', l: 'ଲ', v: 'ଭ', w: 'ୱ',
      sh: 'ଶ', shh: 'ଷ', s: 'ସ', h: 'ହ'
    },
    anusvara: 'ଂ'
  }
};

const VOWEL_RULES = [
  { key: 'aa', val: 'aa' },
  { key: 'ee', val: 'ee' },
  { key: 'oo', val: 'oo' },
  { key: 'ai', val: 'ai' },
  { key: 'au', val: 'au' },
  { key: 'ea', val: 'ee' },
  { key: 'a', val: 'a' },
  { key: 'i', val: 'i' },
  { key: 'u', val: 'u' },
  { key: 'e', val: 'e' },
  { key: 'o', val: 'o' }
];

const CONSONANT_RULES = [
  { key: 'chh', val: 'chh' },
  { key: 'tth', val: 'tth' },
  { key: 'ddh', val: 'ddh' },
  { key: 'shh', val: 'shh' },
  { key: 'kh', val: 'kh' },
  { key: 'gh', val: 'gh' },
  { key: 'ch', val: 'ch' },
  { key: 'jh', val: 'jh' },
  { key: 'th', val: 'th' },
  { key: 'dh', val: 'dh' },
  { key: 'tt', val: 'tt' },
  { key: 'dd', val: 'dd' },
  { key: 'nn', val: 'nn' },
  { key: 'ph', val: 'ph' },
  { key: 'bh', val: 'bh' },
  { key: 'sh', val: 'sh' },
  { key: 'ng', val: 'ng' },
  { key: 'ny', val: 'ny' },
  { key: 'k', val: 'k' },
  { key: 'g', val: 'g' },
  { key: 'c', val: 'ch' },
  { key: 'j', val: 'j' },
  { key: 't', val: 't' },
  { key: 'd', val: 'd' },
  { key: 'n', val: 'n' },
  { key: 'p', val: 'p' },
  { key: 'f', val: 'f' },
  { key: 'b', val: 'b' },
  { key: 'm', val: 'm' },
  { key: 'y', val: 'y' },
  { key: 'r', val: 'r' },
  { key: 'l', val: 'l' },
  { key: 'v', val: 'v' },
  { key: 'w', val: 'w' },
  { key: 's', val: 's' },
  { key: 'h', val: 'h' },
  { key: 'z', val: 'j' },
  { key: 'x', val: 'k' },
  { key: 'q', val: 'k' }
];

/**
 * Phonetically transliterate a single English word into the target Indic script.
 * Guarantees zero English characters remain.
 */
export function offlinePhoneticWord(word, lang) {
  if (!word) return '';
  if (lang === 'en') return word;

  const table = INDIC_ALPHABETS[lang] || INDIC_ALPHABETS.hi;
  if (!table) return word;

  // Check known suffixes first (e.g. Gopalapuram -> Gopala + పురం)
  for (const suf of COMMON_SUFFIX_MAP) {
    if (suf.match.test(word) && suf[lang]) {
      const stem = word.replace(suf.match, '');
      const stemIndic = offlinePhoneticWord(stem, lang);
      return stemIndic + suf[lang];
    }
  }

  let out = '';
  let i = 0;
  const str = word.toLowerCase();

  while (i < str.length) {
    const char = str[i];

    // Non-alphabet passthrough (e.g. spaces, hyphens, numbers)
    if (!/[a-z]/.test(char)) {
      out += char;
      i++;
      continue;
    }

    // Check consonant match
    let cons = null;
    for (const c of CONSONANT_RULES) {
      if (str.startsWith(c.key, i)) {
        cons = c;
        break;
      }
    }

    if (cons) {
      const consChar = table.consonants[cons.val] || table.consonants[cons.val[0]] || '';
      i += cons.key.length;

      // Special case: 'n' followed by dental or retroflex consonant can form Anusvara or half-nasal
      if (cons.val === 'n' && i < str.length && /[dgtcbj]/.test(str[i])) {
        // e.g. "Dondapudi" -> "దొం..."
        out += table.anusvara;
        continue;
      }

      // Check following vowel
      let vow = null;
      for (const v of VOWEL_RULES) {
        if (str.startsWith(v.key, i)) {
          vow = v;
          break;
        }
      }

      if (vow) {
        const matra = table.matras[vow.val] !== undefined ? table.matras[vow.val] : (table.matras[vow.val[0]] || '');
        out += consChar + matra;
        i += vow.key.length;
      } else {
        // End of word or consonant cluster
        if (i >= str.length || !/[a-z]/.test(str[i])) {
          out += consChar;
        } else {
          // Virama for consonant cluster (e.g. "pr" in Pradesh)
          out += consChar + table.matras.virama;
        }
      }
    } else {
      // Independent vowel (at start of word or after another vowel)
      let vow = null;
      for (const v of VOWEL_RULES) {
        if (str.startsWith(v.key, i)) {
          vow = v;
          break;
        }
      }
      if (vow) {
        out += table.vowels[vow.val] || table.vowels[vow.val[0]] || '';
        i += vow.key.length;
      } else {
        out += char;
        i++;
      }
    }
  }

  return out;
}

/**
 * Phonetically transliterates any English string (single word or phrase) into target Indic script
 */
export function offlineRomanToIndic(text, lang) {
  if (!text || lang === 'en') return text || '';
  const words = String(text).split(/(\s+|[-/])/);
  return words.map((w) => {
    if (/^[a-zA-Z]+$/.test(w)) {
      return offlinePhoneticWord(w, lang);
    }
    return w;
  }).join('');
}

// ============================================================================
// STEP B: ONLINE NEURAL TRANSLITERATION (GOOGLE INPUT TOOLS API)
// ============================================================================

/**
 * Target language codes for Google Input Tools API
 */
const GOOGLE_ITC_MAP = {
  te: 'te-t-i0-und',
  hi: 'hi-t-i0-und',
  ta: 'ta-t-i0-und',
  kn: 'kn-t-i0-und',
  ml: 'ml-t-i0-und',
  mr: 'mr-t-i0-und',
  bn: 'bn-t-i0-und',
  gu: 'gu-t-i0-und',
  or: 'or-t-i0-und'
};

/**
 * Fetch online transliteration from Google Input Tools API with caching & timeout
 */
export async function fetchOnlineTransliteration(text, targetLang, timeoutMs = 2500) {
  if (!text || targetLang === 'en' || !hasLatinCharacters(text)) {
    return text;
  }

  const itc = GOOGLE_ITC_MAP[targetLang];
  if (!itc) {
    return offlineRomanToIndic(text, targetLang);
  }

  const cacheKey = `${targetLang}:${text.trim().toLowerCase()}`;
  if (MEMORY_CACHE.has(cacheKey)) {
    return MEMORY_CACHE.get(cacheKey);
  }

  // Check network availability
  const isOnline = typeof navigator !== 'undefined' && typeof navigator.onLine === 'boolean'
    ? navigator.onLine
    : true;
  if (!isOnline) {
    const offlineResult = offlineRomanToIndic(text, targetLang);
    saveToPersistentCache(cacheKey, offlineResult);
    return offlineResult;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url = `https://inputtools.google.com/request?text=${encodeURIComponent(text.trim())}&itc=${itc}&num=1`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      const transliterated = data?.[1]?.[0]?.[1]?.[0];
      if (transliterated && typeof transliterated === 'string' && transliterated.trim()) {
        const cleanResult = transliterated.trim();
        saveToPersistentCache(cacheKey, cleanResult);
        return cleanResult;
      }
    }
  } catch {
    clearTimeout(timer);
    // Ignore timeout / network failure gracefully and fall through to offline engine
  }

  // Fallback to 100% offline phonetic engine
  const offlineResult = offlineRomanToIndic(text, targetLang);
  saveToPersistentCache(cacheKey, offlineResult);
  return offlineResult;
}

// ============================================================================
// STEP A + B + C: MASTER LOCALIZATION FUNCTIONS
// ============================================================================

/**
 * Look up State in native script dictionary
 */
export function getLocalizedState(stateName, targetLang) {
  if (!stateName) return '';
  if (targetLang === 'en') return stateName;

  const key = String(stateName).trim().toLowerCase();
  if (STATE_DICTIONARY[key]?.[targetLang]) {
    return STATE_DICTIONARY[key][targetLang];
  }

  // If not in state dictionary, check cache or transliterate
  return offlineRomanToIndic(stateName, targetLang);
}

/**
 * Look up District in native script dictionary
 */
export function getLocalizedDistrict(districtName, targetLang) {
  if (!districtName) return '';
  const clean = cleanAdminSuffix(districtName);

  if (targetLang === 'en') {
    return `${clean} ${ADMIN_NOUNS.district.en}`;
  }

  const key = clean.toLowerCase();
  const districtSuffix = ADMIN_NOUNS.district[targetLang] || ADMIN_NOUNS.district.hi;

  if (DISTRICT_DICTIONARY[key]?.[targetLang]) {
    return `${DISTRICT_DICTIONARY[key][targetLang]} ${districtSuffix}`;
  }

  const transliterated = offlineRomanToIndic(clean, targetLang);
  return `${transliterated} ${districtSuffix}`;
}

/**
 * Localize Mandal in native script
 */
export function getLocalizedMandal(mandalName, targetLang) {
  if (!mandalName) return '';
  const clean = cleanAdminSuffix(mandalName);

  if (targetLang === 'en') {
    return `${clean} ${ADMIN_NOUNS.mandal.en}`;
  }

  const mandalSuffix = ADMIN_NOUNS.mandal[targetLang] || ADMIN_NOUNS.mandal.hi;
  const transliterated = offlineRomanToIndic(clean, targetLang);
  return `${transliterated} ${mandalSuffix}`;
}

/**
 * Localize Village in native script
 */
export function getLocalizedVillage(villageName, targetLang) {
  if (!villageName) return '';
  const clean = cleanAdminSuffix(villageName);

  if (targetLang === 'en') {
    return clean;
  }

  return offlineRomanToIndic(clean, targetLang);
}

/**
 * Synchronous Master Localizer:
 * Immediately returns 100% localized script using Step A (Dictionary) + Step C (Offline Phonetic Engine).
 * Runs with 0ms delay so UI reacts instantaneously on language switch.
 */
export function localizeLocationNamesSync(locationData, targetLang = 'en') {
  if (!locationData) {
    return {
      village: '',
      mandal: '',
      district: '',
      state: '',
      pincode: '',
      formattedTitle: ''
    };
  }

  const pincode = locationData.pincode || '';

  // 1. English: return clean Roman names
  if (targetLang === 'en') {
    const v = cleanAdminSuffix(locationData.spokenNames?.village || locationData.enNames?.village || locationData.village || '');
    const m = cleanAdminSuffix(locationData.spokenNames?.mandal || locationData.enNames?.mandal || locationData.mandal || '');
    const d = cleanAdminSuffix(locationData.spokenNames?.district || locationData.enNames?.district || locationData.district || '');
    const s = locationData.spokenNames?.state || locationData.enNames?.state || locationData.state || '';

    const village = v;
    const mandal = m ? `${m} ${ADMIN_NOUNS.mandal.en}` : '';
    const district = d ? `${d} ${ADMIN_NOUNS.district.en}` : '';
    const state = s;
    const formattedTitle = [village, mandal, district, state].filter(Boolean).join(', ');

    return { village, mandal, district, state, pincode, formattedTitle };
  }

  // 2. Target Indic Language: check pre-localized names object first
  if (locationData.names?.[targetLang]) {
    const pre = locationData.names[targetLang];
    const vPre = pre.village;
    const mPre = pre.mandal;
    const dPre = pre.district;
    const sPre = pre.state;

    // Verify they actually contain Indic characters
    if (vPre && !hasLatinCharacters(vPre) && dPre && !hasLatinCharacters(dPre)) {
      const mandalSuffix = ADMIN_NOUNS.mandal[targetLang] || '';
      const districtSuffix = ADMIN_NOUNS.district[targetLang] || '';

      const mandalFinal = mPre.includes(mandalSuffix) ? mPre : `${mPre} ${mandalSuffix}`.trim();
      const districtFinal = dPre.includes(districtSuffix) ? dPre : `${dPre} ${districtSuffix}`.trim();
      const stateFinal = getLocalizedState(sPre || locationData.state, targetLang);
      const formattedTitle = [vPre, mandalFinal, districtFinal, stateFinal].filter(Boolean).join(', ');

      return {
        village: vPre,
        mandal: mandalFinal,
        district: districtFinal,
        state: stateFinal,
        pincode,
        formattedTitle
      };
    }
  }

  // 3. Extract best available base proper nouns (from spokenNames / enNames / current)
  const baseVillage = cleanAdminSuffix(locationData.spokenNames?.village || locationData.enNames?.village || locationData.village || '');
  const baseMandal = cleanAdminSuffix(locationData.spokenNames?.mandal || locationData.enNames?.mandal || locationData.mandal || '');
  const baseDistrict = cleanAdminSuffix(locationData.spokenNames?.district || locationData.enNames?.district || locationData.district || '');
  const baseState = locationData.spokenNames?.state || locationData.enNames?.state || locationData.state || '';

  // Localize State (Step A)
  const state = getLocalizedState(baseState, targetLang);

  // Localize District (Step A + C)
  const district = getLocalizedDistrict(baseDistrict, targetLang);

  // Localize Mandal (Step A + C)
  const mandal = getLocalizedMandal(baseMandal, targetLang);

  // Localize Village (Step C)
  const village = getLocalizedVillage(baseVillage, targetLang);

  const formattedTitle = [village, mandal, district, state].filter(Boolean).join(', ');

  return {
    village,
    mandal,
    district,
    state,
    pincode,
    formattedTitle
  };
}

/**
 * Asynchronous Master Localizer:
 * Refines location names using Step B (Google Input Tools Transliteration API) when online,
 * with seamless fallback to Step A and Step C.
 */
export async function localizeLocationNames(locationData, targetLang = 'en') {
  // First get sync baseline so we never fail
  const baseline = localizeLocationNamesSync(locationData, targetLang);

  if (targetLang === 'en' || !locationData) {
    return baseline;
  }

  // Extract proper nouns to query Google Input Tools API
  const rawVillage = cleanAdminSuffix(locationData.spokenNames?.village || locationData.enNames?.village || locationData.village || '');
  const rawMandal = cleanAdminSuffix(locationData.spokenNames?.mandal || locationData.enNames?.mandal || locationData.mandal || '');
  const rawDistrict = cleanAdminSuffix(locationData.spokenNames?.district || locationData.enNames?.district || locationData.district || '');
  const rawState = locationData.spokenNames?.state || locationData.enNames?.state || locationData.state || '';

  const mandalSuffix = ADMIN_NOUNS.mandal[targetLang] || ADMIN_NOUNS.mandal.hi;
  const districtSuffix = ADMIN_NOUNS.district[targetLang] || ADMIN_NOUNS.district.hi;

  try {
    // Parallel online neural transliterations for village, mandal, and district
    const [villageRes, mandalRes, districtRes] = await Promise.all([
      fetchOnlineTransliteration(rawVillage, targetLang),
      fetchOnlineTransliteration(rawMandal, targetLang),
      // If district is in dictionary (e.g. East Godavari), use dictionary, else online
      DISTRICT_DICTIONARY[rawDistrict.toLowerCase()]?.[targetLang]
        ? DISTRICT_DICTIONARY[rawDistrict.toLowerCase()][targetLang]
        : fetchOnlineTransliteration(rawDistrict, targetLang)
    ]);

    const state = getLocalizedState(rawState, targetLang);
    const village = villageRes || baseline.village;
    const mandal = mandalRes ? `${mandalRes} ${mandalSuffix}` : baseline.mandal;
    const district = districtRes ? `${districtRes} ${districtSuffix}` : baseline.district;
    const formattedTitle = [village, mandal, district, state].filter(Boolean).join(', ');

    return {
      village,
      mandal,
      district,
      state,
      pincode: locationData.pincode || '',
      formattedTitle
    };
  } catch (err) {
    console.warn('[ScriptConverter] Async neural transliteration failed, keeping baseline:', err);
    return baseline;
  }
}
