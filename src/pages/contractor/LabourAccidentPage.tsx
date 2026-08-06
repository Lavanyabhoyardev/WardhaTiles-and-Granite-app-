import React, { useState } from 'react';
import {
  AlertTriangle,
  Plus,
  FileText,
  Clock,
  CheckCircle2,
  Upload,
  Image as ImageIcon,
  Video as VideoIcon,
  X,
  Hospital,
  ShieldAlert,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { AccidentReport } from '../../types';
import { getTranslation } from '../../utils/appTranslations';

export const LabourAccidentPage: React.FC = () => {
  const { accidentReports, addAccidentReport, activeContractorId, contractors, appLanguage } = useRole();
  const t = getTranslation(appLanguage);
  const activeContractor = contractors.find((c) => c.id === activeContractorId) || contractors[0];

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [successReport, setSuccessReport] = useState<AccidentReport | null>(null);

  // Form State
  const [workerName, setWorkerName] = useState('Manoj Kumar Sharma');
  const [workerId, setWorkerId] = useState('WRK-8812');
  const [projectName, setProjectName] = useState('Royal Granite Villa Flooring');
  const [siteLocation, setSiteLocation] = useState('Plot 45, Civil Lines, Wardha');
  const [date, setDate] = useState('2026-08-06');
  const [time, setTime] = useState('10:30 AM');
  const [accidentType, setAccidentType] = useState<'Minor' | 'Major' | 'Fatal'>('Major');
  const [description, setDescription] = useState(
    'Granite slab slipped during 2nd floor staircase installation, injuring right foot.'
  );
  const [hospitalName, setHospitalName] = useState('Kasturba Hospital, Sevagram, Wardha');
  const [policeComplaint, setPoliceComplaint] = useState('POL-WARDHA-2026-9921');
  const [witnessName, setWitnessName] = useState('Rameshwar Yadav (Master Mason)');

  // Dummy Evidence Files
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
  ]);
  const [uploadedVideos, setUploadedVideos] = useState<string[]>([
    'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
  ]);

  const handleAddPhoto = () => {
    if (uploadedPhotos.length >= 5) return;
    const newPhotos = [
      ...uploadedPhotos,
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80',
    ];
    setUploadedPhotos(newPhotos);
  };

  const handleAddVideo = () => {
    if (uploadedVideos.length >= 2) return;
    const newVideos = [
      ...uploadedVideos,
      'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
    ];
    setUploadedVideos(newVideos);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created = addAccidentReport({
      workerName,
      workerId,
      contractorId: activeContractor.id,
      contractorName: `${activeContractor.name} (${activeContractor.businessName})`,
      projectName,
      siteLocation,
      date,
      time,
      accidentType,
      description,
      hospitalName,
      policeComplaint,
      witnessName,
      photos: uploadedPhotos,
      videos: uploadedVideos,
      status: 'Submitted',
      insuranceStatus: 'Active',
      policyNumber: 'WTGCA-INS-884210',
      coverageAmount: 200000,
    });
    setSuccessReport(created);
    setShowCreateForm(false);
  };

  const renderStatusBadge = (status: AccidentReport['status']) => {
    switch (status) {
      case 'Submitted':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">Submitted</span>;
      case 'Under Review':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">Under Review</span>;
      case 'Approved':
      case 'Insurance Processing':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">{status}</span>;
      case 'Closed':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">Closed</span>;
      case 'Rejected':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">Rejected</span>;
    }
  };

  return (
    <div className="space-y-4 pb-6 font-['Inter',sans-serif] text-slate-900 select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h1 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            {t.accidentTitle}
          </h1>
          <p className="text-[11px] text-slate-500 font-medium">{t.accidentSub}</p>
        </div>

        <button
          onClick={() => setShowCreateForm(true)}
          className="py-1.5 px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl flex items-center gap-1 shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{t.reportNewAccident}</span>
        </button>
      </div>

      {/* SCREEN 1: ACCIDENT REPORTS LIST */}
      {!showCreateForm && (
        <div className="space-y-3">
          {accidentReports.map((report) => (
            <div key={report.id} className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-blue-600">{report.referenceNo}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase ${
                      report.accidentType === 'Fatal'
                        ? 'bg-rose-100 text-rose-800'
                        : report.accidentType === 'Major'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {report.accidentType}
                  </span>
                </div>
                {renderStatusBadge(report.status)}
              </div>

              <div>
                <h3 className="text-xs font-bold text-slate-900">{report.workerName} ({report.workerId})</h3>
                <p className="text-[11px] text-slate-500 font-medium">{report.projectName} • {report.siteLocation}</p>
              </div>

              <p className="text-[11px] text-slate-700 bg-slate-50 p-2 rounded-xl border border-slate-100 leading-relaxed italic">
                "{report.description}"
              </p>

              <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                <span>Date: {report.date} ({report.time})</span>
                <span className="font-semibold text-emerald-600">Insurance: ₹{(report.coverageAmount || 200000).toLocaleString('en-IN')} Covered</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SCREEN 2: CREATE ACCIDENT REPORT FORM */}
      {showCreateForm && (
        <form onSubmit={handleSubmit} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3 text-xs">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <h2 className="text-sm font-bold text-slate-900">Create Site Accident Report</h2>
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Worker Name</label>
              <input
                type="text"
                value={workerName}
                onChange={(e) => setWorkerName(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Worker ID / Aadhaar</label>
              <input
                type="text"
                value={workerId}
                onChange={(e) => setWorkerId(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Project Name</label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Site Location</label>
              <input
                type="text"
                value={siteLocation}
                onChange={(e) => setSiteLocation(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 text-[11px]"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Time</label>
              <input
                type="text"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 text-[11px]"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Severity</label>
              <select
                value={accidentType}
                onChange={(e) => setAccidentType(e.target.value as any)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900 text-[11px]"
              >
                <option value="Minor">Minor</option>
                <option value="Major">Major</option>
                <option value="Fatal">Fatal</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Accident Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
              placeholder="Describe accident cause, injuries sustained, and immediate first-aid given..."
              required
            />
          </div>

          {/* Evidence Upload Section */}
          <div className="space-y-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">
              Evidence Upload (Max 5 Photos, 2 Videos)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleAddPhoto}
                className="py-1.5 px-2.5 bg-white border border-slate-300 rounded-lg text-[11px] font-medium text-slate-700 flex items-center gap-1 hover:bg-slate-100"
              >
                <ImageIcon className="w-3.5 h-3.5 text-blue-600" />
                <span>+ Photo ({uploadedPhotos.length}/5)</span>
              </button>

              <button
                type="button"
                onClick={handleAddVideo}
                className="py-1.5 px-2.5 bg-white border border-slate-300 rounded-lg text-[11px] font-medium text-slate-700 flex items-center gap-1 hover:bg-slate-100"
              >
                <VideoIcon className="w-3.5 h-3.5 text-emerald-600" />
                <span>+ Video ({uploadedVideos.length}/2)</span>
              </button>
            </div>

            {/* Uploaded Thumbnails Preview */}
            <div className="flex items-center gap-2 pt-1 overflow-x-auto">
              {uploadedPhotos.map((url, i) => (
                <div key={i} className="relative w-12 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                  <img src={url} alt="Evidence photo" className="w-full h-full object-cover" />
                </div>
              ))}
              {uploadedVideos.map((url, i) => (
                <div key={i} className="relative w-12 h-12 rounded-lg bg-slate-900 text-white flex items-center justify-center border border-slate-200 shrink-0">
                  <VideoIcon className="w-5 h-5 text-amber-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-2">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Hospital / Clinic Name</label>
              <input
                type="text"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Police Complaint (Optional)</label>
                <input
                  type="text"
                  value={policeComplaint}
                  onChange={(e) => setPoliceComplaint(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Witness Name (Optional)</label>
                <input
                  type="text"
                  value={witnessName}
                  onChange={(e) => setWitnessName(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-900"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowCreateForm(false)}
              className="px-3 py-2.5 bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl"
            >
              Save Draft
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs"
            >
              Submit Report
            </button>
          </div>
        </form>
      )}

      {/* SUCCESS SCREEN MODAL */}
      {successReport && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-5 space-y-3 text-center shadow-xl animate-in zoom-in-95">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-base font-bold text-slate-900">Accident Report Submitted Successfully</h3>
              <p className="text-xs text-slate-500 mt-1">The Association Admin & Welfare Officer have been notified.</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-semibold">
              <span className="text-[10px] text-slate-500 uppercase block">Official Reference Number</span>
              <span className="text-sm font-mono font-bold text-blue-600">{successReport.referenceNo}</span>
            </div>

            <button
              onClick={() => setSuccessReport(null)}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl shadow-xs"
            >
              Done & Return to List
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
