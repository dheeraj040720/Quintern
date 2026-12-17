import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { INITIAL_TASKS } from '../../data/mockData';
import type { TaskItem } from '../../types';

interface TasksScreenProps {
  searchQuery: string;
}

const COLUMNS: TaskItem['status'][] = ['To Do', 'In Progress', 'Review', 'Done'];

export const TasksScreen: React.FC<TasksScreenProps> = ({ searchQuery }) => {
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('Aarav Sharma');
  const [priority, setPriority] = useState<TaskItem['priority']>('Medium');

  const filtered = tasks.filter(
    (t) =>
      !searchQuery ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.assignee.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const cycleStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = COLUMNS.indexOf(t.status);
        return { ...t, status: COLUMNS[(idx + 1) % COLUMNS.length] };
      })
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setTasks([
      {
        id: `TSK-${207 + tasks.length}`,
        title: title.trim(),
        assignee,
        department: 'Engineering',
        priority,
        status: 'To Do',
        dueDate: 'Dec 22',
      },
      ...tasks,
    ]);
    setTitle('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a]">Cohort Tasks</h1>
          <p className="text-sm text-[#64748b] mt-0.5">
            Click any task card to advance its status across sprint stages.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-semibold cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> New Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {COLUMNS.map((col) => {
          const colTasks = filtered.filter((t) => t.status === col);
          return (
            <div key={col} className="bg-[#f1f5f9]/70 border border-[#e2e8f0] rounded-xl p-3 space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-bold text-[#0f172a]">{col}</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white text-[#64748b]">
                  {colTasks.length}
                </span>
              </div>
              <div className="space-y-2.5">
                {colTasks.map((task) => (
                  <button
                    key={task.id}
                    onClick={() => cycleStatus(task.id)}
                    className="w-full text-left bg-white border border-[#e2e8f0] rounded-lg p-3 shadow-xs hover:border-[#1d4ed8] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[10px] font-bold text-[#64748b]">{task.id}</span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          task.priority === 'High'
                            ? 'bg-red-50 text-red-700'
                            : task.priority === 'Medium'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {task.priority}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#0f172a]">{task.title}</div>
                    <div className="text-[11px] text-[#64748b] mt-2">
                      {task.assignee} • {task.dueDate}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <form onSubmit={handleAdd} className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0f172a]">Create Task</h2>
              <button type="button" onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Task Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Review API documentation"
                className="w-full h-9 px-3 rounded-lg border border-[#c2c6d8] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Assignee</label>
              <input
                type="text"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="w-full h-9 px-3 rounded-lg border border-[#c2c6d8] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskItem['priority'])}
                className="w-full h-9 px-3 rounded-lg border border-[#c2c6d8] text-xs"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setShowModal(false)} className="px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-4 py-2 rounded-lg bg-[#1d4ed8] text-white text-xs font-semibold cursor-pointer">
                Create
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
