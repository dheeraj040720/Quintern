import React, { useState } from 'react';

export const AnalyticsScreen: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'30D' | '90D' | '1Y'>('30D');

  const metrics =
    timeframe === '30D'
      ? { velocity: '92%', retention: '98.1%', completion: '89%' }
      : timeframe === '90D'
      ? { velocity: '88%', retention: '96.8%', completion: '85%' }
      : { velocity: '90%', retention: '95.4%', completion: '87%' };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Cohort Analytics</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Longitudinal trends across sprint velocity, retention, and department output.
          </p>
        </div>
        <div className="flex bg-white border border-[#e2e8f0] rounded-lg p-1">
          {(['30D', '90D', '1Y'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                timeframe === tf ? 'bg-[#1d4ed8] text-white' : 'text-[#64748b]'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-5">
          <div className="text-xs font-bold text-[#64748b]">SPRINT VELOCITY</div>
          <div className="text-3xl font-bold text-[#0f172a] mt-2">{metrics.velocity}</div>
          <div className="text-xs text-emerald-600 mt-1">↑ 4.2% vs previous period</div>
        </div>
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-5">
          <div className="text-xs font-bold text-[#64748b]">COHORT RETENTION</div>
          <div className="text-3xl font-bold text-[#0f172a] mt-2">{metrics.retention}</div>
          <div className="text-xs text-blue-600 mt-1">Top quartile benchmark</div>
        </div>
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-5">
          <div className="text-xs font-bold text-[#64748b]">TASK COMPLETION</div>
          <div className="text-3xl font-bold text-[#0f172a] mt-2">{metrics.completion}</div>
          <div className="text-xs text-indigo-600 mt-1">Across 4 departments</div>
        </div>
      </div>

      <div className="bg-white border border-[#e2e8f0] rounded-xl p-6">
        <h2 className="text-sm font-bold text-[#0f172a] mb-4">Department Output ({timeframe})</h2>
        <div className="space-y-4">
          {[
            { name: 'Engineering', pct: 94 },
            { name: 'Product Design', pct: 91 },
            { name: 'Data & Analytics', pct: 86 },
            { name: 'Operations', pct: 82 },
          ].map((d) => (
            <div key={d.name}>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-[#0f172a]">{d.name}</span>
                <span className="text-[#64748b]">{d.pct}%</span>
              </div>
              <div className="w-full h-2.5 bg-[#f1f5f9] rounded-full overflow-hidden">
                <div className="h-full bg-[#1d4ed8] rounded-full" style={{ width: `${d.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
