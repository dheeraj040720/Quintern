import React, { useState } from 'react';
import { Bell, LogOut, Search } from 'lucide-react';

interface TopBarProps {
  userEmail: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onLogout: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  userEmail,
  searchQuery,
  onSearchChange,
  onLogout,
}) => {
  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <header className="h-[64px] bg-white border-b border-[#c2c6d8] px-8 flex items-center justify-between sticky top-0 z-20">
      <div className="relative w-full max-w-[448px]">
        <Search className="w-4 h-4 text-[#6b7280] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search interns, projects or logs..."
          className="w-full bg-[#eff4ff] border border-[#c2c6d8] rounded-full pl-10 pr-4 py-2 text-[14px] text-[#0f172a] placeholder-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#1d4ed8] focus:bg-white transition-colors"
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <button
            onClick={() => setShowNotifs((v) => !v)}
            className="relative p-2 rounded-full hover:bg-[#f1f5f9] text-[#475569] cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-[#e2e8f0] rounded-xl shadow-lg p-3 z-40">
              <div className="text-xs font-bold text-[#0f172a] mb-2">Notifications</div>
              <div className="space-y-2 text-xs">
                <div className="p-2 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                  <span className="font-semibold">Maya Lin</span> submitted Design System v2 for review.
                </div>
                <div className="p-2 rounded-lg bg-[#f8fafc] border border-[#e2e8f0]">
                  <span className="font-semibold">8 late arrivals</span> flagged in today&apos;s attendance.
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2.5 pl-3 border-l border-[#e2e8f0]">
          <div className="w-8 h-8 rounded-full bg-[#1d4ed8] text-white flex items-center justify-center text-xs font-bold">
            {userEmail.slice(0, 2).toUpperCase()}
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-xs font-semibold text-[#0f172a] leading-tight">
              {userEmail.split('@')[0]}
            </div>
            <div className="text-[11px] text-[#64748b] leading-tight">Operations Admin</div>
          </div>
          <button
            onClick={onLogout}
            className="ml-2 p-1.5 rounded-lg hover:bg-red-50 text-[#64748b] hover:text-red-600 transition-colors cursor-pointer"
            title="Sign Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
