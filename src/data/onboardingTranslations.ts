export type Language = 'en' | 'hi' | 'mr';

export interface TranslationSet {
  // Common Navigation / Action
  continue: string;
  nextStep: string;
  back: string;
  step: string;
  of: string;
  optional: string;
  verifiedBadge: string;
  changeLanguage: string;

  // Screen 1: Language
  langTitle: string;
  langSubtitle: string;
  english: string;
  hindi: string;
  marathi: string;

  // Screen 2: Welcome
  welcomeTitle: string;
  welcomeSubtitle: string;
  registerBtn: string;
  loginBtn: string;
  wtgcaTagline: string;

  // Screen 3: Mobile OTP
  mobileTitle: string;
  mobileSubtitle: string;
  enterMobile: string;
  sendOtp: string;
  enterOtp: string;
  fakeOtpNotice: string;
  autoFillOtp: string;
  verifyAndContinue: string;

  // Screen 4: Basic Details
  basicTitle: string;
  basicSubtitle: string;
  fullName: string;
  businessName: string;
  mobileNumber: string;
  city: string;
  district: string;

  // Screen 5: Aadhaar Verification
  aadhaarTitle: string;
  aadhaarSubtitle: string;
  enterAadhaar: string;
  uploadAadhaarFront: string;
  uploadAadhaarBack: string;
  uploadedSuccess: string;
  tapToUpload: string;

  // Screen 6: Live Selfie
  selfieTitle: string;
  selfieSubtitle: string;
  instructionHeader: string;
  inst1: string;
  inst2: string;
  inst3: string;
  captureSelfie: string;
  verificationSuccessful: string;

  // Screen 7: Business & Work
  bizTitle: string;
  bizSubtitle: string;
  selectCategories: string;
  tiles: string;
  granite: string;
  marble: string;
  builder: string;
  engineer: string;
  painter: string;
  electrician: string;
  civilContractor: string;
  experience: string;
  priceRange: string;
  serviceArea: string;

  // Screen 8: Upload Documents
  docsTitle: string;
  docsSubtitle: string;
  uploadShopPhoto: string;
  uploadWorkPhotos: string;
  uploadGst: string;
  uploadVisitingCard: string;

  // Screen 9: Bank Details
  bankTitle: string;
  bankSubtitle: string;
  accountHolder: string;
  accountNumber: string;
  ifscCode: string;
  upiId: string;

  // Screen 10: Membership Plan
  planTitle: string;
  planSubtitle: string;
  silverPlan: string;
  goldPlan: string;
  premiumPlan: string;
  popularBadge: string;
  perYear: string;
  proceedToPayment: string;

  // Screen 11: Payment
  paymentTitle: string;
  membershipFee: string;
  gstAmount: string;
  totalPayable: string;
  payNow: string;
  processingPayment: string;
  paymentSuccess: string;

  // Screen 12: KYC Success
  kycCompletedTitle: string;
  congratulations: string;
  docsSubmitted: string;
  profileUnderReview: string;
  approvalShortly: string;
  continueToDashboard: string;
}

