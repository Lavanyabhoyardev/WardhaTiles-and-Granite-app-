import React, { useState } from 'react';
import { User, Building2, Phone, MapPin, Award, Save, ShieldCheck, FileCheck, Layers } from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { VerifiedBadge } from '../../components/common/VerifiedBadge';

export const ProfileManagerPage: React.FC = () => {
  const { activeContractorId, contractors, updateContractorProfile } = useRole();
  const contractor = contractors.find((c) => c.id === activeContractorId) || contractors[0];

  const [name, setName] = useState(contractor.name);
  const [businessName, setBusinessName] = useState(contractor.businessName);
  const [phone, setPhone] = useState(contractor.phone);
  const [whatsapp, setWhatsapp] = useState(contractor.whatsapp);
  const [email, setEmail] = useState(contractor.email);
  const [area, setArea] = useState(contractor.area);
  const [city, setCity] = useState(contractor.city);
  const [experienceYears, setExperienceYears] = useState(contractor.experienceYears);
  const [priceMin, setPriceMin] = useState(contractor.pricePerSqFtMin);
  const [priceMax, setPriceMax] = useState(contractor.pricePerSqFtMax);
  const [gstNumber, setGstNumber] = useState(contractor.gstNumber);
  const [bio, setBio] = useState(contractor.bio);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateContractorProfile({
      name,
      businessName,
      phone,
      whatsapp,
      email,
      area,
      city,
      experienceYears: Number(experienceYears),
      pricePerSqFtMin: Number(priceMin),
      pricePerSqFtMax: Number(priceMax),
      gstNumber,
      bio,
    });
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl mx-auto">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Contractor Management</span>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Edit Business Profile</h1>
          <p className="text-sm text-slate-500">Update details visible to homeowners on the WTGCA directory.</p>
        </div>
        <VerifiedBadge tier={contractor.badgeTier} size="md" />
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 bg-white border border-slate-200 shadow-xl space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Owner / Craftsman Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Registered Business Name *</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Mobile Phone *</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">WhatsApp Number *</label>
            <input
              type="text"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Primary Area / Landmark</label>
            <input
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">City / Region</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Years of Experience</label>
            <input
              type="number"
              value={experienceYears}
              onChange={(e) => setExperienceYears(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Min Rate (₹/sqft)</label>
            <input
              type="number"
              value={priceMin}
              onChange={(e) => setPriceMin(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Max Rate (₹/sqft)</label>
            <input
              type="number"
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-bold bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">GST Registration Number</label>
          <input
            type="text"
            value={gstNumber}
            onChange={(e) => setGstNumber(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono font-bold"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Business & Craftsmanship Overview</label>
          <textarea
            rows={4}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-slate-300 text-sm font-medium leading-relaxed"
          />
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-blue-500/30 flex items-center gap-2 transition-all"
          >
            <Save className="w-4 h-4" />
            Save Profile Changes
          </button>
        </div>
      </form>
    </div>
  );
};
