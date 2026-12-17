import React, { useState } from 'react';
import { Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (email: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@quintern.com');
  const [password, setPassword] = useState('••••••••');
  const [remember, setRemember] = useState(true);
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email.trim() || 'admin@quintern.com');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4">
      <div className="w-full max-w-[1090px] bg-white rounded-2xl shadow-xl border border-[#e2e8f0] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[680px]">
        {/* Left Visual Panel */}
        <div className="md:col-span-7 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#1d4ed8] p-10 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-blue-500/20 blur-3xl pointer-events-none" />
          <div className="absolute -left-20 -bottom-20 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center border border-white/20">
              <Sparkles className="w-5 h-5 text-blue-300" />
            </div>
            <span className="font-bold text-lg tracking-tight">Quintern</span>
          </div>

          <div className="relative z-10 my-auto py-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-blue-200 mb-5">
              <ShieldCheck className="w-3.5 h-3.5" /> Workforce Operations Portal
            </span>
            <h1 className="text-3xl lg:text-4xl font-bold leading-tight mb-4">
              Manage cohorts, attendance, and performance in real time.
            </h1>
            <p className="text-slate-300 text-sm lg:text-base max-w-md leading-relaxed">
              Centralize intern onboarding, daily presence tracking, mentor ratings, and AI-powered operational insights in one unified workspace.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-3 gap-4 pt-6 border-t border-white/15">
            <div>
              <div className="text-2xl font-bold">142</div>
              <div className="text-xs text-slate-300">Active Interns</div>
            </div>
            <div>
              <div className="text-2xl font-bold">96.4%</div>
              <div className="text-xs text-slate-300">Avg Attendance</div>
            </div>
            <div>
              <div className="text-2xl font-bold">4.8/5</div>
              <div className="text-xs text-slate-300">Cohort Rating</div>
            </div>
          </div>
        </div>

        {/* Right Sign-In Form */}
        <div className="md:col-span-5 p-8 lg:p-12 flex flex-col justify-center bg-white">
          <div className="max-w-[340px] w-full mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-[22px] font-bold text-[#1a1a1a]">Quintern Platform</h2>
              <p className="text-xs text-[#666] mt-1">Workforce Operations Portal</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1a1a1a] mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#999] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. admin@quintern.com"
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#c2c6d8] text-[13px] text-[#1a1a1a] placeholder-[#999] focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-[#1a1a1a]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotSent(true)}
                    className="text-[11px] text-[#1a1a1a] underline hover:text-blue-600 cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#999] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#c2c6d8] text-[13px] text-[#1a1a1a] placeholder-[#999] focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                  />
                </div>
              </div>

              {forgotSent && (
                <div className="text-xs text-blue-700 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
                  Password reset link sent to <strong>{email || 'your email'}</strong>.
                </div>
              )}

              <label className="flex items-center gap-2 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-[#c2c6d8] text-blue-600 focus:ring-blue-500"
                />
                <span className="text-xs text-[#666]">Remember this device for 30 days</span>
              </label>

              <button
                type="submit"
                className="w-full h-10 rounded-lg bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-[13px] font-bold transition-colors cursor-pointer shadow-sm"
              >
                Sign In
              </button>
            </form>

            <div className="flex items-center gap-3 my-5">
              <div className="h-px flex-1 bg-[#e2e8f0]" />
              <span className="text-[11px] text-[#999]">or</span>
              <div className="h-px flex-1 bg-[#e2e8f0]" />
            </div>

            <button
              type="button"
              onClick={() => onLogin('sso-admin@quintern.com')}
              className="w-full h-10 rounded-lg bg-[#0f172a] hover:bg-[#1e293b] text-[#fff4f4] text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Sign in with Enterprise SSO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
