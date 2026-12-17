import React, { useState } from 'react';
import { ArrowUpRight, CalendarCheck, CheckCircle2, Globe2, Star, Users } from 'lucide-react';
import type { ScreenId } from '../../types';
import { INITIAL_TASKS, PORTFOLIO_PROJECTS } from '../../data/mockData';

interface DashboardScreenProps {
  onNavigate: (screen: ScreenId) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ onNavigate }) => {
  const [range, setRange] = useState<'7D' | '30D'>('7D');

  const kpis = [
    { label: 'TOTAL PRESENT', value: '142', delta: '↑ 12%', sub: 'vs last week', icon: Users, color: 'text-emerald-600', target: 'attendance' as ScreenId },
    { label: 'AVG ATTENDANCE', value: '96.4%', delta: '↑ 2.1%', sub: 'across 4 offices', icon: CalendarCheck, color: 'text-blue-600', target: 'attendance' as ScreenId },
    { label: 'TASKS COMPLETED', value: '84', delta: '↑ 18%', sub: 'this sprint', icon: CheckCircle2, color: 'text-indigo-600', target: 'tasks' as ScreenId },
    { label: 'COHORT RATING', value: '4.8', delta: '↑ 0.3', sub: 'mentor average', icon: Star, color: 'text-amber-600', target: 'ratings' as ScreenId },
  ];

  const chartPoints =
    range === '7D'
      ? [
          { day: 'Mon', val: 88 },
          { day: 'Tue', val: 92 },
          { day: 'Wed', val: 95 },
          { day: 'Thu', val: 91 },
          { day: 'Fri', val: 97 },
          { day: 'Sat', val: 76 },
          { day: 'Sun', val: 82 },
        ]
      : [
          { day: 'W1', val: 85 },
          { day: 'W2', val: 89 },
          { day: 'W3', val: 93 },
          { day: 'W4', val: 96 },
        ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Operations Dashboard</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Real-time overview of cohort presence, velocity, and mentor evaluations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('ai-assistance')}
            className="px-3.5 py-2 rounded-lg border border-[#c2c6d8] bg-white hover:bg-[#f8fafc] text-xs font-semibold text-[#0f172a] cursor-pointer"
          >
            Ask AI Copilot
          </button>
          <button
            onClick={() => onNavigate('data-export')}
            className="px-3.5 py-2 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-semibold cursor-pointer"
          >
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              onClick={() => onNavigate(kpi.target)}
              className="text-left bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-xs hover:border-[#1d4ed8]/40 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-wider text-[#64748b]">
                  {kpi.label}
                </span>
                <Icon className="w-4 h-4 text-[#64748b] group-hover:text-[#1d4ed8]" />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-[#0f172a]">{kpi.value}</span>
                <span className={`text-xs font-semibold ${kpi.color}`}>{kpi.delta}</span>
              </div>
              <div className="text-[11px] text-[#94a3b8] mt-1">{kpi.sub}</div>
            </button>
          );
        })}
      </div>

      {/* Charts & Geographic Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-[#0f172a]">Weekly Engagement</h2>
              <p className="text-xs text-[#64748b]">Active participation & check-in consistency</p>
            </div>
            <div className="flex bg-[#f1f5f9] p-0.5 rounded-lg">
              {(['7D', '30D'] as const).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                    range === r ? 'bg-white text-[#0f172a] shadow-xs' : 'text-[#64748b]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="h-52 flex items-end gap-4 pt-6 px-2">
            {chartPoints.map((pt) => (
              <div key={pt.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-[#eff4ff] rounded-t-lg relative h-40 flex items-end overflow-hidden">
                  <div
                    className="w-full bg-[#1d4ed8] rounded-t-lg transition-all duration-300"
                    style={{ height: `${pt.val}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-[#64748b]">{pt.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#0f172a]">Deployment Distribution</h2>
              <Globe2 className="w-4 h-4 text-[#1d4ed8]" />
            </div>
            <p className="text-xs text-[#64748b] mb-4">Active interns by hub location</p>
            <div className="space-y-3">
              {[
                { city: 'San Francisco HQ', count: 64, pct: 45 },
                { city: 'New York Hub', count: 38, pct: 27 },
                { city: 'London Office', count: 24, pct: 17 },
                { city: 'Remote Global', count: 16, pct: 11 },
              ].map((hub) => (
                <div key={hub.city}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-[#0f172a]">{hub.city}</span>
                    <span className="text-[#64748b]">{hub.count} ({hub.pct}%)</span>
                  </div>
                  <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden">
                    <div className="h-full bg-[#1d4ed8] rounded-full" style={{ width: `${hub.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => onNavigate('team')}
            className="mt-5 w-full py-2 rounded-lg border border-[#e2e8f0] hover:bg-[#f8fafc] text-xs font-semibold text-[#1d4ed8] flex items-center justify-center gap-1 cursor-pointer"
          >
            View Full Directory <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Row: Recent Tasks & Featured Portfolios */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-[#0f172a]">Priority Tasks</h2>
            <button
              onClick={() => onNavigate('tasks')}
              className="text-xs font-semibold text-[#1d4ed8] hover:underline cursor-pointer"
            >
              Manage all
            </button>
          </div>
          <div className="space-y-2.5">
            {INITIAL_TASKS.slice(0, 4).map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between p-3 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]"
              >
                <div>
                  <div className="text-xs font-semibold text-[#0f172a]">{t.title}</div>
                  <div className="text-[11px] text-[#64748b]">{t.assignee} • Due {t.dueDate}</div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700">
                  {t.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#e2e8f0] rounded-xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-[#0f172a]">Featured Portfolios</h2>
            <button
              onClick={() => onNavigate('portfolio')}
              className="text-xs font-semibold text-[#1d4ed8] hover:underline cursor-pointer"
            >
              Explore
            </button>
          </div>
          <div className="space-y-2.5">
            {PORTFOLIO_PROJECTS.slice(0, 3).map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between p-3 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]"
              >
                <div>
                  <div className="text-xs font-semibold text-[#0f172a]">{p.title}</div>
                  <div className="text-[11px] text-[#64748b]">{p.author} • {p.category}</div>
                </div>
                <span className="text-xs font-bold text-[#1d4ed8]">{p.score}/100</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
