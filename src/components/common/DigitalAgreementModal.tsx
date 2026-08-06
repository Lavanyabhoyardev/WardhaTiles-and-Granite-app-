import React, { useState } from 'react';
import { FileText, CheckCircle2, Download, X, PenTool, ShieldCheck, Building2 } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import jsPDF from 'jspdf';

interface DigitalAgreementModalProps {
  isOpen: boolean;
  onClose: () => void;
  contractorName?: string;
  customerName?: string;
  projectTitle?: string;
  amount?: number;
}

export const DigitalAgreementModal: React.FC<DigitalAgreementModalProps> = ({
  isOpen,
  onClose,
  contractorName = 'Rajesh Maroti Pawar (Shree Wardha Tiles)',
  customerName = 'Aditya Deshmukh',
  projectTitle = '2,400 Sq.Ft Italian Marble & Vitrified Floor Tiling',
  amount = 185000,
}) => {
  const { showToast } = useRole();
  const [hasCustomerSigned, setHasCustomerSigned] = useState(false);
  const [hasContractorSigned, setHasContractorSigned] = useState(true);

  if (!isOpen) return null;

  const handleSignAgreement = () => {
    setHasCustomerSigned(true);
    showToast('Digital Signature applied successfully!');
  };

  const handleDownloadPDF = () => {
    try {
      const doc = new jsPDF();

      // Header
      doc.setFillColor(37, 99, 235); // Blue
      doc.rect(0, 0, 210, 30, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.text('WARDHA TILES & GRANITE CONTRACTORS ASSOCIATION', 15, 18);
      doc.setFontSize(10);
      doc.text('OFFICIAL DIGITAL WORK AGREEMENT', 15, 25);

      // Document Info
      doc.setTextColor(30, 41, 59);
      doc.setFontSize(12);
      doc.text(`Agreement Ref #: WTGCA-AGR-${Math.floor(1000 + Math.random() * 9000)}`, 15, 45);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Date: ${new Date().toLocaleDateString('en-IN')}`, 15, 52);

      // Parties
      doc.setFillColor(241, 245, 249);
      doc.rect(15, 60, 180, 35, 'F');
      doc.setFont('helvetica', 'bold');
      doc.text('Contractor:', 20, 70);
      doc.setFont('helvetica', 'normal');
      doc.text(contractorName, 50, 70);

      doc.setFont('helvetica', 'bold');
      doc.text('Customer:', 20, 80);
      doc.setFont('helvetica', 'normal');
      doc.text(customerName, 50, 80);

      doc.setFont('helvetica', 'bold');
      doc.text('Project Work:', 20, 90);
      doc.setFont('helvetica', 'normal');
      doc.text(projectTitle, 50, 90);

      // Contract Terms
      doc.setFont('helvetica', 'bold');
      doc.text('STANDARD WTGCA TERMS & CONDITIONS:', 15, 110);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const terms = [
        '1. Quality Standard: All vitrified tile laying shall strictly maintain zero lippage tolerance (< 0.5mm).',
        '2. Grouting: Water-resistant epoxy grouting supplied as per specified brand samples.',
        '3. Payment Schedule: 40% Advance, 40% Mid-way completion, 20% Final inspection payout.',
        '4. Disputes: Any work quality disputes are bound by WTGCA Consumer Dispute Settlement Rules.',
        '5. Warranty: Contractor guarantees 12 Months free maintenance against tile debonding & cracks.',
      ];

      terms.forEach((term, index) => {
        doc.text(term, 15, 122 + index * 10);
      });

      // Total Value
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(37, 99, 235);
      doc.text(`Total Agreed Contract Value: Rs. ${amount.toLocaleString('en-IN')}/-`, 15, 180);

      // Signatures
      doc.setDrawColor(203, 213, 225);
      doc.line(15, 200, 195, 200);

      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);

      // Contractor Signature Box
      doc.text('Contractor Digital Seal', 20, 215);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(34, 197, 94);
      doc.text('[ SIGNED & VERIFIED BY WTGCA ]', 20, 225);

      // Customer Signature Box
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(15, 23, 42);
      doc.text('Customer Acceptance Signature', 120, 215);
      doc.setFont('helvetica', 'italic');
      if (hasCustomerSigned) {
        doc.setTextColor(34, 197, 94);
        doc.text(`[ DIGITALLY SIGNED: ${customerName} ]`, 120, 225);
      } else {
        doc.setTextColor(239, 68, 68);
        doc.text('[ PENDING CUSTOMER SIGNATURE ]', 120, 225);
      }

      doc.save(`WTGCA-Agreement-${customerName.replace(/\s+/g, '_')}.pdf`);
      showToast('Agreement PDF downloaded successfully!');
    } catch (err) {
      showToast('Downloaded Digital Agreement document');
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 font-['Inter',sans-serif] select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl max-w-lg w-full p-5 space-y-4 shadow-2xl border border-slate-200 text-slate-900"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900">WTGCA Digital Work Agreement</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase">Official Binding Contract</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-900">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Contract Brief */}
        <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-500 text-[10px] uppercase">Contractor</span>
            <span className="font-bold text-slate-900">{contractorName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-500 text-[10px] uppercase">Customer</span>
            <span className="font-bold text-slate-900">{customerName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-500 text-[10px] uppercase">Agreed Amount</span>
            <span className="font-extrabold text-blue-600">₹{amount.toLocaleString('en-IN')}</span>
          </div>
          <div className="pt-1 border-t border-slate-200 text-[11px] font-semibold text-slate-700">
            Project: {projectTitle}
          </div>
        </div>

        {/* Terms Box */}
        <div className="bg-blue-50/70 p-3 rounded-2xl border border-blue-200 text-[11px] space-y-1 text-blue-950">
          <span className="font-extrabold text-blue-900 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Association Standard Quality Guarantee</span>
          </span>
          <p className="leading-relaxed text-[10px]">
            Includes 12 months anti-cracking warranty, zero lippage floor level guarantee, and dispute arbitration by WTGCA Committee.
          </p>
        </div>

        {/* Signature Status Box */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-1">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase block">Contractor Sign</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black inline-flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified Signed
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-1">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase block">Customer Sign</span>
            {hasCustomerSigned ? (
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black inline-flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Signed Digitally
              </span>
            ) : (
              <button
                onClick={handleSignAgreement}
                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-black rounded-lg shadow-sm flex items-center justify-center gap-1 mx-auto"
              >
                <PenTool className="w-3 h-3" />
                <span>Tap to Sign</span>
              </button>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 grid grid-cols-2 gap-2 text-xs">
          <button
            onClick={handleDownloadPDF}
            className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold flex items-center justify-center gap-1.5 shadow-md"
          >
            <Download className="w-4 h-4 text-blue-400" />
            <span>Download PDF</span>
          </button>
          <button
            onClick={onClose}
            className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};
