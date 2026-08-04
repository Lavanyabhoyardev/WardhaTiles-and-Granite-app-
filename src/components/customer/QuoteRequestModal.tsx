import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, Send, CheckCircle2, ShieldCheck, MapPin, IndianRupee } from 'lucide-react';
import { Contractor } from '../../types';
import { useRole } from '../../context/RoleContext';
import categoriesData from '../../data/categories.json';

interface QuoteRequestModalProps {
  contractor: Contractor | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteRequestModal: React.FC<QuoteRequestModalProps> = ({
  contractor,
  isOpen,
  onClose,
}) => {
  const { addLead } = useRole();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoriesData[0].name);
  const [areaSqFt, setAreaSqFt] = useState<number>(1200);
  const [location, setLocation] = useState('Civil Lines, Wardha');
  const [message, setMessage] = useState('');

  if (!isOpen || !contractor) return null;

  // Calculate instant estimated price range
  const minEstimatedCost = areaSqFt * contractor.pricePerSqFtMin;
  const maxEstimatedCost = areaSqFt * contractor.pricePerSqFtMax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) {
      alert('Please provide your name and phone number.');
      return;
    }

    addLead({
      contractorId: contractor.id,
      customerName,
      customerPhone,
      customerEmail: customerEmail || `${customerName.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
      projectCategory: selectedCategory,
      areaSqFt: Number(areaSqFt),
      budget: Math.round((minEstimatedCost + maxEstimatedCost) / 2),
      location,
      message: message || `Quote request for ${areaSqFt} sq.ft of ${selectedCategory} work in ${location}.`,
    });

    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                <Calculator className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-blue-200 tracking-wider uppercase">
                  WTGCA Direct Quotation Request
                </span>
                <h3 className="text-xl font-bold">{contractor.businessName}</h3>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
            {/* Live Instant Cost Calculator Card */}
            <div className="p-4 bg-blue-50/80 rounded-2xl border border-blue-100 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-blue-900">
                <span>Instant Estimator Preview:</span>
                <span className="text-slate-500 font-normal">Based on ₹{contractor.pricePerSqFtMin}-{contractor.pricePerSqFtMax}/sqft</span>
              </div>
              <div className="flex items-baseline justify-between pt-1">
                <span className="text-xs text-slate-600 font-medium">Estimated Work Range:</span>
                <span className="text-lg font-extrabold text-blue-700">
                  ₹{minEstimatedCost.toLocaleString('en-IN')} - ₹{maxEstimatedCost.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Inputs */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Masonry / Stonework Type *
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none bg-slate-50"
              >
                {categoriesData.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Approx. Area (Sq.Ft) *
                </label>
                <input
                  type="number"
                  min="50"
                  max="50000"
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Project Location (Wardha Area) *
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Civil Lines, Sevagram"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="+91 98230 00000"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Additional Requirements / Notes (Optional)
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Mention specific stone brand, epoxy color, or timeline..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Disclaimer */}
            <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>WTGCA Guarantee: No spam. Direct connection with verified contractor.</span>
            </div>

            {/* Buttons */}
            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30 transition-all flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Quote Request
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