export const onboardingTranslations: Record<Language, TranslationSet> = {
  en: {
    continue: 'Continue',
    nextStep: 'Next Step',
    back: 'Back',
    step: 'Step',
    of: 'of',
    optional: 'Optional',
    verifiedBadge: 'WTGCA Official Verification',
    changeLanguage: 'Language',

    langTitle: 'Choose Your Language',
    langSubtitle: 'Select your preferred language for onboarding',
    english: 'English',
    hindi: 'हिन्दी (Hindi)',
    marathi: 'मराठी (Marathi)',

    welcomeTitle: 'Welcome to WTGCA Contractor App',
    welcomeSubtitle: 'Complete your verification to start receiving direct customer inquiries in Wardha.',
    registerBtn: 'Register New Contractor',
    loginBtn: 'Already Registered? Login',
    wtgcaTagline: 'Wardha Tiles & Granite Contractors Association',

    mobileTitle: 'Mobile Verification',
    mobileSubtitle: 'Enter your 10-digit mobile number to receive OTP',
    enterMobile: 'Mobile Number',
    sendOtp: 'Send OTP',
    enterOtp: 'Enter 6-Digit OTP',
    fakeOtpNotice: 'Testing OTP Code:',
    autoFillOtp: 'Autofill 123456',
    verifyAndContinue: 'Verify & Proceed',

    basicTitle: 'Basic Information',
    basicSubtitle: 'Enter your personal & business contact details',
    fullName: 'Full Name',
    businessName: 'Contractor Registered Name',
    mobileNumber: 'Mobile Number',
    city: 'City / Town',
    district: 'District',

    aadhaarTitle: 'Aadhaar KYC Verification',
    aadhaarSubtitle: 'Upload your government Aadhaar card for instant trust verification',
    enterAadhaar: '12-Digit Aadhaar Number',
    uploadAadhaarFront: 'Upload Aadhaar Front Photo',
    uploadAadhaarBack: 'Upload Aadhaar Back Photo',
    uploadedSuccess: 'Document Uploaded',
    tapToUpload: 'Tap to capture / upload file',

    selfieTitle: 'Live Selfie Verification',
    selfieSubtitle: 'Verify your face image matching your Aadhaar identity',
    instructionHeader: 'Quick guidelines for face photo:',
    inst1: 'Look straight into the camera',
    inst2: 'Remove glasses and cap',
    inst3: 'Ensure proper bright lighting',
    captureSelfie: 'Capture Live Selfie',
    verificationSuccessful: 'Face Verification Successful!',

    bizTitle: 'Business & Work Details',
    bizSubtitle: 'Select your primary masonry work categories and rates',
    selectCategories: 'Select Work Categories',
    tiles: 'Tiles Fitting',
    granite: 'Granite & Marble',
    marble: 'Marble Work',
    builder: 'Building Construction',
    engineer: 'Civil Engineer',
    painter: 'Painting & POP',
    electrician: 'Electrical Work',
    civilContractor: 'Civil Contractor',
    experience: 'Work Experience (Years)',
    priceRange: 'Standard Rate (₹ / sq.ft)',
    serviceArea: 'Service Coverage Area',

    docsTitle: 'Upload Portfolio & Shop',
    docsSubtitle: 'Showcase your real shop and previous construction projects',
    uploadShopPhoto: 'Upload Shop / Workshop Photo',
    uploadWorkPhotos: 'Upload Completed Project Photos',
    uploadGst: 'Upload GST Certificate (Optional)',
    uploadVisitingCard: 'Upload Visiting Card',

    bankTitle: 'Bank Account Details',
    bankSubtitle: 'For direct customer project payments & refunds',
    accountHolder: 'Account Holder Name',
    accountNumber: 'Bank Account Number',
    ifscCode: 'IFSC Code',
    upiId: 'UPI ID (GooglePay / PhonePe)',

    planTitle: 'Select Membership Plan',
    planSubtitle: 'Choose a membership level to unlock leads & badge',
    silverPlan: 'Silver Starter',
    goldPlan: 'Gold Verified',
    premiumPlan: 'Premium VIP Partner',
    popularBadge: 'RECOMMENDED',
    perYear: '/ year',
    proceedToPayment: 'Proceed to Payment',

    paymentTitle: 'Membership Checkout',
    membershipFee: 'Plan Membership Fee',
    gstAmount: 'GST (18%)',
    totalPayable: 'Total Payable Amount',
    payNow: 'Pay Now via Razorpay',
    processingPayment: 'Securing connection with Razorpay...',
    paymentSuccess: 'Payment Received Successfully!',

    kycCompletedTitle: 'KYC Submitted Successfully',
    congratulations: 'Congratulations!',
    docsSubmitted: 'Your documents have been submitted.',
    profileUnderReview: 'Your profile is currently under review by WTGCA.',
    approvalShortly: 'You will receive official approval shortly.',
    continueToDashboard: 'Continue to Contractor Dashboard',
  },
  hi: {
    continue: 'आगे बढ़ें',
    nextStep: 'अगला चरण',
    back: 'पीछे जाएं',
    step: 'चरण',
    of: 'का',
    optional: 'ऐच्छिक',
    verifiedBadge: 'WTGCA आधिकारिक सत्यापन',
    changeLanguage: 'भाषा',

    langTitle: 'अपनी भाषा चुनें',
    langSubtitle: 'पंजीकरण के लिए अपनी पसंदीदा भाषा चुनें',
    english: 'English',
    hindi: 'हिन्दी',
    marathi: 'मराठी',

    welcomeTitle: 'WTGCA ठेकेदार ऐप में आपका स्वागत है',
    welcomeSubtitle: 'वर्धा में सीधे ग्राहक पूछताछ प्राप्त करने के लिए अपना सत्यापन पूरा करें।',
    registerBtn: 'नया ठेकेदार पंजीकरण',
    loginBtn: 'पहले से पंजीकृत? लॉगिन करें',
    wtgcaTagline: 'वर्धा टाइल्स एंड ग्रेनाइट कॉन्ट्रैक्टर्स एसोसिएशन',

    mobileTitle: 'मोबाइल नंबर सत्यापन',
    mobileSubtitle: 'OTP प्राप्त करने के लिए अपना 10-अंकों का मोबाइल नंबर दर्ज करें',
    enterMobile: 'मोबाइल नंबर',
    sendOtp: 'OTP भेजें',
    enterOtp: '6-अंकों का OTP दर्ज करें',
    fakeOtpNotice: 'परीक्षण हेतु फ़ेक OTP:',
    autoFillOtp: '123456 ऑटोफ़िल करें',
    verifyAndContinue: 'सत्यापित करें और आगे बढ़ें',

    basicTitle: 'मूल जानकारी',
    basicSubtitle: 'अपना व्यक्तिगत और व्यावसायिक संपर्क विवरण दर्ज करें',
    fullName: 'पूरा नाम',
    businessName: 'ठेकेदार का पंजीकृत नाम',
    mobileNumber: 'मोबाइल नंबर',
    city: 'शहर / गांव',
    district: 'जिला',

    aadhaarTitle: 'आधार केवाईसी सत्यापन',
    aadhaarSubtitle: 'त्वरित पहचान सत्यापन के लिए अपना आधार कार्ड अपलोड करें',
    enterAadhaar: '12-अंकों का आधार नंबर',
    uploadAadhaarFront: 'आधार का अगला भाग अपलोड करें',
    uploadAadhaarBack: 'आधार का पिछला भाग अपलोड करें',
    uploadedSuccess: 'दस्तावेज़ अपलोड हो गया',
    tapToUpload: 'फोटो खींचने / अपलोड करने के लिए टैप करें',

    selfieTitle: 'लाइव सेल्फ़ी सत्यापन',
    selfieSubtitle: 'अपने चेहरे का आधार पहचान से मिलान करें',
    instructionHeader: 'स्पष्ट सेल्फ़ी के लिए निर्देश:',
    inst1: 'कैमरे में सीधा देखें',
    inst2: 'चश्मा और टोपी हटा दें',
    inst3: 'चेहरे पर पर्याप्त रोशनी रखें',
    captureSelfie: 'लाइव सेल्फ़ी खींचें',
    verificationSuccessful: 'चेहरा सत्यापन सफल!',

    bizTitle: 'व्यापार एवं कार्य विवरण',
    bizSubtitle: 'अपनी कार्य श्रेणी और मानक दरों का चयन करें',
    selectCategories: 'कार्य श्रेणियां चुनें',
    tiles: 'टाइल्स फिटिंग',
    granite: 'ग्रेनाइट और मार्बल',
    marble: 'मार्बल वर्क',
    builder: 'भवन निर्माण',
    engineer: 'सिविल इंजीनियर',
    painter: 'पेंटिंग और पीओपी',
    electrician: 'इलेक्ट्रिकल वर्क',
    civilContractor: 'सिविल ठेकेदार',
    experience: 'कार्य अनुभव (वर्ष)',
    priceRange: 'मानक दर (₹ / वर्ग फीट)',
    serviceArea: 'सेवा क्षेत्र (कवरेज)',

    docsTitle: 'दस्तावेज़ और पोर्टफोलियो अपलोड करें',
    docsSubtitle: 'ग्राहकों को अपनी असली दुकान और पिछले कामों की फोटो दिखाएं',
    uploadShopPhoto: 'दुकान की फोटो अपलोड करें',
    uploadWorkPhotos: 'पूरे किए गए काम की फोटो अपलोड करें',
    uploadGst: 'जीएसटी प्रमाण पत्र (ऐच्छिक)',
    uploadVisitingCard: 'विज़िटिंग कार्ड अपलोड करें',

    bankTitle: 'बैंक खाता विवरण',
    bankSubtitle: 'ग्राहकों के सीधे भुगतान और सुरक्षा जमा के लिए',
    accountHolder: 'खाता धारक का नाम',
    accountNumber: 'बैंक खाता संख्या',
    ifscCode: 'आईएफएससी कोड (IFSC)',
    upiId: 'यूपीआई आईडी (GooglePay / PhonePe)',

    planTitle: 'सदस्यता योजना चुनें',
    planSubtitle: 'लीड्स और सत्यापित बैज प्राप्त करने के लिए योजना चुनें',
    silverPlan: 'सिल्वर प्लान',
    goldPlan: 'गोल्ड सत्यापित',
    premiumPlan: 'प्रीमियम वीआईपी पार्टनर',
    popularBadge: 'लोकप्रिय',
    perYear: '/ वर्ष',
    proceedToPayment: 'भुगतान के लिए आगे बढ़ें',

    paymentTitle: 'सदस्यता भुगतान',
    membershipFee: 'योजना सदस्यता शुल्क',
    gstAmount: 'जीएसटी (18%)',
    totalPayable: 'कुल देय राशि',
    payNow: 'Razorpay से अभी भुगतान करें',
    processingPayment: 'रेजरपे से सुरक्षित कनेक्शन बना रहे हैं...',
    paymentSuccess: 'भुगतान सफलतापूर्वक प्राप्त हुआ!',

    kycCompletedTitle: 'केवाईसी सफलतापूर्वक जमा हुआ',
    congratulations: 'बधाई हो!',
    docsSubmitted: 'आपके दस्तावेज़ सफलतापूर्वक जमा कर दिए गए हैं।',
    profileUnderReview: 'आपका प्रोफ़ाइल WTGCA द्वारा समीक्षाधीन है।',
    approvalShortly: 'आपको शीघ्र ही स्वीकृति मिल जाएगी।',
    continueToDashboard: 'डैशबोर्ड पर जाएं',
  },
  mr: {
    continue: 'पुढे चला',
    nextStep: 'पुढील टप्पा',
    back: 'मागे जा',
    step: 'टप्पा',
    of: 'पैकी',
    optional: 'पर्यायी',
    verifiedBadge: 'WTGCA अधिकृत पडताळणी',
    changeLanguage: 'भाषा',

    langTitle: 'तुमची भाषा निवडा',
    langSubtitle: 'नोंदणीसाठी तुमची आवडती भाषा निवडा',
    english: 'English',
    hindi: 'हिन्दी',
    marathi: 'मराठी',

    welcomeTitle: 'WTGCA कंत्राटदार ॲपमध्ये आपले स्वागत आहे',
    welcomeSubtitle: 'वर्ध्यात थेट ग्राहकांचे कोटेशन आणि चौकशी मिळवण्यासाठी पडताळणी पूर्ण करा.',
    registerBtn: 'नवीन कंत्राटदार नोंदणी करा',
    loginBtn: 'आधीच नोंदणीकृत? लॉगिन करा',
    wtgcaTagline: 'वर्धा टाईल्स अँड ग्रॅनाइट कंत्राटदार संघटना',

    mobileTitle: 'मोबाईल पडताळणी',
    mobileSubtitle: 'OTP मिळवण्यासाठी तुमचा 10-अंकी मोबाईल नंबर टाका',
    enterMobile: 'मोबाईल नंबर',
    sendOtp: 'OTP पाठवा',
    enterOtp: '6-अंकी OTP टाका',
    fakeOtpNotice: 'चाचणीसाठी बनावट OTP code:',
    autoFillOtp: '123456 ऑटोफिल करा',
    verifyAndContinue: 'पडताळणी करा आणि पुढे चला',

    basicTitle: 'मूलभूत माहिती',
    basicSubtitle: 'तुमचा वैयक्तिक आणि व्यावसायिक संपर्क तपशील प्रविष्ट करा',
    fullName: 'पूर्ण नाव',
    businessName: 'ठेकेदाराचे नोंदणीकृत नाव',
    mobileNumber: 'मोबाईल नंबर',
    city: 'शहर / गाव',
    district: 'जिल्हा',

    aadhaarTitle: 'आधार केवायसी पडताळणी',
    aadhaarSubtitle: 'जलद ओळख पडताळणीसाठी तुमचे आधार कार्ड अपलोड करा',
    enterAadhaar: '12-अंकी आधार क्रमांक',
    uploadAadhaarFront: 'आधारचे समोरचे पान अपलोड करा',
    uploadAadhaarBack: 'आधारचे मागील पान अपलोड करा',
    uploadedSuccess: 'कागदपत्र अपलोड झाले',
    tapToUpload: 'फोटो घेण्यासाठी / अपलोड करण्यासाठी टॅप करा',

    selfieTitle: 'थेट सेल्फी पडताळणी',
    selfieSubtitle: 'तुमचा चेहरा आधार ओळखीशी पडताळून पाहा',
    instructionHeader: 'स्पष्ट सेल्फीसाठी सूचना:',
    inst1: 'कॅमेऱ्याकडे थेट पाहा',
    inst2: 'चष्मा आणि टोपी काढा',
    inst3: 'चेहऱ्यावर पुरेसा प्रकाश असावा',
    captureSelfie: 'थेट सेल्फी घ्या',
    verificationSuccessful: 'चेहरा पडताळणी यशस्वी झाली!',

    bizTitle: 'व्यवसाय व काम तपशील',
    bizSubtitle: 'तुमची काम वर्गवारी आणि दर निवडा',
    selectCategories: 'कामाचे प्रकार निवडा',
    tiles: 'टाईल्स फिटिंग',
    granite: 'ग्रॅनाइट आणि मार्बल',
    marble: 'मार्बल वर्क',
    builder: 'इमारत बांधकाम',
    engineer: 'सिव्हिल इंजिनिअर',
    painter: 'रंगकाम (पेंटिंग) व POP',
    electrician: 'इलेक्ट्रिशियन काम',
    civilContractor: 'सिव्हिल कंत्राटदार',
    experience: 'कामाचा अनुभव (वर्षे)',
    priceRange: 'प्रमाणित दर (₹ / चौ. फूट)',
    serviceArea: 'सेवा क्षेत्र',

    docsTitle: 'कागदपत्रे आणि पोर्टफोलिओ अपलोड करा',
    docsSubtitle: 'ग्राहकांना दुकानाचे व कामाचे फोटो दाखवा',
    uploadShopPhoto: 'दुकानाचे फोटो अपलोड करा',
    uploadWorkPhotos: 'पूर्ण झालेल्या कामाचे फोटो अपलोड करा',
    uploadGst: 'जीएसटी प्रमाणपत्र (पर्यायी)',
    uploadVisitingCard: 'विझिटिंग कार्ड अपलोड करा',

    bankTitle: 'बँक खाते तपशील',
    bankSubtitle: 'थेट ग्राहक पेमेंट आणि ठेव रकमेसाठी',
    accountHolder: 'खातेदाराचे नाव',
    accountNumber: 'बँक खाते क्रमांक',
    ifscCode: 'IFSC कोड',
    upiId: 'UPI आयडी (GooglePay / PhonePe)',

    planTitle: 'सदस्यत्व योजना निवडा',
    planSubtitle: 'लीड्स आणि व्हेरिफाइड बॅज मिळवण्यासाठी योजना निवडा',
    silverPlan: 'सिल्व्हर प्लॅन',
    goldPlan: 'गोल्ड व्हेरिफाइड',
    premiumPlan: 'प्रीमियम व्हीआयपी पार्टनर',
    popularBadge: 'लोकप्रिय',
    perYear: '/ वर्ष',
    proceedToPayment: 'पेमेंट करण्यासाठी पुढे चला',

    paymentTitle: 'सदस्यत्व पेमेंट',
    membershipFee: 'योजना सदस्यत्व शुल्क',
    gstAmount: 'GST (18%)',
    totalPayable: 'एकूण देय रक्कम',
    payNow: 'Razorpay द्वारे आता पेमेंट करा',
    processingPayment: 'रेझरपे सह सुरक्षित कनेक्शन करत आहे...',
    paymentSuccess: 'पेमेंट यशस्वीरीत्या प्राप्त झाले!',

    kycCompletedTitle: 'केवायसी यशस्वीरीत्या सबमिट झाले',
    congratulations: 'अभिनंदन!',
    docsSubmitted: 'तुमची कागदपत्रे सबमिट झाली आहेत.',
    profileUnderReview: 'तुमचे प्रोफाइल WTGCA द्वारे पुनरावलोकनाखाली आहे.',
    approvalShortly: 'तुम्हाला लवकरच मान्यता मिळेल.',
    continueToDashboard: 'कंत्राटदार डॅशबोर्डवर जा',
  },
};
