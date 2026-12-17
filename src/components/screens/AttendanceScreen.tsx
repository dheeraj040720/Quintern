import React, { useState } from 'react';
import { Download, Plus, X } from 'lucide-react';
import { INITIAL_ATTENDANCE } from '../../data/mockData';
import type { AttendanceRecord } from '../../types';

interface AttendanceScreenProps {
  searchQuery: string;
}

export const AttendanceScreen: React.FC<AttendanceScreenProps> = ({ searchQuery }) => {
  const [records, setRecords] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [showModal, setShowModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('Engineering Intern');
  const [newStatus, setNewStatus] = useState<AttendanceRecord['status']>('Present');

  const filtered = records.filter((r) => {
    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
    const matchesSearch =
      !searchQuery ||
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleExport = () => {
    const csv = [
      'ID,Name,Role,Department,CheckIn,Status,Location',
      ...filtered.map((r) => `${r.id},"${r.name}","${r.role}",${r.department},${r.checkIn},${r.status},"${r.location}"`),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quintern-attendance.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const entry: AttendanceRecord = {
      id: `ATT-${108 + records.length}`,
      name: newName.trim(),
      role: newRole,
      department: 'Engineering',
      checkIn: newStatus === 'Absent' ? '—' : '09:00 AM',
      status: newStatus,
      location: newStatus === 'Remote' ? 'Remote' : 'HQ - Floor 2',
    };
    setRecords([entry, ...records]);
    setNewName('');
    setShowModal(false);
  };

  const badgeStyle = (status: AttendanceRecord['status']) => {
    switch (status) {
      case 'Present':
        return 'bg-emerald-50 text-emerald-700';
      case 'Late':
        return 'bg-amber-50 text-amber-700';
      case 'Remote':
        return 'bg-blue-50 text-blue-700';
      case 'Absent':
        return 'bg-red-50 text-red-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Attendance Tracking</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Real-time presence monitoring and operational precision.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#c2c6d8] bg-white hover:bg-[#f8fafc] text-xs font-semibold text-[#0f172a] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Manual Log
          </button>
        </div>
      </div>

      {/* Metrics Strip matching Figma */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#64748b]">TOTAL PRESENT</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#0f172a]">142</span>
            <span className="text-xs font-semibold text-emerald-600">↑12%</span>
          </div>
        </div>
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#64748b]">LATE ARRIVALS</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#0f172a]">08</span>
            <span className="text-xs font-semibold text-amber-600">↓2%</span>
          </div>
        </div>
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#64748b]">REMOTE ACTIVE</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#0f172a]">24</span>
            <span className="text-xs font-semibold text-blue-600">16%</span>
          </div>
        </div>
        <div className="bg-white border border-[#e2e8f0] rounded-xl p-4 shadow-xs">
          <div className="text-[11px] font-bold text-[#64748b]">EXCUSED LEAVE</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-2xl font-bold text-[#0f172a]">04</span>
            <span className="text-xs font-semibold text-[#64748b]">2.6%</span>
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 flex-wrap">
        {['All', 'Present', 'Late', 'Remote', 'Absent'].map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              statusFilter === s
                ? 'bg-[#0f172a] text-white'
                : 'bg-white border border-[#e2e8f0] text-[#475569] hover:bg-[#f8fafc]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border border-[#e2e8f0] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8fafc] border-b border-[#e2e8f0] text-[11px] font-bold text-[#64748b] uppercase">
                <th className="py-3 px-4">Intern</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Check-In</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9] text-xs">
              {filtered.map((row) => (
                <tr key={row.id} className="hover:bg-[#f8fafc]">
                  <td className="py-3 px-4">
                    <div className="font-semibold text-[#0f172a]">{row.name}</div>
                    <div className="text-[11px] text-[#64748b]">{row.role}</div>
                  </td>
                  <td className="py-3 px-4 text-[#475569]">{row.department}</td>
                  <td className="py-3 px-4 font-medium text-[#0f172a]">{row.checkIn}</td>
                  <td className="py-3 px-4 text-[#64748b]">{row.location}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${badgeStyle(row.status)}`}>
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleAddLog}
            className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-[#e2e8f0] space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0f172a]">Manual Attendance Log</h2>
              <button type="button" onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Intern Name</label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Jordan Lee"
                className="w-full h-9 px-3 rounded-lg border border-[#c2c6d8] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Role</label>
              <input
                type="text"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-[#c2c6d8] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Status</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as AttendanceRecord['status'])}
                className="w-full h-9 px-3 rounded-lg border border-[#c2c6d8] text-xs"
              >
                <option value="Present">Present</option>
                <option value="Late">Late</option>
                <option value="Remote">Remote</option>
                <option value="Absent">Absent</option>
              </select>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-3 py-2 rounded-lg border border-[#e2e8f0] text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#1d4ed8] text-white text-xs font-semibold cursor-pointer"
              >
                Save Log
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
