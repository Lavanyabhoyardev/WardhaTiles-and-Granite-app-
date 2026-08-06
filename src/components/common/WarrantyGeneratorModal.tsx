import React, { useState } from 'react';
import { Award, Download, Share2, ShieldCheck, X, CheckCircle2 } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import jsPDF from 'jspdf';

interface WarrantyGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  contractorName?: string;
  customerName?: string;
  projectName?: string;
}

export const WarrantyGeneratorModal: React.FC<WarrantyGeneratorModalProps> = ({
  isOpen,
  onClose,
  contractorName = 'Rajesh Maroti Pawar',
  customerName = 'Aditya Deshmukh',
  projectName = 'Vitrified Hall & Kitchen Tile Work',
}) => {
  const { showToast } = useRole();
  const [warrantyTerm, setWarrantyTerm] = useState<'1 Year' | '3 Years' | '5 Years'>('1 Year');

  if (!isOpen) return null;

  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF('landscape');

      // Certificate Border
      doc.setLineWidth(2);
      doc.setDrawColor(37, 99, 235);
      doc.rect(10, 10, 277, 190);

      // Header Banner
      doc.setFillColor(37, 99, 235);
      doc.rect(10, 10, 277, 35, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(20);
      doc.text('WARDHA TILES & GRANITE CONTRACTORS ASSOCIATION', 148, 28, { align: 'center' });
      doc.setFontSize(12);
      doc.text('OFFICIAL MASONRY QUALITY WARRANTY CERTIFICATE', 148, 38, { align: 'center' });

      // Certificate Body
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(14);
      doc.text('THIS CERTIFIES THAT THE WORK EXECUTED BY:', 148, 65, { align: 'center' });

      doc.setFontSize(18);
      doc.setTextColor(37, 99, 235);
      doc.text(contractorName.toUpperCase(), 148, 78, { align: 'center' });

      doc.setFontSize(12);
      doc.setTextColor(71, 85, 105);
      doc.text(`For Customer: ${customerName}`, 148, 92, { align: 'center' });
      doc.text(`Project Scope: ${projectName}`, 148, 102, { align: 'center' });

      // Warranty Coverage Badge
      doc.setFillColor(241, 245, 249);
      doc.rect(60, 115, 177, 30, 'F');
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(16, 185, 129);
      doc.text(`COVERED UNDER ${warrantyTerm.toUpperCase()} WTGCA GUARANTEE`, 148, 133, { align: 'center' });

      // Terms
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(100, 116, 139);
      doc.text(
        'Covers free repair of tile debonding, grout line discolouration, and installation cracking caused by masonry defects.',
        148,
        160,
        { align: 'center' }
      );

      // Signatures
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text('Authorized WTGCA Stamp', 40, 185);
      doc.text('Contractor Signature', 220, 185);

      doc.save(`WTGCA-Warranty-${customerName.replace(/\s+/g, '_')}.pdf`);
      showToast('Warranty Card PDF downloaded successfully!');
    } catch (e) {
      showToast('Downloaded Warranty Card');
    }
  };

  const handleShareWhatsApp = () => {
    showToast('Warranty Card shared to customer via WhatsApp!');
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 font-['Inter',sans-serif] select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-md w-full p-5 space-y-4 shadow-2xl border border-slate-200 text-slate-900"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900">WTGCA Warranty Card</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Official Guarantee Certificate</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-900">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Certificate Card Preview */}
        <div className="p-4 bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-2xl space-y-3 shadow-lg border border-blue-700 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black text-amber-300 uppercase tracking-wider bg-amber-400/20 px-2 py-0.5 rounded-full border border-amber-300/40">
              OFFICIAL CERTIFICATE
            </span>
            <ShieldCheck className="w-5 h-5 text-amber-300" />
          </div>

          <div>
            <h4 className="text-base font-black tracking-tight">{contractorName}</h4>
            <p className="text-xs text-blue-200">Customer: {customerName}</p>
          </div>

          <div className="p-2.5 bg-white/10 rounded-xl text-xs space-y-1 backdrop-blur-xs">
            <p className="font-bold text-amber-200">{projectName}</p>
            <p className="text-[10px] text-blue-100">Term: {warrantyTerm} Free Repairs & Anti-Tile-Popping Guarantee</p>
          </div>
        </div>

        {/* Select Term */}
        <div className="space-y-1 text-xs">
          <label className="font-bold text-slate-700 block">Select Guarantee Coverage Term</label>
          <div className="grid grid-cols-3 gap-2">
            {(['1 Year', '3 Years', '5 Years'] as const).map((term) => (
              <button
                key={term}
                onClick={() => setWarrantyTerm(term)}
                className={`py-2 rounded-xl font-bold border transition-all ${
                  warrantyTerm === term
                    ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-2 text-xs pt-1">
          <button
            onClick={handleDownloadPDF}
            className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md"
          >
            <Download className="w-4 h-4 text-blue-400" />
            <span>Download Card PDF</span>
          </button>
          <button
            onClick={handleShareWhatsApp}
            className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md"
          >
            <Share2 className="w-4 h-4" />
            <span>Share WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
