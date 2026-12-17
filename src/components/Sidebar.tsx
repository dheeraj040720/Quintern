import React from 'react';
import {
  BarChart3,
  Bot,
  Briefcase,
  CalendarCheck,
  CheckSquare,
  Download,
  LayoutDashboard,
  ShieldAlert,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import type { ScreenId } from '../types';

interface SidebarProps {
  activeScreen: ScreenId;
  onSelect: (screen: ScreenId) => void;
}

const NAV_ITEMS: { id: ScreenId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
  { id: 'ratings', label: 'Ratings', icon: Star },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'ai-assistance', label: 'AI Assistance', icon: Bot },
  { id: 'team', label: 'Team', icon: Users },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'system-audits', label: 'System Audits', icon: ShieldAlert },
  { id: 'data-export', label: 'Data Export', icon: Download },
];

export const Sidebar: React.FC<SidebarProps> = ({ activeScreen, onSelect }) => {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-white border-r border-[#c2c6d8] flex flex-col z-30">
      <div className="h-[64px] px-5 flex items-center gap-2.5 border-b border-[#e2e8f0]">
        <div className="w-8 h-8 rounded-lg bg-[#1d4ed8] flex items-center justify-center text-white shadow-sm">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <div className="font-bold text-[15px] text-[#0f172a] leading-tight">Quintern</div>
          <div className="text-[11px] text-[#64748b] leading-tight">Workforce Ops</div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#eff4ff] text-[#1d4ed8] font-semibold'
                  : 'text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#1d4ed8]' : 'text-[#64748b]'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#e2e8f0]">
        <div className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-3">
          <div className="text-xs font-semibold text-[#0f172a]">Q4 Cohort Active</div>
          <div className="text-[11px] text-[#64748b] mt-0.5">142 / 150 interns online</div>
          <div className="w-full h-1.5 bg-[#e2e8f0] rounded-full mt-2 overflow-hidden">
            <div className="h-full bg-[#1d4ed8] rounded-full w-[94%]" />
          </div>
        </div>
      </div>
    </aside>
  );
};
