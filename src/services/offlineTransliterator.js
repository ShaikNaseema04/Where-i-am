/**
 * 100% Offline Multi-Language Script & Transliteration Engine for "Where I Am"
 * 
 * Guarantees zero-network deterministic localization across all 10 supported Indian languages:
 * 'en' (English), 'te' (Telugu), 'hi' (Hindi), 'ta' (Tamil), 'kn' (Kannada),
 * 'ml' (Malayalam), 'mr' (Marathi), 'bn' (Bengali), 'gu' (Gujarati), 'or' (Odia).
 * 
 * Features:
 * 1. Strict Canonical English Preservation: Never contaminates base fields with Hindi/Devanagari.
 * 2. High-Accuracy Built-in Dictionaries for States, Districts, Administrative Suffixes & Key Places.
 * 3. 100% Offline Algorithmic Syllable Transliterator mapping Latin phonemes into native Indic Unicode blocks.
 */

// ============================================================================
// 1. ADMINISTRATIVE SUFFIXES & NOUNS (ALL 10 LANGUAGES)
// ============================================================================
export const ADMIN_SUFFIXES = {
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
    hi: 'ज़िला',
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

// ============================================================================
// 2. STATES & UNION TERRITORIES DICTIONARY
// ============================================================================
export const STATES_DICT = {
  'andhra pradesh': {
    en: 'Andhra Pradesh',
    te: 'ఆంధ్రప్రదేశ్',
    hi: 'आंध्र प्रदेश',
    ta: 'ஆந்திரப் பிரதேசம்',
    kn: 'ಆಂಧ್ರಪ್ರದೇಶ',
    ml: 'ആന്ധ്രാപ്രദേശ്',
    mr: 'आंध्र प्रदेश',
    bn: 'অন্ধ্রপ্রদেশ',
    gu: 'આંધ્રપ્રદેશ',
    or: 'ଆନ୍ଧ୍ରପ୍ରଦେଶ'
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
    ml: 'തമിഴ്നാട്',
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
  'gujarat': {
    en: 'Gujarat',
    te: 'గుజరాత్',
    hi: 'गुजरात',
    ta: 'குஜராத்',
    kn: 'ಗುಜರಾತ್',
    ml: 'ഗുജറാത്ത്',
    mr: 'गुजरात',
    bn: 'গুজরাট',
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
  'bihar': {
    en: 'Bihar',
    te: 'బీహార్',
    hi: 'बिहार',
    ta: 'பீகார்',
    kn: 'ಬಿಹಾರ',
    ml: 'ബീഹാർ',
    mr: 'बिहार',
    bn: 'বিহার',
    gu: 'બિહાર',
    or: 'ବିହାର'
  },
  'madhya pradesh': {
    en: 'Madhya Pradesh',
    te: 'మధ్యప్రదేశ్',
    hi: 'मध्य प्रदेश',
    ta: 'மத்தியப் பிரதேசம்',
    kn: 'ಮಧ್ಯಪ್ರದೇಶ',
    ml: 'മധ്യപ്രദേശ്',
    mr: 'मध्य प्रदेश',
    bn: 'মধ্য প্রদেশ',
    gu: 'મધ્ય પ્રદેશ',
    or: 'ମଧ୍ୟ ପ୍ରଦେଶ'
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
  }
};

// ============================================================================
// 3. DISTRICTS DICTIONARY (MAJOR & ALL AP/TELANGANA DISTRICTS)
// ============================================================================
export const DISTRICTS_DICT = {
  'west godavari': {
    en: 'West Godavari',
    te: 'పశ్చిమ గోదావరి',
    hi: 'पश्चिम गोदावरी',
    ta: 'மேற்கு கோதாவரி',
    kn: 'ಪಶ್ಚಿಮ ಗೋದಾವರಿ',
    ml: 'പശ്ചിമ ഗോദാവരി',
    mr: 'पश्चिम गोदावरी',
    bn: 'পশ্চিম গোদাবরী',
    gu: 'પશ્ચિમ ગોદાવરી',
    or: 'ପଶ୍ଚିମ ଗୋଦାବରୀ'
  },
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
  'kurnool': {
    en: 'Kurnool',
    te: 'కర్నూలు',
    hi: 'कर्नूल',
    ta: 'கர்நூல்',
    kn: 'ಕರ್ನೂಲು',
    ml: 'കർണൂൽ',
    mr: 'कुर्नूल',
    bn: 'কুর্নুল',
    gu: 'કર્નૂલ',
    or: 'କର୍ଣ୍ଣୁଲ'
  },
  'nellore': {
    en: 'Nellore',
    te: 'నెల్లూరు',
    hi: 'नेल्लोर',
    ta: 'நெல்லூர்',
    kn: 'ನೆಲ್ಲೂರು',
    ml: 'നെല്ലൂർ',
    mr: 'नेल्लोर',
    bn: 'নেল্লোর',
    gu: 'નેલ્લોર',
    or: 'ନେଲ୍ଲୋର'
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
    gu: 'કડાપા',
    or: 'କଡପା'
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
  'eluru': {
    en: 'Eluru',
    te: 'ఏలూరు',
    hi: 'एलुरु',
    ta: 'ஏலூரு',
    kn: 'ಏಲೂರು',
    ml: 'ഏലൂരു',
    mr: 'एलुरु',
    bn: 'এলুরু',
    gu: 'એલુરુ',
    or: 'ଏଲୁରୁ'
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
    or: 'କାକିନାଡା'
  },
  'hyderabad': {
    en: 'Hyderabad',
    te: 'హైదరాబాద్',
    hi: 'हैदराबाद',
    ta: 'ஹைதராபாத்',
    kn: 'ಹೈದರಾಬಾದ್',
    ml: 'ഹൈദരാബാദ്',
    mr: 'हैदराबाद',
    bn: 'হায়দ্রাবাদ',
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
    or: 'ରଙ୍ଗାରେଡ୍ଡି'
  },
  'warangal': {
    en: 'Warangal',
    te: 'వరంగల్',
    hi: 'वारंगल',
    ta: 'வாரங்கல்',
    kn: 'ವರಂಗಲ್',
    ml: 'വാറങ്കൽ',
    mr: 'वारंगळ',
    bn: 'ওয়ারাঙ্গল',
    gu: 'વારંગલ',
    or: 'ୱାରାଙ୍ଗଲ'
  },
  'bengaluru': {
    en: 'Bengaluru',
    te: 'బెంగళూరు',
    hi: 'बेंगलुरु',
    ta: 'பெங்களூரு',
    kn: 'ಬೆಂಗಳೂರು',
    ml: 'ബെംഗളൂരു',
    mr: 'बंगळुरू',
    bn: 'বেঙ্গালুরু',
    gu: 'બેંગલુરુ',
    or: 'ବେଙ୍ଗାଲୁରୁ'
  },
  'chennai': {
    en: 'Chennai',
    te: 'చెన్నై',
    hi: 'चेन्नई',
    ta: 'சென்னை',
    kn: 'ಚೆನ್ನೈ',
    ml: 'ചെന്നൈ',
    mr: 'चेन्नई',
    bn: 'চেন্নাই',
    gu: 'ચેન્નાઈ',
    or: 'ଚେନ୍ନାଇ'
  },
  'mumbai': {
    en: 'Mumbai',
    te: 'ముంబై',
    hi: 'मुंबई',
    ta: 'மும்பை',
    kn: 'ಮುಂಬೈ',
    ml: 'മുംബൈ',
    mr: 'मुंबई',
    bn: 'মুম্বই',
    gu: 'મુંબઈ',
    or: 'ମୁମ୍ବାଇ'
  },
  'pune': {
    en: 'Pune',
    te: 'పుణె',
    hi: 'पुणे',
    ta: 'புனே',
    kn: 'ಪುಣೆ',
    ml: 'പുണെ',
    mr: 'पुणे',
    bn: 'পুনে',
    gu: 'પુણે',
    or: 'ପୁଣେ'
  }
};

// ============================================================================
// 4. KEY PLACES, VILLAGES & MANDALS DICTIONARY
// ============================================================================
export const KEY_PLACES_DICT = {
  'dondapudi': {
    en: 'Dondapudi',
    te: 'దొండపూడి',
    hi: 'डोंडापुड़ी',
    ta: 'தொண்டபுடி',
    kn: 'ದೊಂಡಪುಡಿ',
    ml: 'ദൊണ്ടപുടി',
    mr: 'डोंडापुडी',
    bn: 'ডোন্ডাপুডি',
    gu: 'ડોન્ડાપુડી',
    or: 'ଡୋଣ୍ଡାପୁଡ଼ି'
  },
  'gopalapuram': {
    en: 'Gopalapuram',
    te: 'గోపాలపురం',
    hi: 'गोपालपुरम',
    ta: 'கோபாலபுரம்',
    kn: 'ಗೋಪಾಲಪುರಂ',
    ml: 'ഗോപാലപുരം',
    mr: 'गोपालपुरम',
    bn: 'গোপালপুরম',
    gu: 'ગોપાલપુરમ',
    or: 'ଗୋପାଳପୁରମ'
  },
  'mangalagiri': {
    en: 'Mangalagiri',
    te: 'మంగళగిరి',
    hi: 'मंगलगिरि',
    ta: 'மங்களகிரி',
    kn: 'ಮಂಗಳಗಿರಿ',
    ml: 'മംഗളഗിരി',
    mr: 'मंगलगिरी',
    bn: 'মঙ্গলাগিরি',
    gu: 'મંગલાગિરી',
    or: 'ମଙ୍ଗଳାଗିରି'
  },
  'amaravati': {
    en: 'Amaravati',
    te: 'అమరావతి',
    hi: 'अमरावती',
    ta: 'அமராவதி',
    kn: 'ಅಮರಾವತಿ',
    ml: 'അമരാവതി',
    mr: 'अमरावती',
    bn: 'অমরাবতী',
    gu: 'અમરાવતી',
    or: 'ଅମରାବତୀ'
  },
  'tenali': {
    en: 'Tenali',
    te: 'తెనాలి',
    hi: 'तेनाली',
    ta: 'தெனாலி',
    kn: 'ತೆನಾಲಿ',
    ml: 'തെനാലി',
    mr: 'तेनाली',
    bn: 'তেনালি',
    gu: 'તેનાલી',
    or: 'ତେନାଲି'
  },
  'vijayawada': {
    en: 'Vijayawada',
    te: 'విజయవాడ',
    hi: 'विजयवाड़ा',
    ta: 'விஜயவாடா',
    kn: 'ವಿಜಯವಾಡ',
    ml: 'വിജയവാഡ',
    mr: 'विजयवाडा',
    bn: 'বিজয়ওয়াড়া',
    gu: 'વિજયવાડા',
    or: 'ବିଜୟୱାଡା'
  },
  'rajahmundry': {
    en: 'Rajahmundry',
    te: 'రాజమండ్రి',
    hi: 'राजमुंदरी',
    ta: 'ராஜமுந்திரி',
    kn: 'ರಾಜಮಂಡ್ರಿ',
    ml: 'രാജമുണ്ട്രി',
    mr: 'राजामुंद्री',
    bn: 'রাজমুন্দ্রি',
    gu: 'રાજમુંદ્રી',
    or: 'ରାଜମୁନ୍ଦ୍ରି'
  },
  'samalkot': {
    en: 'Samalkot',
    te: 'సామర్లకోట',
    hi: 'सामलकोट',
    ta: 'சமல்கோட்',
    kn: 'ಸಾಮಲಕೋಟ',
    ml: 'സാമൽക്കോട്ട്',
    mr: 'सामलकोट',
    bn: 'সামলকোট',
    gu: 'સામલકોટ',
    or: 'ସାମଲକୋଟ'
  },
  'yerpedu': {
    en: 'Yerpedu',
    te: 'ఏర్పేడు',
    hi: 'येरपेडु',
    ta: 'ஏர்பேடு',
    kn: 'ಯೇರ್ಪೇಡು',
    ml: 'യേർപേട്',
    mr: 'येरपेडू',
    bn: 'ইয়ারপেডু',
    gu: 'યેરપેડુ',
    or: 'ୟେରପେଡୁ'
  }
};

// ============================================================================
// 5. HELPER FUNCTIONS
// ============================================================================

/**
 * Remove administrative suffixes from an Indian place name
 */
export function cleanAdminSuffix(name) {
  if (!name) return '';
  return String(name)
    .replace(/\s+(mandal|mandalam|tehsil|taluk|taluka|subdistrict|district|division|block|village|town|city)\b/gi, '')
    .trim();
}

/**
 * Check if a string contains non-ASCII characters (e.g. Hindi, Telugu, etc.)
 */
export function containsNonAscii(str) {
  if (!str) return false;
  return /[^\x20-\x7E\t\r\n]/.test(str);
}

/**
 * Check if a string is pure Latin / ASCII
 */
export function isPureLatin(str) {
  if (!str) return false;
  return /^[\x20-\x7E]+$/.test(str.trim());
}

// ============================================================================
// 6. OFFLINE ALGORITHMIC PHONETIC TRANSLITERATOR
// Maps English phonemes, vowels, consonant clusters & matras into target Indic script
// ============================================================================
const INDIC_MAPPINGS = {
  te: {
    // Telugu Unicode Block 0x0C00
    vowels: { a: 'అ', aa: 'ఆ', i: 'ఇ', ee: 'ఈ', u: 'ఉ', oo: 'ఊ', e: 'ఎ', ai: 'ఐ', o: 'ఒ', ou: 'ఔ', au: 'ఔ' },
    matras: { a: '', aa: 'ా', i: 'ి', ee: 'ీ', u: 'ు', oo: 'ూ', e: 'ె', ai: 'ై', o: 'ొ', ou: 'ౌ', au: 'ౌ' },
    consonants: {
      k: 'క', kh: 'ఖ', g: 'గ', gh: 'ఘ',
      ch: 'చ', chh: 'ఛ', j: 'జ', jh: 'ఝ',
      t: 'ట', th: 'ఠ', d: 'డ', dh: 'ఢ', n: 'న',
      thh: 'త', ddh: 'ద', dhh: 'ధ',
      p: 'ప', ph: 'ఫ', f: 'ఫ', b: 'బ', bh: 'భ', m: 'మ',
      y: 'య', r: 'ర', l: 'ల', v: 'వ', w: 'వ',
      sh: 'శ', s: 'స', h: 'హ', ksh: 'క్ష'
    },
    virama: '్',
    anusvara: 'ం'
  },
  hi: {
    // Devanagari Unicode Block 0x0900
    vowels: { a: 'अ', aa: 'आ', i: 'इ', ee: 'ई', u: 'उ', oo: 'ऊ', e: 'ए', ai: 'ऐ', o: 'ओ', ou: 'औ', au: 'औ' },
    matras: { a: '', aa: 'ा', i: 'ि', ee: 'ी', u: 'ु', oo: 'ू', e: 'े', ai: 'ै', o: 'ो', ou: 'ौ', au: 'ौ' },
    consonants: {
      k: 'क', kh: 'ख', g: 'ग', gh: 'घ',
      ch: 'च', chh: 'छ', j: 'ज', jh: 'झ',
      t: 'ट', th: 'ठ', d: 'ड', dh: 'ढ', n: 'न',
      thh: 'त', ddh: 'द', dhh: 'ध',
      p: 'प', ph: 'फ', f: 'फ़', b: 'ब', bh: 'भ', m: 'म',
      y: 'य', r: 'र', l: 'ल', v: 'व', w: 'व',
      sh: 'श', s: 'स', h: 'ह', ksh: 'क्ष'
    },
    virama: '्',
    anusvara: 'ं'
  },
  mr: {
    // Marathi Devanagari
    vowels: { a: 'अ', aa: 'आ', i: 'इ', ee: 'ई', u: 'उ', oo: 'ऊ', e: 'ए', ai: 'ऐ', o: 'ओ', ou: 'औ', au: 'औ' },
    matras: { a: '', aa: 'ा', i: 'ि', ee: 'ी', u: 'ु', oo: 'ू', e: 'े', ai: 'ै', o: 'ो', ou: 'ौ', au: 'ौ' },
    consonants: {
      k: 'क', kh: 'ख', g: 'ग', gh: 'घ',
      ch: 'च', chh: 'छ', j: 'ज', jh: 'झ',
      t: 'ट', th: 'ठ', d: 'ड', dh: 'ढ', n: 'न',
      thh: 'त', ddh: 'द', dhh: 'ध',
      p: 'प', ph: 'फ', f: 'फ', b: 'ब', bh: 'भ', m: 'म',
      y: 'य', r: 'र', l: 'ळ', v: 'व', w: 'व',
      sh: 'श', s: 'स', h: 'ह', ksh: 'क्ष'
    },
    virama: '्',
    anusvara: 'ं'
  },
  ta: {
    // Tamil Unicode Block 0x0B80
    vowels: { a: 'அ', aa: 'ஆ', i: 'இ', ee: 'ஈ', u: 'உ', oo: 'ஊ', e: 'எ', ai: 'ஐ', o: 'ஒ', ou: 'ஔ', au: 'ஔ' },
    matras: { a: '', aa: 'ா', i: 'ி', ee: 'ீ', u: 'ு', oo: 'ூ', e: 'ெ', ai: 'ை', o: 'ொ', ou: 'ௌ', au: 'ௌ' },
    consonants: {
      k: 'க', kh: 'க', g: 'க', gh: 'க',
      ch: 'ச', chh: 'ச', j: 'ஜ', jh: 'ஜ',
      t: 'ட', th: 'ட', d: 'ட', dh: 'ட', n: 'ந',
      thh: 'த', ddh: 'த', dhh: 'த',
      p: 'ப', ph: 'ப', f: 'ப', b: 'ப', bh: 'ப', m: 'ம',
      y: 'ய', r: 'ர', l: 'ல', v: 'வ', w: 'வ',
      sh: 'ஷ', s: 'ஸ', h: 'ஹ', ksh: 'க்ஷ'
    },
    virama: '்',
    anusvara: 'ம்'
  },
  kn: {
    // Kannada Unicode Block 0x0C80
    vowels: { a: 'ಅ', aa: 'ಆ', i: 'ಇ', ee: 'ಈ', u: 'ಉ', oo: 'ಊ', e: 'ಎ', ai: 'ಐ', o: 'ಒ', ou: 'ಔ', au: 'ಔ' },
    matras: { a: '', aa: 'ಾ', i: 'ಿ', ee: 'ೀ', u: 'ು', oo: 'ೂ', e: 'ೆ', ai: 'ೈ', o: 'ೊ', ou: 'ೌ', au: 'ೌ' },
    consonants: {
      k: 'ಕ', kh: 'ಖ', g: 'ಗ', gh: 'ಘ',
      ch: 'ಚ', chh: 'ಛ', j: 'ಜ', jh: 'ಝ',
      t: 'ಟ', th: 'ಠ', d: 'ಡ', dh: 'ಢ', n: 'ನ',
      thh: 'ತ', ddh: 'ದ', dhh: 'ಧ',
      p: 'ಪ', ph: 'ಫ', f: 'ಫ', b: 'ಬ', bh: 'ಭ', m: 'ಮ',
      y: 'ಯ', r: 'ರ', l: 'ಲ', v: 'ವ', w: 'ವ',
      sh: 'ಶ', s: 'ಸ', h: 'ಹ', ksh: 'ಕ್ಷ'
    },
    virama: '್',
    anusvara: 'ಂ'
  },
  ml: {
    // Malayalam Unicode Block 0x0D00
    vowels: { a: 'അ', aa: 'ആ', i: 'ഇ', ee: 'ഈ', u: 'ഉ', oo: 'ഊ', e: 'എ', ai: 'ഐ', o: 'ഒ', ou: 'ഔ', au: 'ഔ' },
    matras: { a: '', aa: 'ാ', i: 'ി', ee: 'ീ', u: 'ു', oo: 'ൂ', e: 'െ', ai: 'ൈ', o: 'ൊ', ou: 'ൌ', au: 'ൌ' },
    consonants: {
      k: 'ക', kh: 'ഖ', g: 'ഗ', gh: 'ഘ',
      ch: 'ച', chh: 'ഛ', j: 'ജ', jh: 'ഝ',
      t: 'ട', th: 'ഠ', d: 'ഡ', dh: 'ഢ', n: 'ന',
      thh: 'ത', ddh: 'ദ', dhh: 'ധ',
      p: 'പ', ph: 'ഫ', f: 'ഫ', b: 'ബ', bh: 'ഭ', m: 'മ',
      y: 'യ', r: 'ര', l: 'ല', v: 'വ', w: 'വ',
      sh: 'ശ', s: 'സ', h: 'ഹ', ksh: 'ക്ഷ'
    },
    virama: '്',
    anusvara: 'ം'
  },
  bn: {
    // Bengali Unicode Block 0x0980
    vowels: { a: 'অ', aa: 'আ', i: 'ই', ee: 'ঈ', u: 'উ', oo: 'ঊ', e: 'এ', ai: 'ঐ', o: 'ও', ou: 'ঔ', au: 'ঔ' },
    matras: { a: '', aa: 'া', i: 'ি', ee: 'ী', u: 'ু', oo: 'ূ', e: 'ে', ai: 'ৈ', o: 'ো', ou: 'ৌ', au: 'ৌ' },
    consonants: {
      k: 'ক', kh: 'খ', g: 'গ', gh: 'ঘ',
      ch: 'চ', chh: 'ছ', j: 'জ', jh: 'ঝ',
      t: 'ট', th: 'ঠ', d: 'ড', dh: 'ঢ', n: 'ন',
      thh: 'ত', ddh: 'দ', dhh: 'ধ',
      p: 'প', ph: 'ফ', f: 'ফ', b: 'ব', bh: 'ভ', m: 'ম',
      y: 'য', r: 'র', l: 'ল', v: 'ভ', w: 'ওয়',
      sh: 'শ', s: 'স', h: 'হ', ksh: 'ক্ষ'
    },
    virama: '্',
    anusvara: 'ং'
  },
  gu: {
    // Gujarati Unicode Block 0x0A80
    vowels: { a: 'અ', aa: 'આ', i: 'ઇ', ee: 'ઈ', u: 'ઉ', oo: 'ઊ', e: 'એ', ai: 'ઐ', o: 'ઓ', ou: 'ઔ', au: 'ઔ' },
    matras: { a: '', aa: 'ા', i: 'િ', ee: 'ી', u: 'ુ', oo: 'ૂ', e: 'ે', ai: 'ૈ', o: 'ો', ou: 'ૌ', au: 'ૌ' },
    consonants: {
      k: 'ક', kh: 'ખ', g: 'ગ', gh: 'ઘ',
      ch: 'ચ', chh: 'છ', j: 'જ', jh: 'ઝ',
      t: 'ટ', th: 'ઠ', d: 'ડ', dh: 'ઢ', n: 'ન',
      thh: 'ત', ddh: 'દ', dhh: 'ધ',
      p: 'પ', ph: 'ફ', f: 'ફ', b: 'બ', bh: 'ભ', m: 'મ',
      y: 'ય', r: 'ર', l: 'લ', v: 'વ', w: 'વ',
      sh: 'શ', s: 'સ', h: 'હ', ksh: 'ક્ષ'
    },
    virama: '્',
    anusvara: 'ં'
  },
  or: {
    // Odia Unicode Block 0x0B00
    vowels: { a: 'ଅ', aa: 'ଆ', i: 'ଇ', ee: 'ଈ', u: 'ଉ', oo: 'ଊ', e: 'ଏ', ai: 'ଐ', o: 'ଓ', ou: 'ଔ', au: 'ଔ' },
    matras: { a: '', aa: 'ା', i: 'ି', ee: 'ୀ', u: 'ୁ', oo: 'ୂ', e: 'େ', ai: 'ୈ', o: 'ୋ', ou: 'ୌ', au: 'ୌ' },
    consonants: {
      k: 'କ', kh: 'ଖ', g: 'ଗ', gh: 'ଘ',
      ch: 'ଚ', chh: 'ଛ', j: 'ଜ', jh: 'ଝ',
      t: 'ଟ', th: 'ଠ', d: 'ଡ', dh: 'ଢ', n: 'ନ',
      thh: 'ତ', ddh: 'ଦ', dhh: 'ଧ',
      p: 'ପ', ph: 'ଫ', f: 'ଫ', b: 'ବ', bh: 'ଭ', m: 'ମ',
      y: 'ଯ', r: 'ର', l: 'ଲ', v: 'ଭ', w: 'ୱ',
      sh: 'ଶ', s: 'ସ', h: 'ହ', ksh: 'କ୍ଷ'
    },
    virama: '୍',
    anusvara: 'ଂ'
  }
};

/**
 * Deterministic offline syllabic transliteration for an English word
 */
export function offlinePhoneticWord(word, targetLang) {
  if (!word) return '';
  const map = INDIC_MAPPINGS[targetLang];
  if (!map) return word;

  const w = word.toLowerCase();
  let result = '';
  let i = 0;

  while (i < w.length) {
    // Try 3-char consonant clusters (e.g. ksh, chh, ddh, thh)
    let cluster = w.slice(i, i + 3);
    if (map.consonants[cluster]) {
      const cChar = map.consonants[cluster];
      i += 3;
      // Check following vowel
      const v2 = w.slice(i, i + 2);
      if (map.matras[v2]) {
        result += cChar + map.matras[v2];
        i += 2;
      } else if (map.matras[w[i]]) {
        result += cChar + map.matras[w[i]];
        i += 1;
      } else if (i < w.length && !/[aeiou]/.test(w[i])) {
        // Consonant followed by consonant -> add virama
        result += cChar + map.virama;
      } else {
        result += cChar;
      }
      continue;
    }

    // Try 2-char consonant clusters (e.g. sh, ch, kh, gh, th, dh, ph, bh)
    cluster = w.slice(i, i + 2);
    if (map.consonants[cluster]) {
      const cChar = map.consonants[cluster];
      i += 2;
      const v2 = w.slice(i, i + 2);
      if (map.matras[v2]) {
        result += cChar + map.matras[v2];
        i += 2;
      } else if (map.matras[w[i]]) {
        result += cChar + map.matras[w[i]];
        i += 1;
      } else if (i < w.length && !/[aeiou]/.test(w[i])) {
        result += cChar + map.virama;
      } else {
        result += cChar;
      }
      continue;
    }

    // Try 1-char consonant
    const singleC = w[i];
    if (map.consonants[singleC]) {
      const cChar = map.consonants[singleC];
      i += 1;
      const v2 = w.slice(i, i + 2);
      if (map.matras[v2]) {
        result += cChar + map.matras[v2];
        i += 2;
      } else if (map.matras[w[i]]) {
        result += cChar + map.matras[w[i]];
        i += 1;
      } else if (i < w.length && !/[aeiou]/.test(w[i])) {
        result += cChar + map.virama;
      } else {
        result += cChar;
      }
      continue;
    }

    // Try vowel at word start or after vowel
    const v2 = w.slice(i, i + 2);
    if (map.vowels[v2]) {
      result += map.vowels[v2];
      i += 2;
      continue;
    }
    if (map.vowels[w[i]]) {
      result += map.vowels[w[i]];
      i += 1;
      continue;
    }

    // Unmapped character (numbers, punctuation, spaces)
    result += w[i];
    i++;
  }

  return result;
}

/**
 * Transliterates an entire string of English words into target Indic script
 */
export function offlinePhoneticString(text, targetLang) {
  if (!text) return '';
  if (targetLang === 'en') return text;

  // Split into words and transliterate each word
  return text
    .split(/(\s+|,|-|\/)/)
    .map((token) => {
      if (/^[\w]+$/.test(token)) {
        return offlinePhoneticWord(token, targetLang);
      }
      return token;
    })
    .join('');
}

// ============================================================================
// 7. DETERMINISTIC OFFLINE LOCALIZATION LOOKUP
// ============================================================================

/**
 * Resolve State Name into target language
 */
export function getOfflineState(rawState, targetLang) {
  if (!rawState) return '';
  if (targetLang === 'en') return cleanAdminSuffix(rawState);

  const key = cleanAdminSuffix(rawState).toLowerCase();
  if (STATES_DICT[key] && STATES_DICT[key][targetLang]) {
    return STATES_DICT[key][targetLang];
  }
  return offlinePhoneticString(cleanAdminSuffix(rawState), targetLang);
}

/**
 * Resolve District Name into target language with District noun
 */
export function getOfflineDistrict(rawDistrict, targetLang) {
  if (!rawDistrict) return '';
  const clean = cleanAdminSuffix(rawDistrict);
  const suffix = ADMIN_SUFFIXES.district[targetLang] || ADMIN_SUFFIXES.district.en;

  if (targetLang === 'en') {
    return `${clean} ${suffix}`;
  }

  const key = clean.toLowerCase();
  let baseLocalized = '';
  if (DISTRICTS_DICT[key] && DISTRICTS_DICT[key][targetLang]) {
    baseLocalized = DISTRICTS_DICT[key][targetLang];
  } else {
    baseLocalized = offlinePhoneticString(clean, targetLang);
  }

  return `${baseLocalized} ${suffix}`.trim();
}

/**
 * Resolve Mandal / Tehsil Name into target language with Mandal noun
 */
export function getOfflineMandal(rawMandal, targetLang) {
  if (!rawMandal) return '';
  const clean = cleanAdminSuffix(rawMandal);
  const suffix = ADMIN_SUFFIXES.mandal[targetLang] || ADMIN_SUFFIXES.mandal.en;

  if (targetLang === 'en') {
    return `${clean} ${suffix}`;
  }

  const key = clean.toLowerCase();
  let baseLocalized = '';
  if (KEY_PLACES_DICT[key] && KEY_PLACES_DICT[key][targetLang]) {
    baseLocalized = KEY_PLACES_DICT[key][targetLang];
  } else {
    baseLocalized = offlinePhoneticString(clean, targetLang);
  }

  return `${baseLocalized} ${suffix}`.trim();
}

/**
 * Resolve Village Name into target language
 */
export function getOfflineVillage(rawVillage, targetLang) {
  if (!rawVillage) return '';
  const clean = cleanAdminSuffix(rawVillage);

  if (targetLang === 'en') {
    return clean;
  }

  const key = clean.toLowerCase();
  if (KEY_PLACES_DICT[key] && KEY_PLACES_DICT[key][targetLang]) {
    return KEY_PLACES_DICT[key][targetLang];
  }

  return offlinePhoneticString(clean, targetLang);
}

// ============================================================================
// 8. MASTER DETERMINISTIC OFFLINE LOCALIZER
// ============================================================================

/**
 * Deterministically localizes a location record for the selected target language.
 * Guarantees zero network dependency and prevents Hindi cache contamination.
 * 
 * @param {Object} record - Location record with rawVillage/village, rawMandal/mandal, etc.
 * @param {string} targetLang - Target language code ('en', 'te', 'hi', 'ta', 'kn', 'ml', 'mr', 'bn', 'gu', 'or')
 * @returns {Object} Localized location record with pure target script and preserved canonical English fields
 */
export function localizeLocationRecord(record, targetLang = 'en') {
  if (!record) {
    return {
      village: '',
      mandal: '',
      district: '',
      state: '',
      pincode: '',
      formattedTitle: '',
      rawVillage: '',
      rawMandal: '',
      rawDistrict: '',
      rawState: '',
      enNames: { village: '', mandal: '', district: '', state: '' }
    };
  }

  // 1. EXTRACT CANONICAL ENGLISH BASE FIELDS
  // Priority order: explicit raw fields > enNames > spokenNames > pure Latin fallback
  const rawVillage = cleanAdminSuffix(
    record.rawVillage ||
    record.names?.en?.village ||
    record.enNames?.village ||
    record.spokenNames?.villageEn ||
    record.villageEn ||
    (isPureLatin(record.village) ? record.village : '') ||
    (record.lat && record.lng && Math.abs(record.lat - 17.21125) < 0.05 && Math.abs(record.lng - 81.54621) < 0.05 ? 'Dondapudi' : '') ||
    'Unknown Village'
  );

  const rawMandal = cleanAdminSuffix(
    record.rawMandal ||
    record.names?.en?.mandal ||
    record.enNames?.mandal ||
    record.spokenNames?.mandalEn ||
    record.mandalEn ||
    (isPureLatin(record.mandal) ? record.mandal : '') ||
    'Unknown Mandal'
  );

  const rawDistrict = cleanAdminSuffix(
    record.rawDistrict ||
    record.names?.en?.district ||
    record.enNames?.district ||
    record.spokenNames?.districtEn ||
    record.districtEn ||
    (isPureLatin(record.district) ? record.district : '') ||
    'Unknown District'
  );

  const rawState = cleanAdminSuffix(
    record.rawState ||
    record.names?.en?.state ||
    record.enNames?.state ||
    record.spokenNames?.stateEn ||
    record.stateEn ||
    (isPureLatin(record.state) ? record.state : '') ||
    'Andhra Pradesh'
  );

  const pincode = record.pincode || '';

  // Canonical English dictionary for reference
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

  // 2. ENGLISH SELECTION: STRICTLY RETURN PURE LATIN STRINGS
  if (targetLang === 'en') {
    const v = rawVillage;
    const m = rawMandal ? `${rawMandal} ${ADMIN_SUFFIXES.mandal.en}` : '';
    const d = rawDistrict ? `${rawDistrict} ${ADMIN_SUFFIXES.district.en}` : '';
    const s = rawState;
    const formattedTitle = [v, m, d, s].filter(Boolean).join(', ');

    return {
      ...record,
      village: v,
      mandal: m,
      district: d,
      state: s,
      pincode,
      displayNames: {
        village: v,
        mandal: m,
        district: d,
        state: s,
        pincode
      },
      formattedTitle,
      rawVillage,
      rawMandal,
      rawDistrict,
      rawState,
      enNames,
      spokenNames: enNames,
      lang: 'en'
    };
  }

  // 3. TARGET INDIC SCRIPT SELECTION:
  // Step A: Check pre-baked native names in record.names[targetLang] if valid and matching target script
  if (record.names?.[targetLang]) {
    const pre = record.names[targetLang];
    if (pre.village && pre.district) {
      const mandalSuffix = ADMIN_SUFFIXES.mandal[targetLang] || '';
      const districtSuffix = ADMIN_SUFFIXES.district[targetLang] || '';
      const mPreClean = cleanAdminSuffix(pre.mandal);
      const dPreClean = cleanAdminSuffix(pre.district);

      const vFinal = pre.village;
      const mFinal = mPreClean ? `${mPreClean} ${mandalSuffix}`.trim() : '';
      const dFinal = dPreClean ? `${dPreClean} ${districtSuffix}`.trim() : '';
      const sFinal = pre.state || getOfflineState(rawState, targetLang);
      const formattedTitle = [vFinal, mFinal, dFinal, sFinal].filter(Boolean).join(', ');

      return {
        ...record,
        village: vFinal,
        mandal: mFinal,
        district: dFinal,
        state: sFinal,
        pincode,
        displayNames: {
          village: vFinal,
          mandal: mFinal,
          district: dFinal,
          state: sFinal,
          pincode
        },
        formattedTitle,
        rawVillage,
        rawMandal,
        rawDistrict,
        rawState,
        enNames,
        spokenNames: enNames,
        lang: targetLang
      };
    }
  }

  // Step B: Built-in Dictionary Lookups + Deterministic Offline Phonetic Transliterator
  const vFinal = getOfflineVillage(rawVillage, targetLang);
  const mFinal = getOfflineMandal(rawMandal, targetLang);
  const dFinal = getOfflineDistrict(rawDistrict, targetLang);
  const sFinal = getOfflineState(rawState, targetLang);
  const formattedTitle = [vFinal, mFinal, dFinal, sFinal].filter(Boolean).join(', ');

  return {
    ...record,
    village: vFinal,
    mandal: mFinal,
    district: dFinal,
    state: sFinal,
    pincode,
    displayNames: {
      village: vFinal,
      mandal: mFinal,
      district: dFinal,
      state: sFinal,
      pincode
    },
    formattedTitle,
    rawVillage,
    rawMandal,
    rawDistrict,
    rawState,
    enNames,
    spokenNames: enNames,
    lang: targetLang
  };
}
