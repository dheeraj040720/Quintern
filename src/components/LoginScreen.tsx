import React, { useState } from 'react';

interface LoginScreenProps {
  onLogin: (email: string) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email.trim() || 'admin@quintern.com');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-[1090px] grid grid-cols-1 md:grid-cols-12 items-center gap-8">
        {/* Left Isometric Office Illustration */}
        <div className="md:col-span-7 flex items-center justify-center">
          <img
            src="/login-illustration.png"
            alt="Quintern Office Illustration"
            className="w-full max-w-[580px] h-auto object-contain"
          />
        </div>

        {/* Right Sign-In Card */}
        <div className="md:col-span-5 flex justify-center">
          <div className="w-full max-w-[400px] bg-white border-[1.5px] border-[#1a1a1a] rounded-md shadow-sm px-9 py-12">
            <div className="text-center mb-8">
              <h1 className="text-[20px] font-bold text-[#1a1a1a] drop-shadow-[0_2px_2px_rgba(0,0,0,0.15)]">
                Quintern Platform
              </h1>
              <p className="text-[12px] text-[#666666] mt-1">
                Workforce Operations Portal
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[12px] font-bold text-[#1a1a1a] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. admin@quintern.com"
                  className="w-full h-[40px] px-3 rounded-[4px] border border-[#999999] text-[13px] text-[#1a1a1a] placeholder-[#999999] focus:outline-none focus:border-[#1166dd]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[12px] font-bold text-[#1a1a1a]">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotSent(true)}
                    className="text-[11px] text-[#1a1a1a] underline hover:text-[#1166dd] cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-[40px] px-3 rounded-[4px] border border-[#999999] text-[13px] text-[#1a1a1a] placeholder-[#999999] focus:outline-none focus:border-[#1166dd]"
                />
              </div>

              {forgotSent && (
                <div className="text-xs text-[#1166dd] bg-blue-50 border border-blue-200 rounded px-3 py-2">
                  Password reset link sent to <strong>{email || 'your email'}</strong>.
                </div>
              )}

              <label className="flex items-center gap-2 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded-[2px] border-[#999999] text-[#1166dd] focus:ring-[#1166dd]"
                />
                <span className="text-[12px] text-[#666666]">
                  Remember this device for 30 days
                </span>
              </label>

              <button
                type="submit"
                className="w-full h-[40px] rounded-[4px] bg-[#1166dd] hover:bg-[#0e55bb] text-white text-[13px] font-bold transition-colors cursor-pointer"
              >
                Sign In
              </button>
            </form>

            <div className="flex items-center gap-3 my-5">
              <div className="h-px flex-1 bg-[#cccccc]" />
              <span className="text-[11px] text-[#999999]">or</span>
              <div className="h-px flex-1 bg-[#cccccc]" />
            </div>

            <button
              type="button"
              onClick={() => onLogin('sso-admin@quintern.com')}
              className="w-full h-[40px] rounded-[4px] bg-[#1166dd] hover:bg-[#0e55bb] text-white text-[12px] font-bold transition-colors cursor-pointer"
            >
              Sign in with Enterprise SSO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
