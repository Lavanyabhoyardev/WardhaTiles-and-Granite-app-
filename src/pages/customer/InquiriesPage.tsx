import React from 'react';
import { FileText, Clock, Send, CheckCircle2, Phone, MapPin, Calculator, ShieldCheck } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { Link } from 'react-router-dom';

export const InquiriesPage: React.FC = () => {
  const { leads, contractors } = useRole();

  return (
    <div className="space-y-8 pb-16">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="bg-blue-100 text-blue-800 text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
            Customer Dashboard
          </span>
          <span className="text-xs text-slate-500 font-semibold">{leads.length} Total Quote Inquiries Sent</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">My Sent Quote Requests</h1>
        <p className="text-sm text-slate-600">Track responses and official cost estimates sent by Wardha contractors.</p>
      </div>

      {leads.length > 0 ? (
        <div className="space-y-4">
          {leads.map((lead) => {
            const contractor = contractors.find((c) => c.id === lead.contractorId) || contractors[0];
            return (
              <div key={lead.id} className="glass-card rounded-3xl p-6 bg-white border border-slate-200 shadow-md space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Request ID #{lead.id} • Sent on {lead.date}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{contractor.businessName}</h3>
                  </div>
                  <div>
                    {lead.status === 'pending' && (
                      <span className="bg-amber-100 text-amber-800 text-xs font-extrabold px-3 py-1 rounded-full border border-amber-300 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        Pending Contractor Response
                      </span>
                    )}
                    {lead.status === 'quoted' && (
                      <span className="bg-blue-100 text-blue-800 text-xs font-extrabold px-3 py-1 rounded-full border border-blue-300 flex items-center gap-1">
                        <Send className="w-3.5 h-3.5 text-blue-600" />
                        Estimate Quoted: ₹{lead.quotedAmount?.toLocaleString('en-IN')}
                      </span>
                    )}
                    {lead.status === 'accepted' && (
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Offer Accepted & Scheduled
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 bg-slate-50 rounded-2xl text-xs">
                  <div>
                    <span className="text-slate-400 font-semibold block uppercase text-[10px]">Work Type</span>
                    <span className="font-bold text-slate-800">{lead.projectCategory}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block uppercase text-[10px]">Area Size</span>
                    <span className="font-bold text-slate-800">{lead.areaSqFt} Sq.Ft</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block uppercase text-[10px]">Target Budget</span>
                    <span className="font-bold text-emerald-700">₹{lead.budget.toLocaleString('en-IN')}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-semibold block uppercase text-[10px]">Location</span>
                    <span className="font-bold text-slate-800">{lead.location}</span>
                  </div>
                </div>

                {lead.contractorNotes && (
                  <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100 text-xs space-y-1">
                    <span className="font-bold text-blue-900 block">Contractor Estimate Notes:</span>
                    <p className="text-slate-700">{lead.contractorNotes}</p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 text-xs">
                  <span className="text-slate-500 font-medium">Contractor Direct: {contractor.phone}</span>
                  <Link
                    to={`/customer/contractor/${contractor.id}`}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    View Contractor Profile →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 space-y-4">
          <FileText className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">No quote inquiries sent yet</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Browse our verified contractor directory and request instant custom quotations for your tiling or granite project.
          </p>
          <Link
            to="/customer/contractors"
            className="inline-block px-5 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md"
          >
            Browse Contractors
          </Link>
        </div>
      )}
    </div>
  );
};
