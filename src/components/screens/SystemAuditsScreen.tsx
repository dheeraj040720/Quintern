import React, { useState } from 'react';
import { AUDIT_LOGS } from '../../data/mockData';

interface SystemAuditsScreenProps {
  searchQuery: string;
}

export const SystemAuditsScreen: React.FC<SystemAuditsScreenProps> = ({ searchQuery }) => {
  const [severity, setSeverity] = useState('All');

  const filtered = AUDIT_LOGS.filter((log) => {
    const matchesSev = severity === 'All' || log.severity === severity;
    const matchesSearch =
      !searchQuery ||
      log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.actor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSev && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">System Audits</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Immutable security, SSO, and data access event logs.
          </p>
        </div>
        <div className="flex gap-2">
          {['All', 'Info', 'Warning', 'Critical'].map((s) => (
            <button
              key={s}
              onClick={() => setSeverity(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                severity === s ? 'bg-[#0f172a] text-white' : 'bg-white border border-[#e2e8f0] text-[#475569]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#e2e8f0] rounded-xl overflow-hidden shadow-xs">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#f8fafc] border-b border-[#e2e8f0] text-[11px] font-bold text-[#64748b] uppercase">
              <th className="py-3 px-4">Timestamp</th>
              <th className="py-3 px-4">Actor</th>
              <th className="py-3 px-4">Action</th>
              <th className="py-3 px-4">Resource</th>
              <th className="py-3 px-4">Severity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f1f5f9]">
            {filtered.map((log) => (
              <tr key={log.id} className="hover:bg-[#f8fafc]">
                <td className="py-3 px-4 text-[#64748b] font-mono text-[11px]">{log.timestamp}</td>
                <td className="py-3 px-4 font-medium text-[#0f172a]">{log.actor}</td>
                <td className="py-3 px-4 font-mono text-[11px] text-[#1d4ed8]">{log.action}</td>
                <td className="py-3 px-4 text-[#475569]">{log.resource}</td>
                <td className="py-3 px-4">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      log.severity === 'Critical'
                        ? 'bg-red-50 text-red-700'
                        : log.severity === 'Warning'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {log.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
