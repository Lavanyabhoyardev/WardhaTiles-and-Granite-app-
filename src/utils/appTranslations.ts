export type AppLanguage = 'en' | 'hi' | 'mr';

export interface AppTranslationDict {
  // ─── Bottom Nav ───────────────────────────────────────────────
  home: string;
  leads: string;
  chats: string;
  portfolio: string;
  qrCard: string;
  profile: string;
  settings: string;
  language: string;

  // ─── Common ───────────────────────────────────────────────────
  contractorPortal: string;
  associationName: string;
  back: string;
  save: string;
  cancel: string;
  close: string;
  confirm: string;
  viewDetails: string;
  active: string;
  pending: string;
  approved: string;

  // ─── Dashboard ────────────────────────────────────────────────
  todaysLeads: string;
  quickActions: string;
  workers: string;
  accident: string;
  plan: string;
  newRequirements: string;
  digitalMembershipCard: string;
  viewCard: string;
  activeMember: string;

  // ─── Profile ─────────────────────────────────────────────────
  profileAndAccount: string;
  editBusinessProfile: string;
  manageMasonTeam: string;
  verificationDocs: string;
  settingsAndLanguage: string;
  helpAndLegal: string;
  logOut: string;

  // ─── Settings / Language ─────────────────────────────────────
  selectAppLanguage: string;
  languageUpdatedSuccess: string;
  languageUpdatedMsg: string;
  english: string;
  hindi: string;
  marathi: string;

  // ─── Workers ─────────────────────────────────────────────────
  workerTeam: string;
  workerSub: string;
  addWorker: string;
  totalTeam: string;
  insuredMasons: string;
  dailyRate: string;
  searchWorker: string;
  reportAccident: string;

  // ─── Accident ────────────────────────────────────────────────
  accidentTitle: string;
  accidentSub: string;
  reportNewAccident: string;
  workerName: string;
  severity: string;
  description: string;
  submitReport: string;
  saveDraft: string;
  submittedSuccess: string;

  // ─── Leads ───────────────────────────────────────────────────
  customerLeads: string;
  leadsSubtitle: string;
  claimLead: string;
  contactCustomer: string;
  leadValue: string;

  // ─── Projects ────────────────────────────────────────────────
  projectsPortfolio: string;
  projectsSub: string;
  addProject: string;
  completed: string;
  ongoing: string;
  noProjects: string;
  noProjectsSub: string;
  filterAll: string;
  filterCompleted: string;
  filterOngoing: string;
  filterFeatured: string;
  filterRecent: string;

  // ─── Subscription ────────────────────────────────────────────
  membershipPlans: string;
  membershipSub: string;
  validity: string;
  includedBenefits: string;
  choosePlan: string;
  currentPlan: string;

  // ─── Chats ───────────────────────────────────────────────────
  customerConversations: string;
  chatsSub: string;
  inquiry: string;
  sendMessage: string;
  sendQuote: string;
  searchCustomerProject: string;
  pinnedConversations: string;
  recentChats: string;
  noConversations: string;
  noConversationsSub: string;
  browseLeads: string;

  // ─── Notifications ───────────────────────────────────────────
  notificationsTitle: string;
  notificationsSub: string;
  markAllRead: string;

  // ─── Digital ID ──────────────────────────────────────────────
  wtgcaCredential: string;
  digitalIdSub: string;
  howToUseQr: string;
  qrStep1Title: string;
  qrStep1Desc: string;
  qrStep2Title: string;
  qrStep2Desc: string;
  qrStep3Title: string;
  qrStep3Desc: string;
  printCard: string;
}

