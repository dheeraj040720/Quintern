import React, { useState } from 'react';
import { Bot, Send, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const SUGGESTIONS = [
  'Summarize today’s attendance anomalies',
  'Who are the top-rated interns in Q4?',
  'Draft a weekly mentor check-in reminder',
];

export const AiAssistanceScreen: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      role: 'assistant',
      text: 'Hello! I am the Quintern Workforce Copilot. Ask me about cohort attendance, mentor ratings, task velocity, or drafting operational updates.',
    },
  ]);
  const [input, setInput] = useState('');

  const replyFor = (q: string): string => {
    const lower = q.toLowerCase();
    if (lower.includes('attendance') || lower.includes('anomal')) {
      return 'Today we have 142 interns present (96.4%), 8 late arrivals (Liam O’Connor at 09:24 AM, Noah Patel at 09:18 AM), and 1 excused leave (Ethan Brooks).';
    }
    if (lower.includes('top') || lower.includes('rat')) {
      return 'Top-rated interns in Q4: Maya Lin (4.9/5, Design), Aarav Sharma (4.8/5, Engineering), and Chloe Kim (4.8/5, Design).';
    }
    if (lower.includes('draft') || lower.includes('reminder')) {
      return 'Draft: "Hi Mentors — Please submit your Q4 Sprint 3 ratings by Friday 5 PM in the Quintern Ratings tab. Thanks for supporting our cohort!"';
    }
    return `Based on live Quintern data: 142 interns are active today, 84 sprint tasks are completed, and average cohort rating is 4.8/5. Let me know if you want a department breakdown.`;
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: Message = { id: `u-${Date.now()}`, role: 'user', text: trimmed };
    const botMsg: Message = { id: `a-${Date.now() + 1}`, role: 'assistant', text: replyFor(trimmed) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[#0f172a]">AI Assistance</h1>
        <p className="text-sm text-[#64748b] mt-0.5">
          Interactive workforce copilot connected to live cohort metrics.
        </p>
      </div>

      <div className="bg-white border border-[#e2e8f0] rounded-2xl shadow-xs flex flex-col h-[560px] overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#e2e8f0] flex items-center gap-2 bg-[#f8fafc]">
          <Bot className="w-4 h-4 text-[#1d4ed8]" />
          <span className="text-xs font-bold text-[#0f172a]">Quintern Copilot</span>
          <span className="ml-auto text-[11px] text-emerald-600 font-semibold">● Online</span>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#1d4ed8] text-white'
                    : 'bg-[#f1f5f9] text-[#0f172a]'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 py-2 border-t border-[#f1f5f9] flex flex-wrap gap-2">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => sendMessage(s)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#eff4ff] text-[#1d4ed8] text-[11px] font-medium hover:bg-blue-100 cursor-pointer"
            >
              <Sparkles className="w-3 h-3" /> {s}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="p-4 border-t border-[#e2e8f0] flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Quintern Copilot anything..."
            className="flex-1 h-10 px-4 rounded-xl border border-[#c2c6d8] text-xs focus:outline-none focus:ring-2 focus:ring-[#1d4ed8]"
          />
          <button
            type="submit"
            className="px-4 h-10 rounded-xl bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> Send
          </button>
        </form>
      </div>
    </div>
  );
};
