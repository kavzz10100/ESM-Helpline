import type { SupportedLang } from "./types";

export type TranslationDict = {
  siteName: string;
  tagline: string;
  nav: {
    home: string;
    about: string;
    services: string;
    allServices: string;
    serviceGuides: string;
    welfare: string;
    blog: string;
    contact: string;
    more: string;
    tools: string;
    updatesJobsMore: string;
    loginSignup: string;
    requestAssistance: string;
    profile: string;
    myRequests: string;
    logout: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subTagline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    supporting: string;
    forces: {
      army: string;
      navy: string;
      airForce: string;
      capf: string;
    };
    trustHighlights: [string, string, string];
  };
  home: {
    coreServicesEyebrow: string;
    coreServicesTitle: string;
    coreServicesDesc: string;
    viewDetails: string;
    exploreAllServices: string;
    docChecklist: string;
    howItWorksEyebrow: string;
    howItWorksTitle: string;
    howItWorksDesc: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
    trustEyebrow: string;
    trustTitle: string;
    trustDesc: string;
    trackExisting: string;
    founderEyebrow: string;
    founderHeading: string;
    ctaTitle: string;
    ctaText: string;
  };
  footer: {
    importantServices: string;
    quickLinks: string;
    contactSupport: string;
    localDesk: string;
    email: string;
    phone: string;
    whatsappDirect: string;
    supportHours: string;
    privacy: string;
    terms: string;
    faqs: string;
  };
};

