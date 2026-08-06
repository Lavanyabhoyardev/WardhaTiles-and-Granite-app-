import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  FolderPlus,
  MoreVertical,
  Trash2,
  Eye,
  Star,
  Layers,
  MapPin,
  Calendar,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Image as ImageIcon,
} from 'lucide-react';
import { useRole } from '../../context/RoleContext';
import { ProjectFormModal } from '../../components/contractor/ProjectFormModal';
import { Project } from '../../types';
import { getTranslation } from '../../utils/appTranslations';

export const ProjectsManagerPage: React.FC = () => {
  const { projects, deleteProject, activeContractorId, contractors, appLanguage } = useRole();
  const t = getTranslation(appLanguage);
  const contractor = contractors.find((c) => c.id === activeContractorId) || contractors[0];

  const contractorProjects = projects.filter((p) => p.contractorId === activeContractorId || p.contractorId === 'c1');

  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const filteredProjects = contractorProjects.filter((p) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Completed') return p.status === 'Completed' || !p.status;
    if (activeFilter === 'Ongoing') return p.status === 'Ongoing';
    if (activeFilter === 'Featured') return p.status === 'Featured' || p.estimatedCost > 120000;
    if (activeFilter === 'Recently Added') return true;
    return true;
  });

  return (
    <div className="space-y-4 pb-20 font-['Inter',sans-serif] relative select-none">
      {/* HEADER SECTION */}
      <div className="flex items-start justify-between pt-1">
        <div className="space-y-0.5">
          <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.projectsPortfolio}</h1>
          <p className="text-xs text-slate-500 font-medium">
            {t.projectsSub}
          </p>
        </div>

        {/* Top App Bar Floating Icon (+) */}
        <button
          onClick={() => setIsFormOpen(true)}
          className="p-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-md shadow-blue-500/20 shrink-0 transition-transform active:scale-95"
          title="Add New Project"
        >
          <Plus className="w-5 h-5 font-black" />
        </button>
      </div>

      {/* TOP SUMMARY CARDS (3 Stats) */}
      <div className="grid grid-cols-3 gap-2">
        <div className="p-2.5 bg-white rounded-2xl border border-slate-200 shadow-sm text-center space-y-0.5">
          <div className="w-7 h-7 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <p className="text-base font-black text-slate-900">{contractorProjects.length}</p>
          <span className="text-[9px] text-slate-400 font-bold uppercase block">Completed</span>
        </div>

        <div className="p-2.5 bg-white rounded-2xl border border-slate-200 shadow-sm text-center space-y-0.5">
          <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <TrendingUp className="w-3.5 h-3.5" />
          </div>
          <p className="text-base font-black text-slate-900">1,240</p>
          <span className="text-[9px] text-slate-400 font-bold uppercase block">Profile Views</span>
        </div>

        <div className="p-2.5 bg-white rounded-2xl border border-slate-200 shadow-sm text-center space-y-0.5">
          <div className="w-7 h-7 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center mx-auto">
            <Star className="w-3.5 h-3.5 fill-amber-500" />
          </div>
          <p className="text-base font-black text-slate-900">{contractor.rating}★</p>
          <span className="text-[9px] text-slate-400 font-bold uppercase block">{contractor.reviewCount} Reviews</span>
        </div>
      </div>

      {/* HORIZONTAL FILTERS */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {[t.filterAll, t.filterCompleted, t.filterOngoing, t.filterFeatured, t.filterRecent].map((filter, i) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(['All','Completed','Ongoing','Featured','Recently Added'][i])}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold shrink-0 transition-all ${
              activeFilter === ['All','Completed','Ongoing','Featured','Recently Added'][i]
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* PORTFOLIO MASONRY GRID (2 Columns) */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-2 gap-2.5">
          <AnimatePresence>
            {filteredProjects.map((proj) => {
              const status = proj.status || (proj.estimatedCost > 120000 ? 'Featured' : 'Completed');
              return (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition-all group relative"
                >
                  {/* Large Project Image with Status Pill & Menu */}
                  <div className="relative h-28 overflow-hidden bg-slate-900 shrink-0 cursor-pointer" onClick={() => setPreviewProject(proj)}>
                    <img
                      src={proj.mainImage}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                    {/* Status Pill Badge */}
                    <span
                      className={`absolute top-2 left-2 text-[8px] font-black uppercase px-2 py-0.5 rounded-md backdrop-blur-md text-white ${
                        status === 'Featured'
                          ? 'bg-amber-500/90'
                          : status === 'Ongoing'
                          ? 'bg-blue-600/90'
                          : 'bg-emerald-600/90'
                      }`}
                    >
                      {status}
                    </span>

                    {/* Options Menu Button (⋮) */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMenuId(activeMenuId === proj.id ? null : proj.id);
                      }}
                      className="absolute top-2 right-2 p-1 rounded-lg bg-black/40 text-white backdrop-blur-md hover:bg-black/60 transition-colors"
                    >
                      <MoreVertical className="w-3.5 h-3.5" />
                    </button>

                    {/* Dropdown Options Popup */}
                    {activeMenuId === proj.id && (
                      <div className="absolute top-8 right-2 bg-slate-900 text-white rounded-xl shadow-xl border border-slate-700 py-1 px-1 z-30 w-28 text-[10px] font-bold space-y-0.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setPreviewProject(proj);
                            setActiveMenuId(null);
                          }}
                          className="w-full text-left px-2 py-1 hover:bg-slate-800 rounded-lg flex items-center gap-1.5"
                        >
                          <Eye className="w-3 h-3 text-blue-400" />
                          <span>View Full</span>
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteProject(proj.id);
                            setActiveMenuId(null);
                          }}
                          className="w-full text-left px-2 py-1 hover:bg-rose-950/60 text-rose-400 rounded-lg flex items-center gap-1.5"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}

                    {/* Price Range / Cost Overlay */}
                    <div className="absolute bottom-1.5 left-2 right-2 text-white flex justify-between items-end">
                      <span className="text-[10px] font-black text-amber-300">
                        ₹{(proj.estimatedCost / 100000).toFixed(1)} Lakhs
                      </span>
                      <span className="text-[8px] text-slate-300 font-semibold">{proj.areaSqFt} Sq.Ft</span>
                    </div>
                  </div>

                  {/* Project Info Bottom */}
                  <div className="p-2 space-y-1 bg-white">
                    <h3 className="text-[11px] font-black text-slate-900 truncate leading-tight">{proj.title}</h3>

                    <div className="flex items-center justify-between text-[9px] text-slate-500 font-medium">
                      <span className="truncate max-w-[80px]">{proj.location}</span>
                      <span className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-bold text-[8px]">{proj.clientType}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        /* BEAUTIFUL EMPTY STATE */
        <div className="p-8 bg-white rounded-3xl border border-slate-200 text-center space-y-3 shadow-sm my-4">
          <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto border border-blue-100 shadow-inner">
            <FolderPlus className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900">{t.noProjects}</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed pt-1">
              {t.noProjectsSub}
            </p>
          </div>
          <button
            onClick={() => setIsFormOpen(true)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl shadow-md inline-flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <Plus className="w-4 h-4 font-black" />
            <span>{t.addProject}</span>
          </button>
        </div>
      )}

      {/* FLOATING ACTION BUTTON (FAB) IN BOTTOM-RIGHT CORNER */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsFormOpen(true)}
        className="fixed bottom-14 right-6 z-40 p-3.5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-full shadow-[0_8px_25px_rgba(37,99,235,0.4)] border border-blue-400 flex items-center gap-2 font-black text-xs"
      >
        <Plus className="w-5 h-5" />
        <span className="hidden sm:inline">Add Project</span>
      </motion.button>

      {/* Add Project Modal Form */}
      <ProjectFormModal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />

      {/* Full Preview Modal */}
      {previewProject && (
        <div
          onClick={() => setPreviewProject(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="bg-white rounded-3xl overflow-hidden max-w-xs w-full shadow-2xl text-slate-900 p-4 space-y-3" onClick={(e) => e.stopPropagation()}>
            <img src={previewProject.mainImage} alt={previewProject.title} className="w-full h-44 object-cover rounded-2xl" />
            <div className="space-y-1">
              <span className="text-[10px] font-extrabold text-blue-600 uppercase">{previewProject.category} • {previewProject.areaSqFt} Sq.Ft</span>
              <h2 className="text-sm font-black text-slate-900">{previewProject.title}</h2>
              <p className="text-xs text-slate-500 font-medium">{previewProject.description}</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl flex justify-between items-center text-xs font-bold text-slate-700">
              <span>Location: {previewProject.location}</span>
              <span className="text-blue-700">Est. ₹{previewProject.estimatedCost.toLocaleString('en-IN')}</span>
            </div>
            <button
              onClick={() => setPreviewProject(null)}
              className="w-full py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
