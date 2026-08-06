import React, { useState } from 'react';
import { FileText, Clock, Send, CheckCircle2, Star, Building2, ChevronRight, Sparkles } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { Link, useNavigate } from 'react-router-dom';

export const InquiriesPage: React.FC = () => {
  const navigate = useNavigate();
  const { leads, contractors, projects, submittedReviews } = useRole();
  const [activeTab, setActiveTab] = useState<'inquiries' | 'completed'>('inquiries');

  // Customer Completed Projects (from projects data or completed leads)
  const completedProjects = projects.filter((p) => p.status === 'Completed' || p.id === 'p1');

  return (
    <div className="space-y-6 pb-20 font-['Inter',sans-serif]">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="bg-blue-100 text-blue-800 text-xs font-extrabold px-3 py-1 rounded-full border border-blue-200">
            Customer Dashboard
          </span>
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">My Projects & Quotes</h1>
        <p className="text-xs text-slate-600">Track active estimate requests and rate your completed contractor projects.</p>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 p-1 bg-slate-200/80 rounded-2xl">
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'inquiries' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Quote Inquiries ({leads.length})
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'completed' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Completed ({completedProjects.length})
        </button>
      </div>

      {activeTab === 'inquiries' ? (
        leads.length > 0 ? (
          <div className="space-y-4">
            {leads.map((lead) => {
              const contractor = contractors.find((c) => c.id === lead.contractorId) || contractors[0];
              return (
                <div key={lead.id} className="glass-card rounded-3xl p-5 bg-white border border-slate-200 shadow-md space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                        Request ID #{lead.id} • Sent on {lead.date}
                      </span>
                      <h3 className="text-base font-black text-slate-900">{contractor.businessName}</h3>
                    </div>
                    <div>
                      {lead.status === 'pending' && (
                        <span className="bg-amber-100 text-amber-800 text-[11px] font-extrabold px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          Pending Contractor Response
                        </span>
                      )}
                      {lead.status === 'quoted' && (
                        <span className="bg-blue-100 text-blue-800 text-[11px] font-extrabold px-3 py-1 rounded-full border border-blue-300 flex items-center gap-1">
                          <Send className="w-3.5 h-3.5 text-blue-600" />
                          Estimate Quoted: ₹{lead.quotedAmount?.toLocaleString('en-IN')}
                        </span>
                      )}
                      {lead.status === 'accepted' && (
                        <span className="bg-emerald-100 text-emerald-800 text-[11px] font-extrabold px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Offer Accepted & Scheduled
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-2xl text-xs">
                    <div>
                      <span className="text-slate-400 font-semibold block uppercase text-[9px]">Work Type</span>
                      <span className="font-bold text-slate-800">{lead.projectCategory}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-semibold block uppercase text-[9px]">Area Size</span>
                      <span className="font-bold text-slate-800">{lead.areaSqFt} Sq.Ft</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-semibold block uppercase text-[9px]">Target Budget</span>
                      <span className="font-bold text-emerald-700">₹{lead.budget.toLocaleString('en-IN')}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 font-semibold block uppercase text-[9px]">Location</span>
                      <span className="font-bold text-slate-800">{lead.location}</span>
                    </div>
                  </div>

                  {lead.contractorNotes && (
                    <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100 text-xs space-y-1">
                      <span className="font-bold text-blue-900 block">Contractor Estimate Notes:</span>
                      <p className="text-slate-700">{lead.contractorNotes}</p>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1 text-xs">
                    <span className="text-slate-500 font-medium text-[11px]">Contractor: {contractor.phone}</span>
                    <Link
                      to={`/customer/contractor/${contractor.id}`}
                      className="text-blue-600 font-bold hover:underline text-xs flex items-center gap-0.5"
                    >
                      <span>View Profile</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl border border-slate-200 space-y-3">
            <FileText className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="text-base font-bold text-slate-800">No quote inquiries sent yet</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              Browse our verified contractor directory and request instant custom quotations for your tiling or granite project.
            </p>
            <Link
              to="/customer/contractors"
              className="inline-block px-5 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md"
            >
              Browse Contractors
            </Link>
          </div>
        )
      ) : (
        /* COMPLETED PROJECTS LIST FOR REVIEWING */
        <div className="space-y-4">
          {completedProjects.map((proj) => {
            const contractor = contractors.find((c) => c.id === proj.contractorId) || contractors[0];
            const isReviewed = submittedReviews[proj.id];

            return (
              <div key={proj.id} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Project Completed
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">{proj.completionDate}</span>
                </div>

                <div className="flex items-start gap-3">
                  <img
                    src={proj.mainImage}
                    alt={proj.title}
                    className="w-16 h-16 rounded-2xl object-cover ring-1 ring-slate-200 shrink-0"
                  />
                  <div className="space-y-1 min-w-0 flex-1">
                    <h3 className="text-sm font-black text-slate-900 truncate">{proj.title}</h3>
                    <p className="text-xs text-slate-600 font-medium truncate">Contractor: {contractor.businessName}</p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 font-semibold pt-0.5">
                      <span>{proj.location}</span>
                      <span>•</span>
                      <span className="text-emerald-700 font-bold">₹{proj.estimatedCost.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                {/* REVIEW ACTION BUTTON */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to={`/customer/contractor/${contractor.id}`}
                    className="text-xs text-slate-500 hover:text-slate-900 font-bold"
                  >
                    View Details
                  </Link>

                  {isReviewed ? (
                    <button
                      disabled
                      className="px-4 py-2 bg-slate-100 text-slate-400 border border-slate-200 text-xs font-bold rounded-xl cursor-not-allowed flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Review Submitted</span>
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        navigate(`/customer/review/${proj.id}`, {
                          state: {
                            contractorId: contractor.id,
                            projectId: proj.id,
                            projectName: proj.title,
                          },
                        })
                      }
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-transform active:scale-95"
                    >
                      <Star className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
                      <span>Give Review</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