export const DICTIONARIES: Record<SupportedLang, TranslationDict> = {
  en: {
    siteName: "ESM Network",
    tagline: "We Support Our Veterans.",
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      allServices: "All Services",
      serviceGuides: "Service Guides",
      welfare: "State Welfare",
      blog: "Articles",
      contact: "Contact",
      more: "More",
      tools: "Tools",
      updatesJobsMore: "Updates, Jobs & More",
      loginSignup: "Login",
      requestAssistance: "Request Assistance",
      profile: "Profile",
      myRequests: "My Requests",
      logout: "Logout",
      language: "Language",
    },
    hero: {
      eyebrow: "Indian Veteran Welfare Portal",
      title: "Ex-Servicemen Pension & Welfare Guidance, Backed by a Veteran",
      subTagline: "Your Service Deserves a Lifetime of Support.",
      description:
        "SPARSH pension help, Digital Life Certificates, Veer Nari family pension, ECHS cards, and State Sainik Board directories.",
      primaryCta: "Request Assistance",
      secondaryCta: "Explore Services",
      supporting: "Supporting:",
      forces: {
        army: "Indian Army",
        navy: "Indian Navy",
        airForce: "Indian Air Force",
        capf: "CAPF / CRPF",
      },
      trustHighlights: [
        "Independent Veteran Guidance",
        "Zero Bank / OTP Details Requested",
        "36 States & UTs Directory",
      ],
    },
    home: {
      coreServicesEyebrow: "Core Assistance Services",
      coreServicesTitle: "Structured Guidance for Every Post-Service Milestone",
      coreServicesDesc:
        "Essential documentation pathways for defence pensioners, Veer Naris, and families — organised clearly with prerequisites, steps, and official government links.",
      viewDetails: "View Details",
      exploreAllServices: "Explore All Services",
      docChecklist: "Document Checklist",
      howItWorksEyebrow: "How It Works",
      howItWorksTitle: "Choose Service → Submit Details → Get Guidance → Track Request",
      howItWorksDesc:
        "Whether you prepare paperwork independently using our guides or request guided follow-up, every stage stays documented and predictable.",
      step1Title: "Choose Service",
      step1Desc:
        "Select Pension & SPARSH, Digital Life Certificate, Family Pension, Records Correction, ECHS Assistance, or Veteran Support.",
      step2Title: "Submit Details",
      step2Desc:
        "Share your basic enquiry details, preferred contact channel, and non-sensitive issue notes using our guided request form.",
      step3Title: "Get Guidance",
      step3Desc:
        "Receive plain-language document checklists, Record Office steps, and verified links to official SPARSH, ECHS, or KSB portals.",
      step4Title: "Track Request",
      step4Desc:
        "Follow live status updates anytime using your Request ID and registered mobile number on our Track Request page.",
      trustEyebrow: "Trust & Responsibility",
      trustTitle: "Built for Accuracy, Dignity, and Veteran Safety",
      trustDesc:
        "Every checklist, portal link, and request form on ESM Network follows strict security and verification discipline so veterans and Veer Naris never lose time or compromise sensitive information.",
      trackExisting: "Track Existing Request",
      founderEyebrow: "Honoring Service • Continuing Mission",
      founderHeading: "About Our Founder",
      ctaTitle: "Need Clarity on Your Pension, Records, or Welfare Eligibility?",
      ctaText:
        "Submit a guided assistance request or use our self-service checklists and directory to prepare verified paperwork before visiting official offices.",
    },
    footer: {
      importantServices: "Important Services",
      quickLinks: "Quick Links",
      contactSupport: "Contact & Support",
      localDesk: "Local Guidance Desk",
      email: "Email",
      phone: "Phone / Call Desk",
      whatsappDirect: "WhatsApp Direct",
      supportHours: "Support Hours",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      faqs: "FAQs",
    },
  },
  ta: {
    siteName: "ஈஎஸ்எம் நெட்வொர்க்",
    tagline: "முன்னாள் படைவீரர்களுக்கு துணை நிற்கிறோம்.",
    nav: {
      home: "முகப்பு",
      about: "எங்களைப் பற்றி",
      services: "சேவைகள்",
      allServices: "அனைத்து சேவைகள்",
      serviceGuides: "சேவை வழிகாட்டிகள்",
      welfare: "மாநில நலன்",
      blog: "கட்டுரைகள்",
      contact: "தொடர்பு",
      more: "மேலும்",
      tools: "கருவிகள்",
      updatesJobsMore: "செய்திகள், வேலைகள் & மேலும்",
      loginSignup: "உள்நுழைவு",
      requestAssistance: "உதவி கோரவும்",
      profile: "சுயவிவரம்",
      myRequests: "எனது கோரிக்கைகள்",
      logout: "வெளியேறு",
      language: "மொழி",
    },
    hero: {
      eyebrow: "இந்திய முன்னாள் படைவீரர் நலத் தளம்",
      title: "முன்னாள் வீரரின் ஆதரவுடன் முன்னாள் படைவீரர் ஓய்வூதியம் & நல வழிகாட்டுதல்",
      subTagline: "உங்கள் தேச சேவைக்கு வாழ்நாள் முழுவதும் துணை.",
      description:
        "ஸ்பர்ஷ் ஓய்வூதிய உதவி, டிஜிட்டல் உயிர் சான்றிதழ்கள், வீர நாரி குடும்ப ஓய்வூதியம், இசிஎச்எஸ் அட்டைகள் மற்றும் மாநில சைனிக் வாரிய விவரங்கள்.",
      primaryCta: "உதவி கோரவும்",
      secondaryCta: "சேவைகளைப் பார்க்க",
      supporting: "ஆதரவு பிரிவுகள்:",
      forces: {
        army: "இந்திய ராணுவம்",
        navy: "இந்திய கடற்படை",
        airForce: "இந்திய விமானப்படை",
        capf: "சிஏபிஎஃப் / சிஆர்பிஎஃப்",
      },
      trustHighlights: [
        "சுயாதீன வீரர் வழிகாட்டுதல்",
        "வங்கி / ஓடிபி விவரங்கள் கேட்கப்படாது",
        "36 மாநில & யூனியன் பிரதேச வழிகாட்டி",
      ],
    },
    home: {
      coreServicesEyebrow: "முக்கிய உதவிச் சேவைகள்",
      coreServicesTitle: "பணி ஓய்வுக்குப் பிந்தைய ஒவ்வொரு கட்டத்திற்கும் கட்டமைக்கப்பட்ட வழிகாட்டுதல்",
      coreServicesDesc:
        "பாதுகாப்பு ஓய்வூதியதாரர்கள், வீர நாரிகள் மற்றும் குடும்பங்களுக்கான அத்தியாவசிய ஆவண வழிகாட்டுதல்கள் — முன்நிபந்தனைகள், படிநிலைகள் மற்றும் அதிகாரப்பூர்வ அரசு இணைப்புகளுடன் தெளிவாக அமைக்கப்பட்டுள்ளது.",
      viewDetails: "விவரங்களைப் பார்க்க",
      exploreAllServices: "அனைத்து சேவைகளையும் காண்க",
      docChecklist: "ஆவணப் பட்டியல்",
      howItWorksEyebrow: "செயல்முறை",
      howItWorksTitle: "சேவை தேர்வு → விவரம் சமர்ப்பிப்பு → வழிகாட்டுதல் → கோரிக்கை கண்காணிப்பு",
      howItWorksDesc:
        "எங்கள் வழிகாட்டிகள் மூலம் நீங்களே ஆவணங்களைத் தயார் செய்தாலும் அல்லது வழிகாட்டப்பட்ட உதவியை நாடினாலும், ஒவ்வொரு நிலையும் ஆவணப்படுத்தப்பட்டுத் தெளிவாக இருக்கும்.",
      step1Title: "சேவையைத் தேர்ந்தெடுக்கவும்",
      step1Desc:
        "ஓய்வூதியம் & ஸ்பர்ஷ், டிஜிட்டல் உயிர் சான்றிதழ், குடும்ப ஓய்வூதியம், ஆவணத் திருத்தம், இசிஎச்எஸ் உதவி அல்லது வீரர் ஆதரவைத் தேர்வு செய்யவும்.",
      step2Title: "விவரங்களைச் சமர்ப்பிக்கவும்",
      step2Desc:
        "எங்கள் வழிகாட்டப்பட்ட கோரிக்கைப் படிவத்தில் உங்கள் அடிப்படை விசாரணை விவரங்கள், விருப்பத் தொடர்பு முறை மற்றும் தனிப்பட்ட ரகசியமற்ற பிரச்சினைக் குறிப்புகளைப் பகிரவும்.",
      step3Title: "வழிகாட்டுதல் பெறுங்கள்",
      step3Desc:
        "எளிய மொழி ஆவணப் பட்டியல்கள், பதிவு அலுவலகப் படிநிலைகள் மற்றும் அதிகாரப்பூர்வ ஸ்பர்ஷ், இசிஎச்எஸ் அல்லது கேஎஸ்பி இணைய இணைப்புகளைப் பெறுங்கள்.",
      step4Title: "கோரிக்கையைக் கண்காணிக்கவும்",
      step4Desc:
        "எங்கள் கோரிக்கை கண்காணிப்புப் பக்கத்தில் உங்கள் கோரிக்கை எண் மற்றும் பதிவு செய்யப்பட்ட மொபைல் எண்ணைப் பயன்படுத்தி எப்போது வேண்டுமானாலும் நேரலை நிலையை அறியலாம்.",
      trustEyebrow: "நம்பிக்கை & பொறுப்பு",
      trustTitle: "துல்லியம், கண்ணியம் மற்றும் வீரர்களின் பாதுகாப்பிற்காக உருவாக்கப்பட்டது",
      trustDesc:
        "ஈஎஸ்எம் நெட்வொர்க்கில் உள்ள ஒவ்வொரு பட்டியல், இணைய இணைப்பு மற்றும் கோரிக்கைப் படிவமும் கடுமையான பாதுகாப்பு மற்றும் சரிபார்ப்பு ஒழுங்கைப் பின்பற்றுகின்றன; இதனால் வீரர்களும் வீர நாரிகளும் நேரத்தை இழக்காமலும் முக்கியத் தகவல்களைப் பகிராமலும் இருக்க முடியும்.",
      trackExisting: "ஏற்கெனவே உள்ள கோரிக்கையைக் கண்காணிக்க",
      founderEyebrow: "சேவையைப் போற்றுதல் • தொடரும் பணி",
      founderHeading: "எங்கள் நிறுவனர் பற்றி",
      ctaTitle: "உங்கள் ஓய்வூதியம், ஆவணங்கள் அல்லது நலத்திட்டத் தகுதி குறித்துத் தெளிவு வேண்டுமா?",
      ctaText:
        "அதிகாரப்பூர்வ அலுவலகங்களுக்குச் செல்லும் முன் சரிபார்க்கப்பட்ட ஆவணங்களைத் தயார் செய்ய வழிகாட்டப்பட்ட உதவி கோரிக்கையைச் சமர்ப்பிக்கவும் அல்லது எங்கள் சுயஉதவி பட்டியல்கள் மற்றும் வழிகாட்டியைப் பயன்படுத்தவும்.",
    },
    footer: {
      importantServices: "முக்கிய சேவைகள்",
      quickLinks: "விரைவு இணைப்புகள்",
      contactSupport: "தொடர்பு & உதவி",
      localDesk: "உள்ளூர் வழிகாட்டுதல் மையம்",
      email: "மின்னஞ்சல்",
      phone: "தொலைபேசி / அழைப்பு மையம்",
      whatsappDirect: "வாட்ஸ்அப் நேரடித் தொடர்பு",
      supportHours: "உதவி நேரம்",
      privacy: "தனியுரிமைக் கொள்கை",
      terms: "சேவை விதிமுறைகள்",
      faqs: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    },
  },
  te: {
    siteName: "ఈఎస్ఎం నెట్‌వర్క్",
    tagline: "మాజీ సైనికులకు మేము అండగా ఉంటాము.",
    nav: {
      home: "హోమ్",
      about: "మా గురించి",
      services: "సేవలు",
      allServices: "అన్ని సేవలు",
      serviceGuides: "సేవా మార్గదర్శకాలు",
      welfare: "రాష్ట్ర సంక్షేమం",
      blog: "వ్యాసాలు",
      contact: "సంప్రదించండి",
      more: "మరిన్ని",
      tools: "సాధనాలు",
      updatesJobsMore: "సమాచారం, ఉద్యోగాలు & మరిన్ని",
      loginSignup: "లాగిన్",
      requestAssistance: "సహాయం కోరండి",
      profile: "ప్రొఫైల్",
      myRequests: "నా అభ్యర్థనలు",
      logout: "లాగ్ అవుట్",
      language: "భాష",
    },
    hero: {
      eyebrow: "భారత మాజీ సైనికుల సంక్షేమ పోర్టల్",
      title: "ఒక మాజీ సైనికుడి మద్దతుతో మాజీ సైనికుల పెన్షన్ & సంక్షేమ మార్గదర్శకత్వం",
      subTagline: "మీ దేశ సేవకు జీవితకాలం అండగా ఉంటాము.",
      description:
        "స్పర్శ్ పెన్షన్ సహాయం, డిజిటల్ లైఫ్ సర్టిఫికెట్లు, వీర్ నారీ ఫ్యామిలీ పెన్షన్, ఈసీహెచ్ఎస్ కార్డులు మరియు రాష్ట్ర సైనిక్ బోర్డు వివరాలు.",
      primaryCta: "సహాయం కోరండి",
      secondaryCta: "సేవలను చూడండి",
      supporting: "సహాయ విభాగాలు:",
      forces: {
        army: "భారత సైన్యం",
        navy: "భారత నౌకాదళం",
        airForce: "భారత వైమానిక దళం",
        capf: "సీఏపీఎఫ్ / సీఆర్పీఎఫ్",
      },
      trustHighlights: [
        "స్వతంత్ర సైనిక మార్గదర్శనం",
        "బ్యాంక్ / ఓటీపీ వివరాలు అడగము",
        "36 రాష్ట్రాలు & కేంద్రపాలిత ప్రాంతాల డైరెక్టరీ",
      ],
    },
    home: {
      coreServicesEyebrow: "ప్రధాన సహాయ సేవలు",
      coreServicesTitle: "పదవీ విరమణ తర్వాత ప్రతి మైలురాయికి స్పష్టమైన మార్గదర్శకత్వం",
      coreServicesDesc:
        "రక్షణ పెన్షనర్లు, వీర్ నారీలు మరియు కుటుంబాల కోసం అవసరమైన పత్రాల విధానాలు — ముందస్తు అవసరాలు, దశలు మరియు అధికారిక ప్రభుత్వ లింకులతో స్పష్టంగా అమర్చబడ్డాయి.",
      viewDetails: "వివరాలు చూడండి",
      exploreAllServices: "అన్ని సేవలు చూడండి",
      docChecklist: "పత్రాల జాబితా",
      howItWorksEyebrow: "పనిచేసే విధానం",
      howItWorksTitle: "సేవను ఎంచుకోండి → వివరాలు ఇవ్వండి → మార్గదర్శనం పొందండి → ట్రాక్ చేయండి",
      howItWorksDesc:
        "మా మార్గదర్శకాలతో మీరే పత్రాలను సిద్ధం చేసుకున్నా లేదా మార్గదర్శక సహాయాన్ని కోరినా, ప్రతి దశ నమోదు చేయబడి ఊహించదగినదిగా ఉంటుంది.",
      step1Title: "సేవను ఎంచుకోండి",
      step1Desc:
        "పెన్షన్ & స్పర్శ్, డిజిటల్ లైఫ్ సర్టిఫికెట్, కుటుంబ పెన్షన్, రికార్డుల సవరణ, ఈసీహెచ్ఎస్ సహాయం లేదా మాజీ సైనికుల మద్దతును ఎంచుకోండి.",
      step2Title: "వివరాలు సమర్పించండి",
      step2Desc:
        "మా మార్గదర్శక అభ్యర్థన ఫారమ్‌ను ఉపయోగించి మీ ప్రాథమిక విచారణ వివరాలు, ఇష్టమైన సంప్రదింపు మార్గం మరియు సున్నితమైనవి కాని సమస్య గమనికలను పంచుకోండి.",
      step3Title: "మార్గదర్శనం పొందండి",
      step3Desc:
        "సరళమైన భాషలో పత్రాల జాబితాలు, రికార్డు కార్యాలయ దశలు మరియు అధికారిక స్పర్శ్, ఈసీహెచ్ఎస్ లేదా కేఎస్బీ పోర్టల్‌లకు ధృవీకరించిన లింకులు పొందండి.",
      step4Title: "అభ్యర్థనను ట్రాక్ చేయండి",
      step4Desc:
        "మా ట్రాక్ రిక్వెస్ట్ పేజీలో మీ అభ్యర్థన ఐడీ మరియు నమోదైన మొబైల్ నంబర్‌ని ఉపయోగించి ఎప్పుడైనా ప్రత్యక్ష స్థితిని అనుసరించండి.",
      trustEyebrow: "నమ్మకం & బాధ్యత",
      trustTitle: "ఖచ్చితత్వం, గౌరవం మరియు సైనికుల భద్రత కోసం నిర్మించబడింది",
      trustDesc:
        "ఈఎస్ఎం నెట్‌వర్క్‌లోని ప్రతి జాబితా, పోర్టల్ లింక్ మరియు అభ్యర్థన ఫారమ్ కఠినమైన భద్రత మరియు ధృవీకరణ నియమాలను పాటిస్తుంది, తద్వారా మాజీ సైనికులు మరియు వీర్ నారీలు సమయాన్ని కోల్పోరు మరియు సున్నితమైన సమాచారాన్ని ప్రమాదంలో పెట్టరు.",
      trackExisting: "ప్రస్తుత అభ్యర్థనను ట్రాక్ చేయండి",
      founderEyebrow: "సేవకు గౌరవం • కొనసాగుతున్న లక్ష్యం",
      founderHeading: "మా స్థాపకుడి గురించి",
      ctaTitle: "మీ పెన్షన్, రికార్డులు లేదా సంక్షేమ అర్హతపై స్పష్టత కావాలా?",
      ctaText:
        "అధికారిక కార్యాలయాలను సందర్శించే ముందు ధృవీకరించిన పత్రాలను సిద్ధం చేయడానికి మార్గదర్శక సహాయ అభ్యర్థనను పంపండి లేదా మా స్వీయ-సేవ జాబితాలు మరియు డైరెక్టరీని ఉపయోగించండి.",
    },
    footer: {
      importantServices: "ముఖ్యమైన సేవలు",
      quickLinks: "త్వరిత లింకులు",
      contactSupport: "సంప్రదింపు & సహాయం",
      localDesk: "స్థానిక మార్గదర్శక కేంద్రం",
      email: "ఇమెయిల్",
      phone: "ఫోన్ / కాల్ డెస్క్",
      whatsappDirect: "వాట్సాప్ డైరెక్ట్",
      supportHours: "సహాయ వేళలు",
      privacy: "గోప్యతా విధానం",
      terms: "సేవా నిబంధనలు",
      faqs: "తరచుగా అడిగే ప్రశ్నలు",
    },
  },
  ml: {
    siteName: "ഇഎസ്എം നെറ്റ്‌വർക്ക്",
    tagline: "നമ്മുടെ വിമുക്തഭടന്മാർക്കൊപ്പം ഞങ്ങളുണ്ട്.",
    nav: {
      home: "ഹോം",
      about: "ഞങ്ങളെക്കുറിച്ച്",
      services: "സേവനങ്ങൾ",
      allServices: "എല്ലാ സേവനങ്ങളും",
      serviceGuides: "സേവന മാർഗ്ഗനിർദ്ദേശങ്ങൾ",
      welfare: "സംസ്ഥാന ക്ഷേമം",
      blog: "ലേഖനങ്ങൾ",
      contact: "ബന്ധപ്പെടുക",
      more: "കൂടുതൽ",
      tools: "ഉപകരണങ്ങൾ",
      updatesJobsMore: "അറിയിപ്പുകൾ, തൊഴിലുകൾ & കൂടുതൽ",
      loginSignup: "ലോഗിൻ",
      requestAssistance: "സഹായം തേടുക",
      profile: "പ്രൊഫൈൽ",
      myRequests: "എന്റെ അപേക്ഷകൾ",
      logout: "ലോഗൗട്ട്",
      language: "ഭാഷ",
    },
    hero: {
      eyebrow: "ഇന്ത്യൻ വിമുക്തഭട ക്ഷേമ പോർട്ടൽ",
      title: "ഒരു വിമുക്തഭടന്റെ പിന്തുണയോടെ വിമുക്തഭട പെൻഷൻ & ക്ഷേമ മാർഗ്ഗനിർദ്ദേശം",
      subTagline: "നിങ്ങളുടെ രാജ്യസേവനത്തിന് ആജീവനാന്ത പിന്തുണ.",
      description:
        "സ്പർശ് പെൻഷൻ സഹായം, ഡിജിറ്റൽ ലൈഫ് സർട്ടിഫിക്കറ്റുകൾ, വീർ നാരി കുടുംബ പെൻഷൻ, ഇസിഎച്ച്എസ് കാർഡുകൾ, സംസ്ഥാന സൈനിക് ബോർഡ് ഡയറക്ടറികൾ.",
      primaryCta: "സഹായം തേടുക",
      secondaryCta: "സേവനങ്ങൾ കാണുക",
      supporting: "പിന്തുണയ്ക്കുന്ന വിഭാഗങ്ങൾ:",
      forces: {
        army: "ഇന്ത്യൻ കരസേന",
        navy: "ഇന്ത്യൻ നാവികസേന",
        airForce: "ഇന്ത്യൻ വ്യോമസേന",
        capf: "സിഎപിഎഫ് / സിആർപിഎഫ്",
      },
      trustHighlights: [
        "സ്വതന്ത്ര വിമുക്തഭട മാർഗ്ഗനിർദ്ദേശം",
        "ബാങ്ക് / ഒടിപി വിവരങ്ങൾ ചോദിക്കില്ല",
        "36 സംസ്ഥാന & കേന്ദ്രഭരണ പ്രദേശ പട്ടിക",
      ],
    },
    home: {
      coreServicesEyebrow: "പ്രധാന സഹായ സേവനങ്ങൾ",
      coreServicesTitle: "സേവനവിരമത്തിന് ശേഷമുള്ള ഓരോ ഘട്ടത്തിനും വ്യക്തമായ മാർഗ്ഗനിർദ്ദേശം",
      coreServicesDesc:
        "പ്രതിരോധ പെൻഷൻകാർക്കും വീർ നാരികൾക്കും കുടുംബങ്ങൾക്കും ആവശ്യമായ രേഖാ നടപടികൾ — മുൻവ്യവസ്ഥകളും ഘട്ടങ്ങളും ഔദ്യോഗിക സർക്കാർ ലിങ്കുകളും സഹിതം വ്യക്തമായി ക്രമീകരിച്ചിരിക്കുന്നു.",
      viewDetails: "വിശദാംശങ്ങൾ കാണുക",
      exploreAllServices: "എല്ലാ സേവനങ്ങളും കാണുക",
      docChecklist: "രേഖകളുടെ പട്ടിക",
      howItWorksEyebrow: "പ്രവർത്തന രീതി",
      howItWorksTitle: "സേവനം തിരഞ്ഞെടുക്കുക → വിവരങ്ങൾ നൽകുക → മാർഗ്ഗനിർദ്ദേശം നേടുക → അപേക്ഷ ട്രാക്ക് ചെയ്യുക",
      howItWorksDesc:
        "ഞങ്ങളുടെ മാർഗ്ഗനിർദ്ദേശങ്ങൾ ഉപയോഗിച്ച് നിങ്ങൾ സ്വയം രേഖകൾ തയ്യാറാക്കിയാലും സഹായം തേടിയാലും, ഓരോ ഘട്ടവും രേഖപ്പെടുത്തിയതും വ്യക്തവുമാണ്.",
      step1Title: "സേവനം തിരഞ്ഞെടുക്കുക",
      step1Desc:
        "പെൻഷൻ & സ്പർശ്, ഡിജിറ്റൽ ലൈഫ് സർട്ടിഫിക്കറ്റ്, കുടുംബ പെൻഷൻ, രേഖാ തിരുത്തൽ, ഇസിഎച്ച്എസ് സഹായം അല്ലെങ്കിൽ വിമുക്തഭട പിന്തുണ തിരഞ്ഞെടുക്കുക.",
      step2Title: "വിവരങ്ങൾ സമർപ്പിക്കുക",
      step2Desc:
        "ഞങ്ങളുടെ മാർഗ്ഗനിർദ്ദേശ ഫോമിലൂടെ അടിസ്ഥാന അന്വേഷണ വിവരങ്ങളും ഇഷ്ടപ്പെട്ട സമ്പർക്ക മാർഗ്ഗവും രഹസ്യസ്വഭാവമില്ലാത്ത പ്രശ്നക്കുറിപ്പുകളും പങ്കിടുക.",
      step3Title: "മാർഗ്ഗനിർദ്ദേശം നേടുക",
      step3Desc:
        "ലളിതമായ ഭാഷയിലുള്ള രേഖാ പട്ടികകൾ, റെക്കോർഡ് ഓഫീസ് ഘട്ടങ്ങൾ, ഔദ്യോഗിക സ്പർശ്, ഇസിഎച്ച്എസ് അല്ലെങ്കിൽ കെഎസ്ബി പോർട്ടലുകളിലേക്കുള്ള സാക്ഷ്യപ്പെടുത്തിയ ലിങ്കുകൾ എന്നിവ നേടുക.",
      step4Title: "അപേക്ഷ ട്രാക്ക് ചെയ്യുക",
      step4Desc:
        "ഞങ്ങളുടെ ട്രാക്ക് റിക്വസ്റ്റ് പേജിൽ നിങ്ങളുടെ അഭ്യർത്ഥന ഐഡിയും രജിസ്റ്റർ ചെയ്ത മൊബൈൽ നമ്പറും ഉപയോഗിച്ച് എപ്പോൾ വേണമെങ്കിലും തത്സമയ നില അറിയാം.",
      trustEyebrow: "വിശ്വാസവും ഉത്തരവാദിത്തവും",
      trustTitle: "കൃത്യതയ്ക്കും അന്തസ്സിനും വിമുക്തഭട സുരക്ഷയ്ക്കുമായി നിർമ്മിച്ചത്",
      trustDesc:
        "ഇഎസ്എം നെറ്റ്‌വർക്കിലെ ഓരോ പട്ടികയും പോർട്ടൽ ലിങ്കും അപേക്ഷാ ഫോമും കർശനമായ സുരക്ഷാ-പരിശോധനാ മാനദണ്ഡങ്ങൾ പാലിക്കുന്നതിനാൽ വിമുക്തഭടന്മാർക്കും വീർ നാരികൾക്കും സമയം നഷ്ടമാകുകയോ സ്വകാര്യ വിവരങ്ങൾ അപകടത്തിലാകുകയോ ഇല്ല.",
      trackExisting: "നിലവിലെ അപേക്ഷ ട്രാക്ക് ചെയ്യുക",
      founderEyebrow: "സേവനത്തെ ആദരിക്കുന്നു • തുടരുന്ന ദൗത്യം",
      founderHeading: "ഞങ്ങളുടെ സ്ഥാപകനെക്കുറിച്ച്",
      ctaTitle: "നിങ്ങളുടെ പെൻഷൻ, രേഖകൾ അല്ലെങ്കിൽ ക്ഷേമ യോഗ്യത സംബന്ധിച്ച് വ്യക്തത ആവശ്യമുണ്ടോ?",
      ctaText:
        "ഔദ്യോഗിക ഓഫീസുകൾ സന്ദർശിക്കുന്നതിന് മുമ്പ് പരിശോധിച്ച രേഖകൾ തയ്യാറാക്കാൻ മാർഗ്ഗനിർദ്ദേശ സഹായ അപേക്ഷ സമർപ്പിക്കുക അല്ലെങ്കിൽ ഞങ്ങളുടെ പട്ടികകളും ഡയറക്ടറിയും ഉപയോഗിക്കുക.",
    },
    footer: {
      importantServices: "പ്രധാന സേവനങ്ങൾ",
      quickLinks: "വേഗത്തിലുള്ള ലിങ്കുകൾ",
      contactSupport: "ബന്ധപ്പെടാനും സഹായത്തിനും",
      localDesk: "പ്രാദേശിക മാർഗ്ഗനിർദ്ദേശ കേന്ദ്രം",
      email: "ഇമെയിൽ",
      phone: "ഫോൺ / കോൾ ഡെസ്ക്",
      whatsappDirect: "വാട്ട്‌സ്ആപ്പ് നേരിട്ട്",
      supportHours: "സഹായ സമയം",
      privacy: "സ്വകാര്യതാ നയം",
      terms: "സേവന നിബന്ധനകൾ",
      faqs: "പതിവ് ചോദ്യങ്ങൾ",
    },
  },
  kn: {
    siteName: "ಇಎಸ್ಎಂ ನೆಟ್‌ವರ್ಕ್",
    tagline: "ಮಾಜಿ ಸೈನಿಕರಿಗೆ ನಮ್ಮ ನಿರಂತರ ಬೆಂಬಲ.",
    nav: {
      home: "ಮುಖಪುಟ",
      about: "ನಮ್ಮ ಬಗ್ಗೆ",
      services: "ಸೇವೆಗಳು",
      allServices: "ಎಲ್ಲಾ ಸೇವೆಗಳು",
      serviceGuides: "ಸೇವಾ ಮಾರ್ಗದರ್ಶಿಗಳು",
      welfare: "ರಾಜ್ಯ ಕಲ್ಯಾಣ",
      blog: "ಲೇಖನಗಳು",
      contact: "ಸಂಪರ್ಕಿಸಿ",
      more: "ಇನ್ನಷ್ಟು",
      tools: "ಸಾಧನಗಳು",
      updatesJobsMore: "ಮಾಹಿತಿ, ಉದ್ಯೋಗ & ಇನ್ನಷ್ಟು",
      loginSignup: "ಲಾಗಿನ್",
      requestAssistance: "ಸಹಾಯ ಕೋರಿ",
      profile: "ಪ್ರೊಫೈಲ್",
      myRequests: "ನನ್ನ ವಿನಂತಿಗಳು",
      logout: "ಲಾಗ್ ಔಟ್",
      language: "ಭಾಷೆ",
    },
    hero: {
      eyebrow: "ಭಾರತೀಯ ಮಾಜಿ ಸೈನಿಕರ ಕಲ್ಯಾಣ ಪೋರ್ಟಲ್",
      title: "ಮಾಜಿ ಸೈನಿಕರ ಬೆಂಬಲದೊಂದಿಗೆ ಮಾಜಿ ಸೈನಿಕರ ಪಿಂಚಣಿ & ಕಲ್ಯಾಣ ಮಾರ್ಗದರ್ಶನ",
      subTagline: "ನಿಮ್ಮ ದೇಶ ಸೇವೆಗೆ ಜೀವಮಾನದ ಬೆಂಬಲ.",
      description:
        "ಸ್ಪರ್ಶ ಪಿಂಚಣಿ ಸಹಾಯ, ಡಿಜಿಟಲ್ ಲೈಫ್ ಸರ್ಟಿಫಿಕೇಟ್‌ಗಳು, ವೀರ ನಾರಿ ಕುಟುಂಬ ಪಿಂಚಣಿ, ಇಸಿಎಚ್ಎಸ್ ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು ರಾಜ್ಯ ಸೈನಿಕ್ ಬೋರ್ಡ್ ಮಾಹಿತಿ.",
      primaryCta: "ಸಹಾಯ ಕೋರಿ",
      secondaryCta: "ಸೇವೆಗಳನ್ನು ನೋಡಿ",
      supporting: "ಬೆಂಬಲಿತ ವಿಭಾಗಗಳು:",
      forces: {
        army: "ಭಾರತೀಯ ಸೇನೆ",
        navy: "ಭಾರತೀಯ ನೌಕಾಪಡೆ",
        airForce: "ಭಾರತೀಯ ವಾಯುಪಡೆ",
        capf: "ಸಿಎಪಿಎಫ್ / ಸಿಆರ್‌ಪಿಎಫ್",
      },
      trustHighlights: [
        "ಸ್ವತಂತ್ರ ಸೈನಿಕ ಮಾರ್ಗದರ್ಶನ",
        "ಬ್ಯಾಂಕ್ / ಒಟಿಪಿ ವಿವರ ಕೇಳುವುದಿಲ್ಲ",
        "36 ರಾಜ್ಯ & ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ ಪಟ್ಟಿ",
      ],
    },
    home: {
      coreServicesEyebrow: "ಪ್ರಮುಖ ಸಹಾಯ ಸೇವೆಗಳು",
      coreServicesTitle: "ನಿವೃತ್ತಿಯ ನಂತರದ ಪ್ರತಿಯೊಂದು ಹಂತಕ್ಕೂ ವ್ಯವಸ್ಥಿತ ಮಾರ್ಗದರ್ಶನ",
      coreServicesDesc:
        "ರಕ್ಷಣಾ ಪಿಂಚಣಿದಾರರು, ವೀರ ನಾರಿಯರು ಮತ್ತು ಕುಟುಂಬಗಳಿಗಾಗಿ ಅಗತ್ಯ ದಾಖಲೆ ಮಾರ್ಗಗಳು — ಪೂರ್ವಾವಶ್ಯಕತೆಗಳು, ಹಂತಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಲಿಂಕ್‌ಗಳೊಂದಿಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಸಂಘಟಿಸಲಾಗಿದೆ.",
      viewDetails: "ವಿವರಗಳನ್ನು ನೋಡಿ",
      exploreAllServices: "ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ನೋಡಿ",
      docChecklist: "ದಾಖಲೆಗಳ ಪಟ್ಟಿ",
      howItWorksEyebrow: "ಕಾರ್ಯವಿಧಾನ",
      howItWorksTitle: "ಸೇವೆ ಆಯ್ಕೆ → ವಿವರ ಸಲ್ಲಿಕೆ → ಮಾರ್ಗದರ್ಶನ → ವಿನಂತಿ ಟ್ರ್ಯಾಕ್",
      howItWorksDesc:
        "ನಮ್ಮ ಮಾರ್ಗದರ್ಶಿಗಳ ಮೂಲಕ ನೀವೇ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿದರೂ ಅಥವಾ ಸಹಾಯವನ್ನು ಕೋರಿದರೂ, ಪ್ರತಿಯೊಂದು ಹಂತವೂ ದಾಖಲಿಸಲ್ಪಟ್ಟಿದ್ದು ಸ್ಪಷ್ಟವಾಗಿರುತ್ತದೆ.",
      step1Title: "ಸೇವೆ ಆಯ್ಕೆಮಾಡಿ",
      step1Desc:
        "ಪಿಂಚಣಿ & ಸ್ಪರ್ಶ, ಡಿಜಿಟಲ್ ಲೈಫ್ ಸರ್ಟಿಫಿಕೇಟ್, ಕುಟುಂಬ ಪಿಂಚಣಿ, ದಾಖಲೆ ತಿದ್ದುಪಡಿ, ಇಸಿಎಚ್ಎಸ್ ಸಹಾಯ ಅಥವಾ ಮಾಜಿ ಸೈನಿಕರ ಬೆಂಬಲವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
      step2Title: "ವಿವರಗಳನ್ನು ಸಲ್ಲಿಸಿ",
      step2Desc:
        "ನಮ್ಮ ಮಾರ್ಗದರ್ಶಿ ವಿನಂತಿ ಫಾರ್ಮ್ ಬಳಸಿ ನಿಮ್ಮ ಮೂಲ ವಿಚಾರಣೆ ವಿವರಗಳು, ಆದ್ಯತೆಯ ಸಂಪರ್ಕ ಮಾಧ್ಯಮ ಮತ್ತು ಗೌಪ್ಯವಲ್ಲದ ಸಮಸ್ಯೆ ಟಿಪ್ಪಣಿಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
      step3Title: "ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ",
      step3Desc:
        "ಸರಳ ಭಾಷೆಯ ದಾಖಲೆ ಪಟ್ಟಿಗಳು, ರೆಕಾರ್ಡ್ ಆಫೀಸ್ ಹಂತಗಳು ಮತ್ತು ಅಧಿಕೃತ ಸ್ಪರ್ಶ, ಇಸಿಎಚ್ಎಸ್ ಅಥವಾ ಕೆಎಸ್‌ಬಿ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ದೃಢೀಕೃತ ಲಿಂಕ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ.",
      step4Title: "ವಿನಂತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
      step4Desc:
        "ನಮ್ಮ ವಿನಂತಿ ಟ್ರ್ಯಾಕ್ ಪುಟದಲ್ಲಿ ನಿಮ್ಮ ವಿನಂತಿ ಐಡಿ ಮತ್ತು ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ಬಳಸಿ ಯಾವಾಗ ಬೇಕಾದರೂ ನೇರ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
      trustEyebrow: "ನಂಬಿಕೆ ಮತ್ತು ಜವಾಬ್ದಾರಿ",
      trustTitle: "ನಿಖರತೆ, ಗೌರವ ಮತ್ತು ಸೈನಿಕರ ಸುರಕ್ಷತೆಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ",
      trustDesc:
        "ಇಎಸ್ಎಂ ನೆಟ್‌ವರ್ಕ್‌ನಲ್ಲಿನ ಪ್ರತಿಯೊಂದು ಪಟ್ಟಿ, ಪೋರ್ಟಲ್ ಲಿಂಕ್ ಮತ್ತು ವಿನಂತಿ ಫಾರ್ಮ್ ಕಠಿಣ ಭದ್ರತೆ ಮತ್ತು ಪರಿಶೀಲನಾ ನಿಯಮಗಳನ್ನು ಅನುಸರಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಸೈನಿಕರು ಮತ್ತು ವೀರ ನಾರಿಯರು ಸಮಯ ವ್ಯರ್ಥ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಸೂಕ್ಷ್ಮ ಮಾಹಿತಿಯನ್ನು ಅಪಾಯಕ್ಕೆ ತಳ್ಳುವುದಿಲ್ಲ.",
      trackExisting: "ಪ್ರಸ್ತುತ ವಿನಂತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
      founderEyebrow: "ಸೇವೆಗೆ ಗೌರವ • ಮುಂದುವರಿದ ಧ್ಯೇಯ",
      founderHeading: "ನಮ್ಮ ಸಂಸ್ಥಾಪಕರ ಬಗ್ಗೆ",
      ctaTitle: "ನಿಮ್ಮ ಪಿಂಚಣಿ, ದಾಖಲೆಗಳು ಅಥವಾ ಕಲ್ಯಾಣ ಅರ್ಹತೆಯ ಬಗ್ಗೆ ಸ್ಪಷ್ಟತೆ ಬೇಕೇ?",
      ctaText:
        "ಅಧಿಕೃತ ಕಚೇರಿಗಳಿಗೆ ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿದ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲು ಮಾರ್ಗದರ್ಶಿ ಸಹಾಯ ವಿನಂತಿಯನ್ನು ಸಲ್ಲಿಸಿ ಅಥವಾ ನಮ್ಮ ಪಟ್ಟಿಗಳು ಮತ್ತು ಡೈರೆಕ್ಟರಿಯನ್ನು ಬಳಸಿ.",
    },
    footer: {
      importantServices: "ಪ್ರಮುಖ ಸೇವೆಗಳು",
      quickLinks: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
      contactSupport: "ಸಂಪರ್ಕ ಮತ್ತು ಸಹಾಯ",
      localDesk: "ಸ್ಥಳೀಯ ಮಾರ್ಗದರ್ಶನ ಕೇಂದ್ರ",
      email: "ಇಮೇಲ್",
      phone: "ದೂರವಾಣಿ / ಕರೆ ಕೇಂದ್ರ",
      whatsappDirect: "ವಾಟ್ಸಾಪ್ ನೇರ ಸಂಪರ್ಕ",
      supportHours: "ಸಹಾಯ ಸಮಯ",
      privacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
      terms: "ಸೇವಾ ನಿಯಮಗಳು",
      faqs: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    },
  },
  hi: {
    siteName: "ईएसएम नेटवर्क",
    tagline: "हम अपने पूर्व सैनिकों के साथ खड़े हैं।",
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएं",
      allServices: "सभी सेवाएं",
      serviceGuides: "सेवा मार्गदर्शिकाएं",
      welfare: "राज्य कल्याण",
      blog: "लेख",
      contact: "संपर्क",
      more: "अधिक",
      tools: "उपकरण",
      updatesJobsMore: "अपडेट, नौकरियां व अधिक",
      loginSignup: "लॉगिन",
      requestAssistance: "सहायता अनुरोध",
      profile: "प्रोफ़ाइल",
      myRequests: "मेरे अनुरोध",
      logout: "लॉग आउट",
      language: "भाषा",
    },
    hero: {
      eyebrow: "भारतीय पूर्व सैनिक कल्याण पोर्टल",
      title: "एक पूर्व सैनिक के सहयोग से पूर्व सैनिक पेंशन एवं कल्याण मार्गदर्शन",
      subTagline: "आपकी देश सेवा के लिए आजीवन सहयोग।",
      description:
        "स्पर्श पेंशन सहायता, डिजिटल लाइफ सर्टिफिकेट, वीर नारी फैमिली पेंशन, ईसीएचएस कार्ड और राज्य सैनिक बोर्ड निर्देशिकाएं।",
      primaryCta: "सहायता का अनुरोध करें",
      secondaryCta: "सेवाएं देखें",
      supporting: "सहायक बल:",
      forces: {
        army: "भारतीय थलसेना",
        navy: "भारतीय नौसेना",
        airForce: "भारतीय वायुसेना",
        capf: "सीएपीएफ / सीआरपीएफ",
      },
      trustHighlights: [
        "स्वतंत्र पूर्व सैनिक मार्गदर्शन",
        "बैंक / ओटीपी विवरण नहीं मांगा जाता",
        "36 राज्य एवं केंद्र शासित प्रदेश निर्देशिका",
      ],
    },
    home: {
      coreServicesEyebrow: "प्रमुख सहायता सेवाएं",
      coreServicesTitle: "सेवानिवृत्ति के बाद हर चरण के लिए व्यवस्थित मार्गदर्शन",
      coreServicesDesc:
        "रक्षा पेंशनभोगियों, वीर नारियों और परिवारों के लिए आवश्यक दस्तावेज़ प्रक्रियाएं — पूर्व आवश्यकताओं, चरणों और आधिकारिक सरकारी लिंक के साथ स्पष्ट रूप से व्यवस्थित।",
      viewDetails: "विवरण देखें",
      exploreAllServices: "सभी सेवाएं देखें",
      docChecklist: "दस्तावेज़ सूची",
      howItWorksEyebrow: "कार्यप्रणाली",
      howItWorksTitle: "सेवा चुनें → विवरण दर्ज करें → मार्गदर्शन पाएं → अनुरोध ट्रैक करें",
      howItWorksDesc:
        "चाहे आप हमारी मार्गदर्शिका का उपयोग करके स्वयं कागजात तैयार करें या मार्गदर्शित फॉलो-अप का अनुरोध करें, हर चरण प्रलेखित और स्पष्ट रहता है।",
      step1Title: "सेवा चुनें",
      step1Desc:
        "पेंशन व स्पर्श, डिजिटल लाइफ सर्टिफिकेट, फैमिली पेंशन, रिकॉर्ड सुधार, ईसीएचएस सहायता या पूर्व सैनिक सहयोग चुनें।",
      step2Title: "विवरण दर्ज करें",
      step2Desc:
        "हमारे मार्गदर्शित अनुरोध फ़ॉर्म के माध्यम से अपनी बुनियादी पूछताछ, पसंदीदा संपर्क माध्यम और गैर-संवेदनशील समस्या विवरण साझा करें।",
      step3Title: "मार्गदर्शन पाएं",
      step3Desc:
        "सरल भाषा में दस्तावेज़ सूची, रिकॉर्ड कार्यालय के चरण और आधिकारिक स्पर्श, ईसीएचएस या केएसबी पोर्टल के सत्यापित लिंक प्राप्त करें।",
      step4Title: "अनुरोध ट्रैक करें",
      step4Desc:
        "हमारे ट्रैक रिक्वेस्ट पेज पर अपनी अनुरोध आईडी और पंजीकृत मोबाइल नंबर का उपयोग करके कभी भी लाइव स्थिति देखें।",
      trustEyebrow: "विश्वास और उत्तरदायित्व",
      trustTitle: "सटीकता, सम्मान और पूर्व सैनिकों की सुरक्षा के लिए निर्मित",
      trustDesc:
        "ईएसएम नेटवर्क पर प्रत्येक सूची, पोर्टल लिंक और अनुरोध फ़ॉर्म सख्त सुरक्षा और सत्यापन अनुशासन का पालन करता है ताकि पूर्व सैनिक और वीर नारियां कभी समय न गंवाएं और संवेदनशील जानकारी सुरक्षित रहे।",
      trackExisting: "मौजूदा अनुरोध ट्रैक करें",
      founderEyebrow: "सेवा का सम्मान • निरंतर मिशन",
      founderHeading: "हमारे संस्थापक के बारे में",
      ctaTitle: "क्या आपको अपनी पेंशन, रिकॉर्ड या कल्याण पात्रता पर स्पष्टता चाहिए?",
      ctaText:
        "आधिकारिक कार्यालयों में जाने से पहले सत्यापित दस्तावेज़ तैयार करने के लिए मार्गदर्शित सहायता अनुरोध सबमिट करें या हमारी स्व-सेवा सूची और निर्देशिका का उपयोग करें।",
    },
    footer: {
      importantServices: "प्रमुख सेवाएं",
      quickLinks: "त्वरित लिंक",
      contactSupport: "संपर्क एवं सहायता",
      localDesk: "स्थानीय मार्गदर्शन डेस्क",
      email: "ईमेल",
      phone: "फ़ोन / कॉल डेस्क",
      whatsappDirect: "व्हाट्सएप डायरेक्ट",
      supportHours: "सहायता समय",
      privacy: "गोपनीयता नीति",
      terms: "सेवा की शर्तें",
      faqs: "सामान्य प्रश्न",
    },
  },
};
