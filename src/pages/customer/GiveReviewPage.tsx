import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Camera,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  UploadCloud,
  ShieldCheck,
  Building2,
  Calendar,
  X,
  Sparkles
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { ReviewReason } from '../../types';

const REASON_OPTIONS: ReviewReason[] = [
  'Poor Work Quality',
  'Delay in Completion',
  'Overcharging',
  'Misbehaviour',
  'Fraud',
  'Other',
];

export const GiveReviewPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { contractors, projects, addReview, submittedReviews, showToast } = useRole();

  // Try to find project or contractor info from state/params
  const projectState = location.state as { contractorId?: string; projectId?: string; projectName?: string } | null;
  const project = projects.find((p) => p.id === (projectId || projectState?.projectId)) || projects[0];
  const contractor = contractors.find((c) => c.id === (project.contractorId || projectState?.contractorId)) || contractors[0];

  const targetProjectId = project.id || 'p1';
  const targetProjectName = project.title || 'Granite & Marble Installation';
  const targetCompletionDate = project.completionDate || 'July 2026';

  const isAlreadySubmitted = submittedReviews[targetProjectId];

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [selectedReason, setSelectedReason] = useState<ReviewReason | ''>('');
  const [comment, setComment] = useState<string>('');
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
  ]);
  const [isSuccess, setIsSuccess] = useState<boolean>(isAlreadySubmitted);

  const isReasonMandatory = rating === 1 || rating === 2;

  const handlePhotoSimulate = () => {
    const sampleImages = [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    ];
    const nextImg = sampleImages[uploadedPhotos.length % sampleImages.length];
    setUploadedPhotos((prev) => [...prev, nextImg]);
    showToast('Photo added to review!');
  };

  const removePhoto = (index: number) => {
    setUploadedPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isReasonMandatory && !selectedReason) {
      showToast('Please select a mandatory reason for 1 or 2 star ratings.');
      return;
    }

    if (!comment.trim()) {
      showToast('Please enter your review experience comment.');
      return;
    }

    addReview({
      contractorId: contractor.id,
      contractorPhoto: contractor.photo,
      contractorName: contractor.businessName,
      projectId: targetProjectId,
      projectName: targetProjectName,
      completedDate: targetCompletionDate,
      customerName: 'Aditya Deshmukh',
      rating,
      reason: selectedReason ? (selectedReason as ReviewReason) : undefined,
      comment: comment.trim(),
      photos: uploadedPhotos,
    });

    setIsSuccess(true);
  };

  return (
    <div className="space-y-4 pb-20 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Top Header Navigation */}
      <div className="flex items-center gap-3 pt-1">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl font-black text-slate-900 tracking-tight">Rate Contractor</h1>
          <p className="text-xs text-slate-500 font-medium">WTGCA Customer Quality Verification</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isSuccess ? (
          /* BEAUTIFUL SUCCESS SCREEN */
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-6 bg-white rounded-3xl border border-slate-200 shadow-lg text-center space-y-5 my-4"
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-green-400 text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1.5">
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase px-3 py-1 rounded-full border border-emerald-300">
                Verified Review Submitted
              </span>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight pt-2">
                Thank You for Your Review!
              </h2>
              <p className="text-xs text-slate-600 max-w-xs mx-auto leading-relaxed">
                Your rating helps maintain high standards for granite & tile craftsmanship in Wardha District.
              </p>
            </div>

            {/* SUMMARY CARD OF SUBMITTED REVIEW */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-2 text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={contractor.photo}
                  alt={contractor.name}
                  className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-300"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{contractor.businessName}</h4>
                  <p className="text-[10px] text-slate-500">{targetProjectName}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 pt-1 text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
                  />
                ))}
                <span className="text-xs font-black text-slate-800 ml-1.5">{rating}.0 / 5.0</span>
              </div>

              {selectedReason && (
                <div className="text-[11px] text-rose-700 bg-rose-50 p-2 rounded-lg border border-rose-200 font-bold">
                  Flagged Issue: {selectedReason}
                </div>
              )}

              {comment && <p className="text-[11px] text-slate-700 italic">"{comment}"</p>}
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={() => navigate(`/customer/contractor/${contractor.id}`)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl shadow-md transition-transform active:scale-95"
              >
                View Updated Contractor Profile
              </button>
              <button
                onClick={() => navigate('/customer/inquiries')}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-2xl transition-colors"
              >
                Back to My Projects
              </button>
            </div>
          </motion.div>
        ) : (
          /* REVIEW SUBMISSION FORM SCREEN */
          <motion.form
            key="review-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {/* CONTRACTOR & PROJECT HEADER CARD */}
            <div className="glass-card bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-4 rounded-3xl shadow-xl space-y-3 relative overflow-hidden border border-slate-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="flex items-center gap-3">
                <img
                  src={contractor.photo}
                  alt={contractor.name}
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-amber-400/80 shadow-md shrink-0"
                />
                <div className="space-y-1 min-w-0">
                  <div className="inline-flex items-center gap-1 bg-amber-400/20 text-amber-300 text-[9px] font-black px-2 py-0.5 rounded border border-amber-400/40">
                    <ShieldCheck className="w-3 h-3 text-amber-400" />
                    Verified Mason
                  </div>
                  <h3 className="text-base font-black truncate">{contractor.businessName}</h3>
                  <p className="text-[11px] text-slate-300 font-medium truncate">{contractor.name}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 gap-2 text-[11px]">
                <div>
                  <span className="text-slate-400 font-semibold block uppercase text-[9px]">Project Name</span>
                  <span className="font-bold text-slate-100 truncate block">{targetProjectName}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold block uppercase text-[9px]">Completed Date</span>
                  <span className="font-bold text-amber-300 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {targetCompletionDate}
                  </span>
                </div>
              </div>
            </div>

            {/* RATING SELECTION SECTION */}
            <div className="p-5 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-3 text-center">
              <span className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                Overall Experience Rating
              </span>

              {/* 5-Star Selection */}
              <div className="flex items-center justify-center gap-2 py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    type="button"
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 cursor-pointer focus:outline-none"
                  >
                    <Star
                      className={`w-9 h-9 transition-colors ${
                        star <= (hoverRating || rating)
                          ? 'fill-amber-400 text-amber-400 drop-shadow-md'
                          : 'text-slate-200'
                      }`}
                    />
                  </motion.button>
                ))}
              </div>

              <div className="text-xs font-extrabold text-amber-600">
                {rating === 5 && '🌟 Outstanding Work quality & timing!'}
                {rating === 4 && '👍 Great performance & finishing.'}
                {rating === 3 && '😐 Average experience.'}
                {rating === 2 && '⚠️ Disappointed - Issue faced.'}
                {rating === 1 && '🚨 Poor Work / Major Issue faced!'}
              </div>
            </div>

            {/* MANDATORY REASON SECTION (IF 1 OR 2 STARS) */}
            {isReasonMandatory && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-4 bg-rose-50 rounded-3xl border border-rose-200 space-y-2.5"
              >
                <div className="flex items-center gap-2 text-rose-800 font-black text-xs">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Mandatory Reason Selection (1 & 2 Star Ratings)</span>
                </div>
                <p className="text-[11px] text-rose-700 font-medium">
                  Please specify the main reason for your low rating so WTGCA Ethics Board can take action:
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {REASON_OPTIONS.map((reason) => (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => setSelectedReason(reason)}
                      className={`p-2.5 rounded-2xl text-[11px] font-bold border transition-all text-left flex items-center justify-between ${
                        selectedReason === reason
                          ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                          : 'bg-white text-slate-700 border-rose-200 hover:bg-rose-100/50'
                      }`}
                    >
                      <span>{reason}</span>
                      {selectedReason === reason && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* COMMENT TEXTAREA BOX */}
            <div className="p-4 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-2">
              <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                Detailed Review Comment
              </label>
              <textarea
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share specific details about cut alignment, epoxy grouting finish, timeliness, and behavior..."
                className="w-full p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-slate-800"
              />
            </div>

            {/* OPTIONAL PROJECT PHOTOS UPLOAD */}
            <div className="p-4 bg-white rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-black uppercase tracking-wider text-slate-700 block">
                    Upload Project Photos
                  </label>
                  <span className="text-[10px] text-slate-400 font-medium">Optional work proof images</span>
                </div>
                <button
                  type="button"
                  onClick={handlePhotoSimulate}
                  className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl border border-blue-200 flex items-center gap-1 transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>+ Add Photo</span>
                </button>
              </div>

              {uploadedPhotos.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                  {uploadedPhotos.map((photo, idx) => (
                    <div key={idx} className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-slate-200 group">
                      <img src={photo} alt="Proof" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removePhoto(idx)}
                        className="absolute top-1 right-1 p-0.5 rounded-full bg-black/60 text-white hover:bg-rose-600 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* SUBMIT REVIEW BUTTON */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 hover:from-blue-700 hover:to-indigo-900 text-white font-black text-sm rounded-2xl shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2 transition-transform active:scale-98"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Submit Contractor Review</span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
