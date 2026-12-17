import React, { useState } from 'react';
import { Plus, Star, X } from 'lucide-react';
import { INITIAL_RATINGS } from '../../data/mockData';
import type { RatingEntry } from '../../types';

interface RatingsScreenProps {
  searchQuery: string;
}

export const RatingsScreen: React.FC<RatingsScreenProps> = ({ searchQuery }) => {
  const [ratings, setRatings] = useState<RatingEntry[]>(INITIAL_RATINGS);
  const [showModal, setShowModal] = useState(false);
  const [intern, setIntern] = useState('');
  const [score, setScore] = useState('4.8');
  const [feedback, setFeedback] = useState('');

  const filtered = ratings.filter(
    (r) =>
      !searchQuery ||
      r.intern.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.reviewer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!intern.trim() || !feedback.trim()) return;
    setRatings([
      {
        id: `RAT-${ratings.length + 1}`,
        intern: intern.trim(),
        reviewer: 'Operations Admin',
        department: 'Engineering',
        score: Math.min(5, Math.max(1, parseFloat(score) || 4.5)),
        feedback: feedback.trim(),
        date: 'Dec 17, 2026',
      },
      ...ratings,
    ]);
    setIntern('');
    setFeedback('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Performance Ratings</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Mentor evaluations, sprint scores, and qualitative feedback.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Evaluation
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#0f172a]">{item.intern}</h3>
                <p className="text-xs text-[#64748b]">{item.department} • Reviewed by {item.reviewer}</p>
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                {item.score.toFixed(1)}
              </div>
            </div>
            <p className="text-xs text-[#334155] mt-3 leading-relaxed">&ldquo;{item.feedback}&rdquo;</p>
            <div className="text-[11px] text-[#94a3b8] mt-3">{item.date}</div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAdd} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0f172a]">New Performance Evaluation</h2>
              <button type="button" onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Intern Name</label>
              <input
                type="text"
                required
                value={intern}
                onChange={(e) => setIntern(e.target.value)}
                placeholder="e.g. Chloe Kim"
                className="w-full h-9 px-3 rounded-lg border border-[#c2c6d8] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Score (1.0 - 5.0)</label>
              <input
                type="number"
                step="0.1"
                min="1"
                max="5"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-[#c2c6d8] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Feedback</label>
              <textarea
                required
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share sprint highlights..."
                className="w-full p-3 rounded-lg border border-[#c2c6d8] text-xs"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowModal(false)} className="px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1d4ed8] text-white text-xs font-semibold cursor-pointer">
                Submit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