export const translations: Record<AppLanguage, AppTranslationDict> = {
  // ══════════════════════════════════════════════════════════════
  // ENGLISH
  // ══════════════════════════════════════════════════════════════
  en: {
    home: 'Home',
    leads: 'Leads',
    chats: 'Chats',
    portfolio: 'Portfolio',
    qrCard: 'QR Card',
    profile: 'Profile',
    settings: 'Settings',
    language: 'Language',

    contractorPortal: 'Contractor Portal',
    associationName: 'Wardha Tiles & Granite Association',
    back: 'Back',
    save: 'Save',
    cancel: 'Cancel',
    close: 'Close',
    confirm: 'Confirm',
    viewDetails: 'View Details',
    active: 'Active',
    pending: 'Pending',
    approved: 'Approved',

    todaysLeads: "Today's Leads",
    quickActions: 'Quick Actions',
    workers: 'Workers',
    accident: 'Accident',
    plan: 'Plan',
    newRequirements: 'New Requirements & Leads',
    digitalMembershipCard: 'Digital Membership Card',
    viewCard: 'View Card',
    activeMember: 'Active Member',

    profileAndAccount: 'Profile & Account',
    editBusinessProfile: 'Edit Business Profile',
    manageMasonTeam: 'Manage Mason Team',
    verificationDocs: 'Verification Documents',
    settingsAndLanguage: 'Settings & Language',
    helpAndLegal: 'Help & Legal Support',
    logOut: 'Log Out to Gateway',

    selectAppLanguage: 'Select App Language',
    languageUpdatedSuccess: 'Language Updated Successfully',
    languageUpdatedMsg: 'The Contractor App will now display all labels and menus in your chosen language.',
    english: 'English',
    hindi: 'हिन्दी',
    marathi: 'मराठी',

    workerTeam: 'Worker & Mason Team',
    workerSub: 'Manage site team & group insurance policies',
    addWorker: 'Add Worker',
    totalTeam: 'Total Team',
    insuredMasons: 'Insured Masons',
    dailyRate: 'Avg Daily Rate',
    searchWorker: 'Search worker by name...',
    reportAccident: 'Report Accident',

    accidentTitle: 'Labour Accident Reporting',
    accidentSub: 'Report site injuries for WTGCA Insurance Claims',
    reportNewAccident: 'Report Accident',
    workerName: 'Worker Name',
    severity: 'Severity',
    description: 'Accident Description',
    submitReport: 'Submit Report',
    saveDraft: 'Save Draft',
    submittedSuccess: 'Accident Report Submitted Successfully',

    customerLeads: 'Customer Leads & Quotes',
    leadsSubtitle: 'Respond with rate quotes to win Wardha projects.',
    claimLead: 'Claim Lead',
    contactCustomer: 'Contact Customer',
    leadValue: 'Project Value',

    projectsPortfolio: 'Projects Portfolio',
    projectsSub: 'Showcase your completed work to attract more customers.',
    addProject: 'Add New Project',
    completed: 'Completed',
    ongoing: 'Ongoing',
    noProjects: 'No projects added yet',
    noProjectsSub: 'Adding project photos increases customer quote requests by over 300%.',
    filterAll: 'All',
    filterCompleted: 'Completed',
    filterOngoing: 'Ongoing',
    filterFeatured: 'Featured',
    filterRecent: 'Recently Added',

    membershipPlans: 'Membership Plans',
    membershipSub: 'Upgrade your business status, priority leads, & verification badge.',
    validity: 'Validity',
    includedBenefits: 'Included Key Benefits',
    choosePlan: 'Choose Plan',
    currentPlan: 'Current Active Plan',

    customerConversations: 'Customer Messages',
    chatsSub: 'Manage customer leads & project quotes',
    inquiry: 'Direct Customer Inquiry',
    sendMessage: 'Type message...',
    sendQuote: 'Send Official Quote',
    searchCustomerProject: 'Search customer name or project...',
    pinnedConversations: 'Pinned Conversations',
    recentChats: 'Recent Chats',
    noConversations: 'No customer conversations yet',
    noConversationsSub: 'Customer inquiries will appear here automatically when they request quotes.',
    browseLeads: 'Browse Leads',

    notificationsTitle: 'Notifications',
    notificationsSub: 'Leads, verification & review updates',
    markAllRead: 'Mark All Read',

    wtgcaCredential: 'WTGCA Official Digital QR Credential',
    digitalIdSub: 'Present this official QR code ID to homeowners, architects, and building authorities to verify your WTGCA association standing.',
    howToUseQr: 'How to Use Your WTGCA Digital QR Card',
    qrStep1Title: '1. Display on Site',
    qrStep1Desc: 'Show homeowners the QR code on your mobile phone before initiating site measurements.',
    qrStep2Title: '2. Instant Verification',
    qrStep2Desc: 'Scanning leads directly to your verified credentials, GST license number, and customer reviews.',
    qrStep3Title: '3. Legal Protection',
    qrStep3Desc: 'Associated members are covered under WTGCA trade dispute resolution terms in Wardha.',
    printCard: 'Print Physical Card Badge',
  },

  // ══════════════════════════════════════════════════════════════
  // HINDI
  // ══════════════════════════════════════════════════════════════
  hi: {
    home: 'होम',
    leads: 'लीड्स',
    chats: 'बातचीत',
    portfolio: 'पोर्टफोलियो',
    qrCard: 'क्यूआर कार्ड',
    profile: 'प्रोफाइल',
    settings: 'सेटिंग्स',
    language: 'भाषा',

    contractorPortal: 'ठेकेदार पोर्टल',
    associationName: 'वर्धा टाइल्स एंड ग्रेनाइट एसोसिएशन',
    back: 'वापस',
    save: 'सहेजें',
    cancel: 'रद्द करें',
    close: 'बंद करें',
    confirm: 'पुष्टि करें',
    viewDetails: 'विवरण देखें',
    active: 'सक्रिय',
    pending: 'लंबित',
    approved: 'स्वीकृत',

    todaysLeads: 'आज की लीड्स',
    quickActions: 'त्वरित कार्रवाई',
    workers: 'कारीगर',
    accident: 'दुर्घटना',
    plan: 'प्लान',
    newRequirements: 'नई जरूरतें और ग्राहक लीड्स',
    digitalMembershipCard: 'डिजिटल सदस्यता कार्ड',
    viewCard: 'कार्ड देखें',
    activeMember: 'सक्रिय सदस्य',

    profileAndAccount: 'प्रोफाइल और खाता',
    editBusinessProfile: 'बिजनेस प्रोफाइल बदलें',
    manageMasonTeam: 'कारीगर टीम प्रबंधन',
    verificationDocs: 'सत्यापन दस्तावेज',
    settingsAndLanguage: 'सेटिंग्स और भाषा',
    helpAndLegal: 'सहायता और कानूनी सहायता',
    logOut: 'गेटवे पर लॉग आउट करें',

    selectAppLanguage: 'ऐप भाषा चुनें',
    languageUpdatedSuccess: 'भाषा सफलतापूर्वक अपडेट की गई',
    languageUpdatedMsg: 'ठेकेदार ऐप अब आपकी चुनी गई भाषा में सभी लेबल और मेनू प्रदर्शित करेगा।',
    english: 'English',
    hindi: 'हिन्दी',
    marathi: 'मराठी',

    workerTeam: 'मजदूर और कारीगर टीम',
    workerSub: 'साइट टीम और समूह दुर्घटना बीमा प्रबंधित करें',
    addWorker: 'कारीगर जोड़ें',
    totalTeam: 'कुल कारीगर',
    insuredMasons: 'बीमित कारीगर',
    dailyRate: 'औसत दैनिक मजदूरी',
    searchWorker: 'नाम से कारीगर खोजें...',
    reportAccident: 'दुर्घटना रिपोर्ट करें',

    accidentTitle: 'मजदूर दुर्घटना रिपोर्टिंग',
    accidentSub: 'WTGCA बीमा दावों के लिए चोट की रिपोर्ट दर्ज करें',
    reportNewAccident: 'रिपोर्ट दर्ज करें',
    workerName: 'कारीगर का नाम',
    severity: 'गंभीरता',
    description: 'दुर्घटना विवरण',
    submitReport: 'रिपोर्ट सबमिट करें',
    saveDraft: 'ड्राफ्ट सहेजें',
    submittedSuccess: 'दुर्घटना रिपोर्ट सफलतापूर्वक सबमिट की गई',

    customerLeads: 'ग्राहक लीड्स और कोटेशन',
    leadsSubtitle: 'वर्धा प्रोजेक्ट जीतने के लिए दर कोटेशन दें।',
    claimLead: 'लीड स्वीकार करें',
    contactCustomer: 'ग्राहक से संपर्क करें',
    leadValue: 'प्रोजेक्ट मूल्य',

    projectsPortfolio: 'प्रोजेक्ट्स पोर्टफोलियो',
    projectsSub: 'अधिक ग्राहक आकर्षित करने के लिए अपना काम दिखाएं।',
    addProject: 'नया प्रोजेक्ट जोड़ें',
    completed: 'पूरा हुआ',
    ongoing: 'प्रगति पर',
    noProjects: 'अभी तक कोई प्रोजेक्ट नहीं जोड़ा',
    noProjectsSub: 'प्रोजेक्ट फोटो जोड़ने से ग्राहक कोटेशन अनुरोध 300% से अधिक बढ़ जाते हैं।',
    filterAll: 'सभी',
    filterCompleted: 'पूरे हुए',
    filterOngoing: 'प्रगति पर',
    filterFeatured: 'विशेष',
    filterRecent: 'हाल ही में जोड़े',

    membershipPlans: 'सदस्यता योजनाएं',
    membershipSub: 'अपने व्यवसाय का स्तर, प्राथमिकता लीड्स और सत्यापन बैज बढ़ाएं।',
    validity: 'वैधता',
    includedBenefits: 'शामिल प्रमुख लाभ',
    choosePlan: 'प्लान चुनें',
    currentPlan: 'वर्तमान सक्रिय प्लान',

    customerConversations: 'ग्राहक संदेश',
    chatsSub: 'ग्राहक लीड्स और प्रोजेक्ट कोटेशन प्रबंधित करें',
    inquiry: 'प्रत्यक्ष ग्राहक पूछताछ',
    sendMessage: 'संदेश लिखें...',
    sendQuote: 'आधिकारिक कोटेशन भेजें',
    searchCustomerProject: 'ग्राहक नाम या प्रोजेक्ट खोजें...',
    pinnedConversations: 'पिन की गई बातचीत',
    recentChats: 'हाल की बातचीत',
    noConversations: 'अभी तक कोई ग्राहक बातचीत नहीं',
    noConversationsSub: 'ग्राहक पूछताछ यहाँ स्वचालित रूप से दिखाई देगी।',
    browseLeads: 'लीड्स देखें',

    notificationsTitle: 'सूचनाएं',
    notificationsSub: 'लीड्स, सत्यापन और समीक्षा अपडेट',
    markAllRead: 'सभी को पढ़ा हुआ चिह्नित करें',

    wtgcaCredential: 'WTGCA आधिकारिक डिजिटल क्यूआर प्रमाण',
    digitalIdSub: 'गृहस्वामियों, वास्तुकारों और अधिकारियों को यह QR दिखाएं।',
    howToUseQr: 'WTGCA डिजिटल QR कार्ड का उपयोग कैसे करें',
    qrStep1Title: '1. साइट पर दिखाएं',
    qrStep1Desc: 'साइट माप शुरू करने से पहले घर के मालिक को QR दिखाएं।',
    qrStep2Title: '2. तत्काल सत्यापन',
    qrStep2Desc: 'स्कैन करने पर आपकी GST और समीक्षाएं दिखती हैं।',
    qrStep3Title: '3. कानूनी सुरक्षा',
    qrStep3Desc: 'WTGCA सदस्य व्यापार विवाद समाधान के अंतर्गत आते हैं।',
    printCard: 'फिजिकल कार्ड प्रिंट करें',
  },

  // ══════════════════════════════════════════════════════════════
  // MARATHI
  // ══════════════════════════════════════════════════════════════
  mr: {
    home: 'मुख्यपृष्ठ',
    leads: 'लीड्स',
    chats: 'गप्पा',
    portfolio: 'पोर्टफोलिओ',
    qrCard: 'क्यूआर कार्ड',
    profile: 'प्रोफाइल',
    settings: 'सेटिंग्ज',
    language: 'भाषा',

    contractorPortal: 'कंत्राटदार पोर्टल',
    associationName: 'वर्धा टाइल्स व ग्रॅनाइट असोसिएशन',
    back: 'मागे',
    save: 'जतन करा',
    cancel: 'रद्द करा',
    close: 'बंद करा',
    confirm: 'खात्री करा',
    viewDetails: 'तपशील पहा',
    active: 'सक्रिय',
    pending: 'प्रलंबित',
    approved: 'मंजूर',

    todaysLeads: 'आजच्या लीड्स',
    quickActions: 'जलद कृती',
    workers: 'कामगार',
    accident: 'अपघात',
    plan: 'प्लॅन',
    newRequirements: 'नवीन गरजा व ग्राहक लीड्स',
    digitalMembershipCard: 'डिजिटल सदस्य कार्ड',
    viewCard: 'कार्ड पहा',
    activeMember: 'सक्रिय सदस्य',

    profileAndAccount: 'प्रोफाइल व खाते',
    editBusinessProfile: 'व्यवसाय माहिती संपादीत करा',
    manageMasonTeam: 'कामगार व गवंडी व्यवस्थापन',
    verificationDocs: 'पडताळणी कागदपत्रे',
    settingsAndLanguage: 'सेटिंग्ज व भाषा',
    helpAndLegal: 'मदत व कायदेशीर सहाय्य',
    logOut: 'गेटवेवर लॉग आउट करा',

    selectAppLanguage: 'ॲप भाषा निवडा',
    languageUpdatedSuccess: 'भाषा यशस्वीरीत्या अपडेट केली',
    languageUpdatedMsg: 'कंत्राटदार ॲप आता सर्व मेनू आणि लेबल्स तुमच्या निवडलेल्या भाषेत दर्शवेल.',
    english: 'English',
    hindi: 'हिन्दी',
    marathi: 'मराठी',

    workerTeam: 'कामगार व गवंडी टीम',
    workerSub: 'साइट टीम आणि गट अपघात विमा व्यवस्थापन',
    addWorker: 'कामगार जोडा',
    totalTeam: 'एकूण कामगार',
    insuredMasons: 'विमित कामगार',
    dailyRate: 'सरासरी रोजंदारी',
    searchWorker: 'नावाने कामगार शोधा...',
    reportAccident: 'अपघात नोंदवा',

    accidentTitle: 'कामगार अपघात अहवाल',
    accidentSub: 'WTGCA विमा दाव्यांसाठी दुखापतीची नोंद करा',
    reportNewAccident: 'अहवाल द्या',
    workerName: 'कामगाराचे नाव',
    severity: 'तीव्रता',
    description: 'अपघाताचा तपशील',
    submitReport: 'अहवाल सबमिट करा',
    saveDraft: 'मसुदा जतन करा',
    submittedSuccess: 'अपघात अहवाल यशस्वीरीत्या सबमिट केला',

    customerLeads: 'ग्राहकांच्या लीड्स व कोटेशन',
    leadsSubtitle: 'वर्धा प्रकल्प जिंकण्यासाठी दर कोटेशन द्या.',
    claimLead: 'लीड स्वीकारा',
    contactCustomer: 'ग्राहकाशी संपर्क साधा',
    leadValue: 'प्रकल्पाचे मूल्य',

    projectsPortfolio: 'प्रकल्प पोर्टफोलिओ',
    projectsSub: 'अधिक ग्राहक आकर्षित करण्यासाठी तुमचे काम दाखवा.',
    addProject: 'नवीन प्रकल्प जोडा',
    completed: 'पूर्ण झाले',
    ongoing: 'सुरू आहे',
    noProjects: 'अजून कोणताही प्रकल्प जोडलेला नाही',
    noProjectsSub: 'प्रकल्प फोटो जोडल्याने ग्राहक कोटेशन विनंत्या 300% वाढतात.',
    filterAll: 'सर्व',
    filterCompleted: 'पूर्ण',
    filterOngoing: 'सुरू',
    filterFeatured: 'विशेष',
    filterRecent: 'नुकतेच जोडले',

    membershipPlans: 'सदस्यत्व योजना',
    membershipSub: 'तुमचा व्यवसाय दर्जा, प्राधान्य लीड्स आणि पडताळणी बॅज सक्षम करा.',
    validity: 'वैधता',
    includedBenefits: 'समाविष्ट मुख्य फायदे',
    choosePlan: 'प्लॅन निवडा',
    currentPlan: 'सध्याचा सक्रिय प्लॅन',

    customerConversations: 'ग्राहक संदेश',
    chatsSub: 'ग्राहक लीड्स व प्रकल्प कोटेशन व्यवस्थापन',
    inquiry: 'थेट ग्राहक चौकशी',
    sendMessage: 'संदेश लिहा...',
    sendQuote: 'अधिकृत कोटेशन पाठवा',
    searchCustomerProject: 'ग्राहकाचे नाव किंवा प्रकल्प शोधा...',
    pinnedConversations: 'पिन केलेले संवाद',
    recentChats: 'अलीकडील संवाद',
    noConversations: 'अजून कोणताही ग्राहक संवाद नाही',
    noConversationsSub: 'ग्राहकांच्या चौकशी येथे आपोआप दिसतील.',
    browseLeads: 'लीड्स पहा',

    notificationsTitle: 'सूचना',
    notificationsSub: 'लीड्स, पडताळणी व रिव्ह्यू अपडेट',
    markAllRead: 'सर्व वाचलेले चिन्हांकित करा',

    wtgcaCredential: 'WTGCA अधिकृत डिजिटल क्यूआर प्रमाणपत्र',
    digitalIdSub: 'घरमालक, वास्तुविशारद आणि अधिकाऱ्यांना हे QR दाखवा.',
    howToUseQr: 'WTGCA डिजिटल QR कार्ड वापर कसा करावा',
    qrStep1Title: '1. साइटवर दाखवा',
    qrStep1Desc: 'साइट मोजणी सुरू करण्यापूर्वी घरमालकांना QR दाखवा.',
    qrStep2Title: '2. तात्काळ पडताळणी',
    qrStep2Desc: 'स्कॅन केल्यावर GST आणि ग्राहक रिव्ह्यू दिसतात.',
    qrStep3Title: '3. कायदेशीर संरक्षण',
    qrStep3Desc: 'WTGCA सदस्य व्यापार विवाद निराकरण अटींतर्गत येतात.',
    printCard: 'फिजिकल कार्ड प्रिंट करा',
  },
};

export const getTranslation = (lang: AppLanguage): AppTranslationDict => {
  return translations[lang] || translations.en;
};
