import React from 'react';
import { Layers, ShieldCheck, MapPin, Phone, Mail, Award, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Association Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                <Layers className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-extrabold text-xl text-white tracking-tight">WTGCA</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Wardha Tiles & Granite Contractors Association (WTGCA) is the official regional apex body committed to verifying stonework craftsmen, promoting quality standards, and guaranteeing customer protection across Vidarbha.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="bg-amber-500/10 text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/20 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Govt. Registered Association #WTG/2018/74
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wider uppercase">Platform Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/customer" className="hover:text-blue-400 transition-colors">Customer Home Hub</Link>
              </li>
              <li>
                <Link to="/customer/contractors" className="hover:text-blue-400 transition-colors">Find Verified Contractors</Link>
              </li>
              <li>
                <Link to="/customer/inquiries" className="hover:text-blue-400 transition-colors">Track Submitted Quotes</Link>
              </li>
              <li>
                <Link to="/contractor" className="hover:text-blue-400 transition-colors">Contractor Dashboard</Link>
              </li>
              <li>
                <Link to="/contractor/digital-id" className="hover:text-blue-400 transition-colors">Verify Digital QR ID</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Specialties */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wider uppercase">Masonry Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="hover:text-white transition-colors">Black Galaxy Granite Countertops</li>
              <li className="hover:text-white transition-colors">Vitrified 800x1600mm Floor Tiles</li>
              <li className="hover:text-white transition-colors">Italian Marble Diamond Polish</li>
              <li className="hover:text-white transition-colors">Stain-proof Epoxy Joint Filling</li>
              <li className="hover:text-white transition-colors">Exterior Pavers & Slate Cladding</li>
            </ul>
          </div>

          {/* Col 4: Association Secretariat Office */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wider uppercase">Secretariat Office</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>WTGCA Bhavan, Civil Lines, Near District Court, Wardha - 442001, Maharashtra</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 (07152) 244-890</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>secretary@wtgca-wardha.org</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Wardha Tiles & Granite Contractors Association (WTGCA). All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Trade</span>
            <span>Contractor Disputes Cell</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
