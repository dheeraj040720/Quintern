import React, { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { INITIAL_ATTENDANCE, INITIAL_RATINGS, INITIAL_TASKS, TEAM_MEMBERS } from '../../data/mockData';

export const DataExportScreen: React.FC = () => {
  const [dataset, setDataset] = useState<'attendance' | 'team' | 'tasks' | 'ratings'>('attendance');
  const [format, setFormat] = useState<'JSON' | 'CSV'>('CSV');
  const [exported, setExported] = useState(false);

  const handleDownload = () => {
    const dataMap = {
      attendance: INITIAL_ATTENDANCE,
      team: TEAM_MEMBERS,
      tasks: INITIAL_TASKS,
      ratings: INITIAL_RATINGS,
    };
    const rows = dataMap[dataset];
    let content = '';
    let mime = 'application/json';
    if (format === 'JSON') {
      content = JSON.stringify(rows, null, 2);
    } else {
      mime = 'text/csv';
      const headers = Object.keys(rows[0]);
      content = [
        headers.join(','),
        ...rows.map((r) => headers.map((h) => `"${String((r as unknown as Record<string, unknown>)[h])}"`).join(',')),
      ].join('\n');
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quintern-${dataset}.${format.toLowerCase()}`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#0f172a]">Data Export</h1>
        <p className="text-sm text-[#64748b] mt-0.5">
          Generate and download structured workforce datasets for reporting.
        </p>
      </div>

      <div className="bg-white border border-[#e2e8f0] rounded-2xl p-6 shadow-xs space-y-5">
        <div>
          <label className="block text-xs font-bold text-[#0f172a] mb-2">Select Dataset</label>
          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                { id: 'attendance', label: 'Attendance Logs' },
                { id: 'team', label: 'Team Directory' },
                { id: 'tasks', label: 'Sprint Tasks' },
                { id: 'ratings', label: 'Mentor Ratings' },
              ] as const
            ).map((d) => (
              <button
                key={d.id}
                onClick={() => setDataset(d.id)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold cursor-pointer ${
                  dataset === d.id
                    ? 'border-[#1d4ed8] bg-[#eff4ff] text-[#1d4ed8]'
                    : 'border-[#e2e8f0] text-[#475569] hover:bg-[#f8fafc]'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0f172a] mb-2">Export Format</label>
          <div className="flex gap-3">
            {(['CSV', 'JSON'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFormat(f)}
                className={`px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                  format === f
                    ? 'border-[#1d4ed8] bg-[#1d4ed8] text-white'
                    : 'border-[#e2e8f0] text-[#475569]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="w-full py-2.5 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <Download className="w-4 h-4" /> Download {dataset}.{format.toLowerCase()}
        </button>

        {exported && (
          <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
            <CheckCircle2 className="w-4 h-4" /> Exported {dataset}.{format.toLowerCase()} successfully.
          </div>
        )}
      </div>
    </div>
  );
};
