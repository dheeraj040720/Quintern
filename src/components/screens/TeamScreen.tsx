import React, { useState } from 'react';
import { Mail, Star } from 'lucide-react';
import { TEAM_MEMBERS } from '../../data/mockData';

interface TeamScreenProps {
  searchQuery: string;
}

export const TeamScreen: React.FC<TeamScreenProps> = ({ searchQuery }) => {
  const [dept, setDept] = useState('All');
  const depts = ['All', 'Engineering', 'Design', 'Analytics', 'Operations'];

  const filtered = TEAM_MEMBERS.filter((m) => {
    const matchesDept = dept === 'All' || m.department === dept;
    const matchesSearch =
      !searchQuery ||
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Team Directory</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Active interns, assigned mentors, and department breakdown.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {depts.map((d) => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                dept === d
                  ? 'bg-[#1d4ed8] text-white'
                  : 'bg-white border border-[#e2e8f0] text-[#475569]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((member) => (
          <div key={member.id} className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-xs">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#eff4ff] text-[#1d4ed8] font-bold text-xs flex items-center justify-center">
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0f172a]">{member.name}</div>
                  <div className="text-xs text-[#64748b]">{member.role}</div>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  member.status === 'Active'
                    ? 'bg-emerald-50 text-emerald-700'
                    : member.status === 'Remote'
                    ? 'bg-blue-50 text-blue-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {member.status}
              </span>
            </div>

            <div className="mt-4 pt-3 border-t border-[#f1f5f9] grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-[#94a3b8] block text-[10px]">MENTOR</span>
                <span className="font-medium text-[#0f172a]">{member.mentor}</span>
              </div>
              <div>
                <span className="text-[#94a3b8] block text-[10px]">RATING / ATT.</span>
                <span className="font-medium text-[#0f172a] inline-flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {member.rating} • {member.attendance}%
                </span>
              </div>
            </div>

            <a
              href={`mailto:${member.email}`}
              className="mt-4 w-full py-1.5 rounded-lg border border-[#e2e8f0] hover:bg-[#f8fafc] text-xs font-semibold text-[#475569] flex items-center justify-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" /> {member.email}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
