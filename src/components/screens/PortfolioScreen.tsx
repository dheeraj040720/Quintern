import React, { useState } from 'react';
import { Award, ExternalLink, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../../data/mockData';
import type { PortfolioProject } from '../../types';

interface PortfolioScreenProps {
  searchQuery: string;
}

export const PortfolioScreen: React.FC<PortfolioScreenProps> = ({ searchQuery }) => {
  const [category, setCategory] = useState<string>('All');
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  const categories = ['All', 'Product Design', 'Engineering', 'Data Science', 'Operations'];

  const filtered = PORTFOLIO_PROJECTS.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const matchesSearch =
      !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Intern Portfolios</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Capstone deliverables, case studies, and mentor-reviewed work.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                category === cat
                  ? 'bg-[#1d4ed8] text-white'
                  : 'bg-white border border-[#e2e8f0] text-[#475569] hover:bg-[#f8fafc]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((project) => (
          <div
            key={project.id}
            className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#eff4ff] text-[#1d4ed8]">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                  <Award className="w-3.5 h-3.5" /> {project.score}/100
                </span>
              </div>
              <h3 className="text-base font-bold text-[#0f172a]">{project.title}</h3>
              <p className="text-xs text-[#64748b] mt-1.5 leading-relaxed">{project.summary}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#f1f5f9] flex items-center justify-between">
              <div className="text-xs text-[#475569]">
                By <span className="font-semibold text-[#0f172a]">{project.author}</span> • {project.date}
              </div>
              <button
                onClick={() => setSelected(project)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1d4ed8] hover:underline cursor-pointer"
              >
                Inspect <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-[#e2e8f0]">
            <div className="flex items-center justify-between mb-3">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#eff4ff] text-[#1d4ed8]">
                {selected.category}
              </span>
              <button onClick={() => setSelected(null)} className="p-1 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-lg font-bold text-[#0f172a]">{selected.title}</h2>
            <p className="text-xs text-[#64748b] mt-1">
              Author: {selected.author} • Status: {selected.status} • Score: {selected.score}/100
            </p>
            <p className="text-sm text-[#334155] mt-4 leading-relaxed">{selected.summary}</p>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelected(null)}
                className="px-4 py-2 rounded-lg bg-[#1d4ed8] text-white text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
