import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Globe,
  CheckCircle2,
  ChevronLeft,
  ArrowRight,
  Camera,
  Upload,
  Building2,
  Phone,
  Lock,
  User,
  MapPin,
  FileCheck,
  CreditCard,
  Sparkles,
  Check,
  Layers,
  CheckCircle,
  Clock,
  Briefcase,
  Image as ImageIcon,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { onboardingTranslations, Language } from '../../data/onboardingTranslations';
import { useRole } from '../../context/RoleContext';

export const ContractorOnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { setRole, showToast, getActiveStandardRates, updateContractorProfile } = useRole();

  // Language state
  const [lang, setLang] = useState<Language>('en');
  const t = onboardingTranslations[lang];

  // Current onboarding step (0 = Language, 1 = Welcome, 2 = Mobile/OTP, ... 10 = KYC Success)
  const [step, setStep] = useState<number>(0);

  // Form State with realistic fake default values
  const [mobile, setMobile] = useState('98221 54321');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  
  const [fullName, setFullName] = useState('Ramesh Sharma');
  const [businessName, setBusinessName] = useState('Ramesh Sharma');
  const [city, setCity] = useState('Wardha');
  const [district, setDistrict] = useState('Wardha');

  const [aadhaarNumber, setAadhaarNumber] = useState('5489 2104 9932');
  const [aadhaarFrontUploaded, setAadhaarFrontUploaded] = useState(true);
  const [aadhaarBackUploaded, setAadhaarBackUploaded] = useState(true);

  const [isCapturingSelfie, setIsCapturingSelfie] = useState(false);
  const [selfieCaptured, setSelfieCaptured] = useState(false);

  const [workType, setWorkType] = useState<string>('Tiles job contract');
  const [experience, setExperience] = useState('5 - 10 Years');
  const [selectedStandardRateId, setSelectedStandardRateId] = useState<string>('rate-1');
  const [serviceArea, setServiceArea] = useState('Wardha City & 25km Radius');

  const activeRates = getActiveStandardRates();

  const [shopPhotoUploaded, setShopPhotoUploaded] = useState(true);
  const [workPhotosUploaded, setWorkPhotosUploaded] = useState(true);
  const [gstUploaded, setGstUploaded] = useState(false);
  const [visitingCardUploaded, setVisitingCardUploaded] = useState(true);

  const [selectedPlan, setSelectedPlan] = useState<'Without Insurance' | 'With Insurance'>('With Insurance');

  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Dynamic calculations for plans & AutoPay
  const annualAmount = selectedPlan === 'With Insurance' ? 10000 : 5000;
  const monthlyAmountStr = (annualAmount / 12).toFixed(2);
  const totalPayable = annualAmount;

  // Total steps for progress bar (Step 1 to 10 correspond to step index 2 to 11)
  const isWizStep = step >= 2 && step <= 11;
  const wizCurrentStep = step >= 2 ? Math.min(step - 1, 10) : 0; // 1 to 10
  const progressPercent = (wizCurrentStep / 10) * 100;

  const handleNext = () => {
    // Step 5 Validation (step === 6 in wizard state)
    if (step === 6) {
      if (!workType) {
        showToast('Please select a primary Work Type.');
        return;
      }
      if (!experience) {
        showToast('Please select your Work Experience.');
        return;
      }
      const validRate = activeRates.find((r) => r.id === selectedStandardRateId);
      if (!validRate) {
        showToast('Please select a valid admin-approved Standard Rate.');
        return;
      }
      if (!serviceArea.trim()) {
        showToast('Please enter your Service Coverage Area.');
        return;
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep((prev) => Math.min(prev + 1, 11));
  };

  const handleBack = () => {
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const handleFinishOnboarding = () => {
    const selectedRate = activeRates.find((r) => r.id === selectedStandardRateId);
    updateContractorProfile({
      name: fullName,
      workType,
      standardRateId: selectedStandardRateId,
      pricePerSqFtMin: selectedRate ? selectedRate.minRate : 40,
      pricePerSqFtMax: selectedRate ? selectedRate.maxRate : 65,
    });
    setRole('contractor');
    showToast('KYC Verification submitted! Welcome to Contractor Dashboard.');
    navigate('/contractor');
  };

  const triggerSelfieCapture = () => {
    setIsCapturingSelfie(true);
    setTimeout(() => {
      setIsCapturingSelfie(false);
      setSelfieCaptured(true);
      showToast('Live selfie captured & face verified successfully!');
    }, 1800);
  };

  const triggerPayment = () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
      showToast('Payment of ₹2,949 successful via Razorpay!');
      setTimeout(() => {
        handleNext(); // Move to KYC Success screen
      }, 800);
    }, 2000);
  };

  return (
    <div className="min-h-full bg-white text-slate-900 font-['Inter',sans-serif] flex flex-col justify-between relative overflow-x-hidden">
      {/* TOP COMPACT HEADER / BAR */}
      <div className="bg-slate-900 text-white px-4 py-3 sticky top-0 z-30 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-2">
          {step > 0 && (
            <button
              onClick={handleBack}
              className="p-1 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition"
              aria-label="Go Back"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-5 h-5 text-blue-400" />
            <span className="text-xs font-black tracking-wider text-slate-100 uppercase">WTGCA KYC</span>
          </div>
        </div>

        {/* Language Selector Indicator */}
        <div className="flex items-center gap-1.5 bg-slate-800 px-2.5 py-1 rounded-full border border-slate-700 text-xs">
          <Globe className="w-3.5 h-3.5 text-amber-400" />
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Language)}
            className="bg-transparent text-amber-300 font-bold focus:outline-none text-[11px] cursor-pointer"
          >
            <option value="en" className="bg-slate-900 text-white">English</option>
            <option value="hi" className="bg-slate-900 text-white">हिन्दी</option>
            <option value="mr" className="bg-slate-900 text-white">मराठी</option>
          </select>
        </div>
      </div>

      {/* STEP PROGRESS INDICATOR BAR FOR STEPS 2 to 11 */}
      {isWizStep && (
        <div className="bg-blue-50 border-b border-blue-100 px-4 py-2.5 z-20 sticky top-[48px]">
          <div className="flex items-center justify-between text-xs font-extrabold text-blue-900 mb-1.5">
            <span>
              {t.step} {wizCurrentStep} {t.of} 10
            </span>
            <span className="text-blue-700 font-bold">{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full bg-blue-200 h-2 rounded-full overflow-hidden">
            <motion.div
              className="bg-blue-600 h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* SCREEN CONTAINER WITH ANIMATED SLIDE */}
      <div className="flex-1 p-4 pb-8 max-w-md mx-auto w-full flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {/* ================= SCREEN 1: LANGUAGE SELECTION ================= */}
          {step === 0 && (
            <motion.div
              key="step-0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 my-auto pt-2"
            >
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-3xl bg-blue-600 text-white flex items-center justify-center mx-auto shadow-xl shadow-blue-500/20">
                  <Globe className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">{t.langTitle}</h1>
                <p className="text-xs text-slate-500 font-medium">{t.langSubtitle}</p>
              </div>

              <div className="space-y-3 pt-2">
                {/* ENGLISH CARD */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLang('en')}
                  className={`p-4 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                    lang === 'en'
                      ? 'border-blue-600 bg-blue-50/70 shadow-md ring-2 ring-blue-600/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🇮🇳</span>
                    <div>
                      <h2 className="text-base font-black text-slate-900">English</h2>
                      <p className="text-xs text-slate-500 font-medium">Default Language</p>
                    </div>
                  </div>
                  {lang === 'en' && <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />}
                </motion.div>

                {/* HINDI CARD */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLang('hi')}
                  className={`p-4 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                    lang === 'hi'
                      ? 'border-blue-600 bg-blue-50/70 shadow-md ring-2 ring-blue-600/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🇮🇳</span>
                    <div>
                      <h2 className="text-base font-black text-slate-900">हिन्दी</h2>
                      <p className="text-xs text-slate-500 font-medium">हिंदी भाषा चुनें</p>
                    </div>
                  </div>
                  {lang === 'hi' && <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />}
                </motion.div>

                {/* MARATHI CARD */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setLang('mr')}
                  className={`p-4 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                    lang === 'mr'
                      ? 'border-blue-600 bg-blue-50/70 shadow-md ring-2 ring-blue-600/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">🇮🇳</span>
                    <div>
                      <h2 className="text-base font-black text-slate-900">मराठी</h2>
                      <p className="text-xs text-slate-500 font-medium">मराठी भाषा निवडा</p>
                    </div>
                  </div>
                  {lang === 'mr' && <CheckCircle2 className="w-6 h-6 text-blue-600 shrink-0" />}
                </motion.div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleNext}
                  className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-98 transition-all"
                >
                  <span>{t.continue}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          )}

          {/* ================= SCREEN 2: WELCOME ================= */}
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 my-auto pt-2 text-center"
            >
              {/* WTGCA Logo Emblem */}
              <div className="space-y-3">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-700 to-indigo-800 text-white flex items-center justify-center mx-auto shadow-2xl shadow-blue-600/30 border-2 border-blue-400/30">
                  <Layers className="w-10 h-10 text-amber-300" />
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[10px] font-black uppercase">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  WTGCA Association
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                  {t.welcomeTitle}
                </h1>
                <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-xs mx-auto">
                  {t.welcomeSubtitle}
                </p>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-200 text-left">
                <div className="flex flex-col items-center text-center gap-1">
                  <ShieldCheck className="w-5 h-5 text-blue-600" />
                  <span className="text-[10px] font-bold text-slate-700 leading-tight">Verified Profile</span>
                </div>
                <div className="flex flex-col items-center text-center gap-1">
                  <Building2 className="w-5 h-5 text-blue-600" />
                  <span className="text-[10px] font-bold text-slate-700 leading-tight">Direct Leads</span>
                </div>
                <div className="flex flex-col items-center text-center gap-1">
                  <Sparkles className="w-5 h-5 text-amber-500" />
                  <span className="text-[10px] font-bold text-slate-700 leading-tight">Gold QR ID</span>
                </div>
              </div>

              {/* Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleNext}
                  className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-98 transition-all"
                >
                  <span>{t.registerBtn}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={handleNext}
                  className="w-full py-3.5 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 transition-all border border-slate-200"
                >
                  {t.loginBtn}
                </button>
              </div>
            </motion.div>
          )}

          {/* ================= SCREEN 3: MOBILE LOGIN & OTP ================= */}
          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6 pt-2"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.mobileTitle}</h1>
                <p className="text-xs text-slate-500">{t.mobileSubtitle}</p>
              </div>

              {/* Mobile Input Card */}
              <div className="p-4 rounded-2xl bg-white border-2 border-slate-200 space-y-4 shadow-sm">
                <div>
                  <label className="block text-xs font-black text-slate-700 mb-1.5 uppercase tracking-wider">
                    {t.enterMobile}
                  </label>
                  <div className="flex items-center border-2 border-slate-300 rounded-xl px-3 py-3 focus-within:border-blue-600 bg-slate-50">
                    <span className="text-sm font-black text-slate-500 mr-2 border-r pr-2 border-slate-300">🇮🇳 +91</span>
                    <input
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="98221 54321"
                      className="w-full bg-transparent font-black text-base text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>

                {!otpSent ? (
                  <button
                    onClick={() => {
                      setOtpSent(true);
                      setOtp('123456');
                      showToast('OTP sent to ' + mobile + '. Test OTP: 123456');
                    }}
                    className="w-full py-3.5 rounded-xl bg-blue-600 text-white font-extrabold text-sm shadow-md flex items-center justify-center gap-2 hover:bg-blue-700"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{t.sendOtp}</span>
                  </button>
                ) : (
                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200 flex items-center justify-between text-xs">
                      <span className="text-amber-800 font-semibold">{t.fakeOtpNotice} <strong className="font-black text-slate-900">123456</strong></span>
                      <button
                        onClick={() => setOtp('123456')}
                        className="px-2 py-1 rounded bg-amber-500 text-white text-[10px] font-black"
                      >
                        {t.autoFillOtp}
                      </button>
                    </div>

                    <div>
                      <label className="block text-xs font-black text-slate-700 mb-1.5 uppercase tracking-wider">
                        {t.enterOtp}
                      </label>
                      <div className="flex items-center border-2 border-blue-500 rounded-xl px-3 py-3 bg-white">
                        <Lock className="w-4 h-4 text-blue-600 mr-2" />
                        <input
                          type="text"
                          maxLength={6}
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          placeholder="123456"
                          className="w-full bg-transparent font-black text-lg text-slate-900 tracking-widest focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {otpSent && (
                <button
                  onClick={handleNext}
                  className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all"
                >
                  <span>{t.verifyAndContinue}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          )}

          {/* ================= SCREEN 4: BASIC DETAILS ================= */}
          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 pt-2"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.basicTitle}</h1>
                <p className="text-xs text-slate-500">{t.basicSubtitle}</p>
              </div>

              <div className="space-y-3.5 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.fullName}</label>
                  <div className="flex items-center bg-white border border-slate-300 rounded-xl px-3 py-2.5">
                    <User className="w-4 h-4 text-slate-400 mr-2" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ramesh Sharma"
                      className="w-full bg-transparent font-bold text-sm text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Business Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.businessName}</label>
                  <div className="flex items-center bg-white border border-slate-300 rounded-xl px-3 py-2.5">
                    <Building2 className="w-4 h-4 text-slate-400 mr-2" />
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Sharma Tiles & Granite Works"
                      className="w-full bg-transparent font-bold text-sm text-slate-900 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.mobileNumber}</label>
                  <div className="flex items-center bg-slate-100 border border-slate-300 rounded-xl px-3 py-2.5 text-slate-600">
                    <Phone className="w-4 h-4 text-slate-400 mr-2" />
                    <input
                      type="text"
                      disabled
                      value={mobile}
                      className="w-full bg-transparent font-bold text-sm text-slate-600 focus:outline-none cursor-not-allowed"
                    />
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                </div>

                {/* City & District */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.city}</label>
                    <div className="flex items-center bg-white border border-slate-300 rounded-xl px-3 py-2.5">
                      <MapPin className="w-4 h-4 text-slate-400 mr-1.5" />
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Wardha"
                        className="w-full bg-transparent font-bold text-sm text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">{t.district}</label>
                    <div className="flex items-center bg-white border border-slate-300 rounded-xl px-3 py-2.5">
                      <input
                        type="text"
                        value={district}
                        onChange={(e) => setDistrict(e.target.value)}
                        placeholder="Wardha"
                        className="w-full bg-transparent font-bold text-sm text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all"
              >
                <span>{t.nextStep}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* ================= SCREEN 5: AADHAAR VERIFICATION ================= */}
          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 pt-2"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.aadhaarTitle}</h1>
                <p className="text-xs text-slate-500">{t.aadhaarSubtitle}</p>
              </div>

              {/* Aadhaar Card Header Visual */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-950 text-white shadow-lg space-y-3 relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-amber-400" />
                    <span className="text-xs font-black text-amber-300 tracking-wider">Aadhaar Govt ID Card</span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                    DIGILOCKER
                  </span>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">{t.enterAadhaar}</label>
                  <input
                    type="text"
                    value={aadhaarNumber}
                    onChange={(e) => setAadhaarNumber(e.target.value)}
                    placeholder="5489 2104 9932"
                    className="w-full bg-slate-800/80 border border-slate-700 rounded-xl px-3 py-2 text-base font-black text-amber-300 tracking-wider focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Upload Boxes */}
              <div className="space-y-3">
                {/* Aadhaar Front */}
                <div
                  onClick={() => setAadhaarFrontUploaded(!aadhaarFrontUploaded)}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                    aadhaarFrontUploaded
                      ? 'border-emerald-500 bg-emerald-50/60'
                      : 'border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                      aadhaarFrontUploaded ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">{t.uploadAadhaarFront}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {aadhaarFrontUploaded ? t.uploadedSuccess + ' (aadhaar_front.jpg)' : t.tapToUpload}
                      </p>
                    </div>
                  </div>
                  {aadhaarFrontUploaded ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <Upload className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </div>

                {/* Aadhaar Back */}
                <div
                  onClick={() => setAadhaarBackUploaded(!aadhaarBackUploaded)}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                    aadhaarBackUploaded
                      ? 'border-emerald-500 bg-emerald-50/60'
                      : 'border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                      aadhaarBackUploaded ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                    }`}>
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">{t.uploadAadhaarBack}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {aadhaarBackUploaded ? t.uploadedSuccess + ' (aadhaar_back.jpg)' : t.tapToUpload}
                      </p>
                    </div>
                  </div>
                  {aadhaarBackUploaded ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  ) : (
                    <Upload className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all"
              >
                <span>{t.continue}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* ================= SCREEN 6: LIVE SELFIE VERIFICATION ================= */}
          {step === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 pt-2 text-center"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.selfieTitle}</h1>
                <p className="text-xs text-slate-500">{t.selfieSubtitle}</p>
              </div>

              {/* Viewfinder Mock Container */}
              <div className="w-48 h-56 mx-auto rounded-3xl bg-slate-900 border-4 border-blue-500/80 shadow-2xl relative overflow-hidden flex items-center justify-center text-white">
                {isCapturingSelfie ? (
                  <div className="space-y-2">
                    <div className="w-12 h-12 rounded-full border-4 border-blue-400 border-t-transparent animate-spin mx-auto" />
                    <p className="text-xs font-bold text-blue-300">Analyzing Face...</p>
                  </div>
                ) : selfieCaptured ? (
                  <div className="space-y-2 p-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <span className="text-xs font-black text-emerald-400 block">{t.verificationSuccessful}</span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-28 h-36 rounded-full border-2 border-dashed border-blue-400/70 mx-auto flex items-center justify-center bg-blue-500/10">
                      <User className="w-16 h-16 text-blue-300/60" />
                    </div>
                    <span className="text-[10px] text-blue-200 font-medium block">Align face inside oval</span>
                  </div>
                )}
              </div>

              {/* Guidelines Card */}
              <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-200 text-left space-y-2">
                <h4 className="text-xs font-black text-blue-900">{t.instructionHeader}</h4>
                <ul className="text-xs text-blue-800 space-y-1 font-medium">
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> {t.inst1}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> {t.inst2}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-blue-600">✓</span> {t.inst3}
                  </li>
                </ul>
              </div>

              {/* Capture Button */}
              {!selfieCaptured ? (
                <button
                  onClick={triggerSelfieCapture}
                  disabled={isCapturingSelfie}
                  className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50"
                >
                  <Camera className="w-5 h-5" />
                  <span>{t.captureSelfie}</span>
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="w-full py-4 rounded-2xl bg-emerald-600 text-white font-extrabold text-base shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all"
                >
                  <span>{t.continue}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          )}

          {/* ================= SCREEN 7: BUSINESS DETAILS & CATEGORIES ================= */}
          {step === 6 && (
            <motion.div
              key="step-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 pt-2"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">Business & Work Details</h1>
                <p className="text-xs text-slate-500">Select your primary masonry work categories and rates</p>
              </div>

              {/* Work Type Select Dropdown */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-slate-800 uppercase tracking-wider">
                  SELECT WORK TYPE
                </label>
                <select
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-3 text-xs font-bold text-slate-900 focus:outline-none focus:border-blue-600 shadow-xs"
                >
                  <option value="Tiles job contract">Tiles job contract</option>
                  <option value="Tiles job Marble">Tiles job Marble</option>
                  <option value="Tiles job Grantite">Tiles job Grantite</option>
                </select>
              </div>

              {/* Experience & Admin-Controlled Standard Rate */}
              <div className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Work Experience (Years)</label>
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none"
                  >
                    <option value="1 - 3 Years">1 - 3 Years (शुरुआती)</option>
                    <option value="3 - 5 Years">3 - 5 Years (अनुभवी)</option>
                    <option value="5 - 10 Years">5 - 10 Years (मास्टर कारिगर)</option>
                    <option value="10+ Years">10+ Years (वरिष्ठ ठेकेदार)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Standard Rate (₹ / sq.ft.)
                  </label>
                  <select
                    value={selectedStandardRateId}
                    onChange={(e) => setSelectedStandardRateId(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none"
                  >
                    {activeRates.length > 0 ? (
                      activeRates.map((rate) => (
                        <option key={rate.id} value={rate.id}>
                          ₹{rate.minRate} - ₹{rate.maxRate} / {rate.unit}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>
                        No active standard rates available
                      </option>
                    )}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">{t.serviceArea}</label>
                  <input
                    type="text"
                    value={serviceArea}
                    onChange={(e) => setServiceArea(e.target.value)}
                    placeholder="e.g. Wardha City & 25km Radius"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:outline-none"
                  />
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all"
              >
                <span>{t.continue}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* ================= SCREEN 8: UPLOAD PORTFOLIO & DOCUMENTS ================= */}
          {step === 7 && (
            <motion.div
              key="step-7"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 pt-2"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.docsTitle}</h1>
                <p className="text-xs text-slate-500">{t.docsSubtitle}</p>
              </div>

              <div className="space-y-3">
                {/* Upload Shop Photo */}
                <div
                  onClick={() => setShopPhotoUploaded(!shopPhotoUploaded)}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                    shopPhotoUploaded
                      ? 'border-blue-600 bg-blue-50/70'
                      : 'border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">{t.uploadShopPhoto}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {shopPhotoUploaded ? 'shop_front_wardha.jpg' : t.tapToUpload}
                      </p>
                    </div>
                  </div>
                  {shopPhotoUploaded ? (
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                  ) : (
                    <Upload className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </div>

                {/* Upload Work Photos */}
                <div
                  onClick={() => setWorkPhotosUploaded(!workPhotosUploaded)}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                    workPhotosUploaded
                      ? 'border-blue-600 bg-blue-50/70'
                      : 'border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">{t.uploadWorkPhotos}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {workPhotosUploaded ? '3 Site Photos Uploaded (Granite Flooring)' : t.tapToUpload}
                      </p>
                    </div>
                  </div>
                  {workPhotosUploaded ? (
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                  ) : (
                    <Upload className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </div>

                {/* Upload Visiting Card */}
                <div
                  onClick={() => setVisitingCardUploaded(!visitingCardUploaded)}
                  className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                    visitingCardUploaded
                      ? 'border-blue-600 bg-blue-50/70'
                      : 'border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold">
                      <CreditCard className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900">{t.uploadVisitingCard}</h4>
                      <p className="text-[11px] text-slate-500 font-medium">
                        {visitingCardUploaded ? 'visiting_card_sharma.png' : t.tapToUpload}
                      </p>
                    </div>
                  </div>
                  {visitingCardUploaded ? (
                    <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
                  ) : (
                    <Upload className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all"
              >
                <span>{t.continue}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* ================= SCREEN 8: SELECT MEMBERSHIP PLAN ================= */}
          {step === 8 && (
            <motion.div
              key="step-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 pt-2"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">Select Membership Plan</h1>
                <p className="text-xs text-slate-500">Choose a membership level to unlock leads & badge</p>
              </div>

              <div className="space-y-3">
                {/* Plan 1 — Without Insurance */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPlan('Without Insurance')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all relative ${
                    selectedPlan === 'Without Insurance'
                      ? 'border-blue-600 bg-blue-50/70 shadow-md ring-2 ring-blue-600/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-black text-slate-900">Without Insurance</h3>
                      <p className="text-xs text-slate-500 font-medium">Basic Membership Without Insurance</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-lg font-black text-slate-900">₹5,000</span>
                      <span className="text-[10px] text-slate-500 font-bold block">/ year</span>
                    </div>
                  </div>
                  <ul className="mt-3 pt-3 border-t border-slate-200/80 text-xs text-slate-700 space-y-1.5 font-medium">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>WTGCA Verified Membership</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>Customer Lead Access</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      <span>Standard Membership Benefits</span>
                    </li>
                  </ul>
                  {selectedPlan === 'Without Insurance' && (
                    <div className="absolute top-3 right-3 text-blue-600">
                      <CheckCircle2 className="w-5 h-5 fill-blue-600 text-white" />
                    </div>
                  )}
                </motion.div>

                {/* Plan 2 — With Insurance (Recommended) */}
                <motion.div
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPlan('With Insurance')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all relative ${
                    selectedPlan === 'With Insurance'
                      ? 'border-amber-500 bg-amber-50/70 shadow-lg ring-2 ring-amber-500/30'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="absolute -top-3 right-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow">
                    RECOMMENDED
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-black text-slate-900 flex items-center gap-1.5">
                        With Insurance
                        <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
                      </h3>
                      <p className="text-xs text-amber-950 font-bold">Membership With Insurance Coverage</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-lg font-black text-slate-900">₹10,000</span>
                      <span className="text-[10px] text-slate-500 font-bold block">/ year</span>
                    </div>
                  </div>
                  <ul className="mt-3 pt-3 border-t border-amber-200/80 text-xs text-slate-800 space-y-1.5 font-medium">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>WTGCA Verified Membership</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>Customer Lead Access</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span className="font-bold text-amber-900">Insurance Coverage</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>Premium Membership Benefits</span>
                    </li>
                  </ul>
                  {selectedPlan === 'With Insurance' && (
                    <div className="absolute top-3 right-3 text-amber-600">
                      <CheckCircle2 className="w-5 h-5 fill-amber-500 text-slate-950" />
                    </div>
                  )}
                </motion.div>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-98 transition-all"
              >
                <span>Proceed to Payment</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* ================= SCREEN 9: SET UP AUTOPAY ================= */}
          {step === 9 && (
            <motion.div
              key="step-9"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 pt-2"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">Set Up AutoPay</h1>
                <p className="text-xs text-slate-500">
                  Your annual membership fee will be collected through monthly AutoPay installments.
                </p>
              </div>

              {/* Monthly AutoPay Display Card */}
              <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white p-5 rounded-2xl shadow-xl text-center space-y-2 border border-blue-500/30">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-wider border border-blue-400/30">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  Monthly AutoPay Installment
                </div>

                <div className="pt-1">
                  <span className="text-3xl font-black tracking-tight text-white font-mono">
                    ₹{monthlyAmountStr}
                  </span>
                  <span className="text-xs font-bold text-blue-200 block">per month</span>
                </div>

                <p className="text-xs text-blue-100/90 font-medium leading-relaxed max-w-xs mx-auto pt-1 border-t border-blue-800/80">
                  Your membership fee of <strong className="text-white font-extrabold">₹{annualAmount.toLocaleString('en-IN')}/year</strong> will be collected through monthly AutoPay installments of <strong className="text-amber-300 font-black">₹{monthlyAmountStr}</strong>.
                </p>
              </div>

              {/* AutoPay Summary Breakdown Card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3 shadow-sm">
                <div className="flex items-center justify-between pb-2.5 border-b border-slate-200">
                  <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Selected Plan</span>
                  <span className="text-xs font-black text-slate-900 flex items-center gap-1 bg-white px-2.5 py-1 rounded-full border border-slate-200 shadow-xs">
                    {selectedPlan === 'With Insurance' && <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />}
                    {selectedPlan}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Insurance Status</span>
                  <span className={`font-extrabold ${selectedPlan === 'With Insurance' ? 'text-emerald-700' : 'text-slate-700'}`}>
                    {selectedPlan === 'With Insurance' ? 'Included (Covered)' : 'Not Included'}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Annual Fee</span>
                  <span className="font-bold text-slate-900">₹{annualAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Monthly AutoPay</span>
                  <span className="font-extrabold text-blue-600">₹{monthlyAmountStr}/month</span>
                </div>

                <div className="flex items-center justify-between text-xs font-medium text-slate-600">
                  <span>Billing Cycle</span>
                  <span className="font-bold text-slate-900">Monthly × 12</span>
                </div>

                <div className="flex items-center justify-between text-sm font-black text-slate-900 pt-2.5 border-t border-slate-200">
                  <span>Total</span>
                  <span className="text-blue-700 font-mono">₹{annualAmount.toLocaleString('en-IN')}/year</span>
                </div>
              </div>

              {/* Trust Badge */}
              <div className="bg-blue-50/80 p-3 rounded-xl border border-blue-200 text-xs text-blue-900 font-semibold flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                <span>Secured e-NACH / UPI AutoPay authorization via Razorpay Banking</span>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-98 transition-all"
              >
                <span>Confirm & Set Up AutoPay</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}

          {/* ================= SCREEN 10: PAYMENT CHECKOUT ================= */}
          {step === 10 && (
            <motion.div
              key="step-10"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-5 pt-2"
            >
              <div className="space-y-1">
                <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.paymentTitle}</h1>
                <p className="text-xs text-slate-500">Secure Indian Banking Gateway (Razorpay)</p>
              </div>

              {/* Razorpay Receipt Box */}
              <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xl space-y-4 border border-blue-500/30">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-blue-400" />
                    <span className="text-xs font-black text-slate-200">Razorpay Secured</span>
                  </div>
                  <span className="text-[10px] font-extrabold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full">
                    {selectedPlan.toUpperCase()} PLAN
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-300 font-medium">
                    <span>{t.membershipFee}</span>
                    <span className="font-bold text-white">
                      ₹{annualAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-300 font-medium">
                    <span>Monthly AutoPay Installment</span>
                    <span className="font-bold text-blue-300">
                      ₹{monthlyAmountStr}/month
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-black text-amber-300 pt-2 border-t border-slate-800">
                    <span>{t.totalPayable}</span>
                    <span className="text-base font-mono">
                      ₹{totalPayable.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider">
                  Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold text-slate-800">
                  <div className="p-3 bg-blue-50 border-2 border-blue-600 rounded-xl text-blue-900 flex flex-col items-center gap-1 shadow-sm">
                    <span className="text-base">📱</span>
                    <span>UPI Pay</span>
                  </div>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl flex flex-col items-center gap-1 text-slate-600">
                    <span className="text-base">💳</span>
                    <span>Debit Card</span>
                  </div>
                  <div className="p-3 bg-white border border-slate-200 rounded-xl flex flex-col items-center gap-1 text-slate-600">
                    <span className="text-base">🏦</span>
                    <span>Net Banking</span>
                  </div>
                </div>
              </div>

              {/* Pay Now Action */}
              <button
                onClick={triggerPayment}
                disabled={isPaying}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 transition-all disabled:opacity-50"
              >
                {isPaying ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                    <span>{t.processingPayment}</span>
                  </div>
                ) : (
                  <>
                    <span>
                      {t.payNow} (₹{totalPayable.toLocaleString('en-IN')})
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </motion.div>
          )}

          {/* ================= SCREEN 11: KYC SUCCESS ================= */}
          {step === 11 && (
            <motion.div
              key="step-11"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6 my-auto pt-2 text-center"
            >
              {/* Success Badge */}
              <div className="w-24 h-24 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-2xl shadow-emerald-500/40 relative">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                >
                  <CheckCircle2 className="w-14 h-14" />
                </motion.div>
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase rounded-full tracking-wider border border-emerald-300">
                  {t.kycCompletedTitle}
                </span>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                  {t.congratulations}
                </h1>
                <p className="text-xs text-slate-600 font-semibold leading-relaxed max-w-xs mx-auto">
                  {t.docsSubmitted} <br />
                  {t.profileUnderReview} <br />
                  <span className="text-blue-600 font-bold">{t.approvalShortly}</span>
                </p>
              </div>

              {/* ID Box */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-1.5">
                <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
                  WTGCA Registration ID
                </div>
                <div className="text-lg font-black text-slate-900 font-mono tracking-wider">
                  #WTGCA-2026-8849
                </div>
                <div className="text-[11px] text-emerald-700 font-bold flex items-center justify-center gap-1 pt-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Gold Contractor Status Active</span>
                </div>
              </div>

              {/* Final Button to Dashboard */}
              <button
                onClick={handleFinishOnboarding}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-base shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 hover:bg-blue-700 active:scale-98 transition-all"
              >
                <span>{t.continueToDashboard}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
