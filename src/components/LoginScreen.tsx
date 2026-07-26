import React, { useState } from 'react';

interface LoginScreenProps {
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('manager@bistro.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 600);
  };

  return (
    <div className="min-h-[calc(100vh-60px)] flex items-center justify-center p-4 relative overflow-hidden bg-[#FAFAF8]">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-[#b0f0d6]/20 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-[#6ffbbe]/10 blur-[120px]" />
      </div>

      <main className="relative z-10 w-full max-w-[480px] my-8">
        {/* Brand Identity Section */}
        <div className="text-center mb-8">
          <h1 className="font-headline-xl text-3xl md:text-4xl text-[#003527] tracking-tight font-bold">
            MenuSync
          </h1>
          <p className="font-body-md text-sm md:text-base text-[#404944] mt-1.5 opacity-80">
            Precision tools for world-class dining.
          </p>
        </div>

        {/* Pure White Login Card */}
        <div className="bg-white login-card rounded-2xl p-6 md:p-10 shadow-sm border border-[#E5E7EB]">
          <div className="mb-6">
            <h2 className="font-headline-md text-xl md:text-2xl font-bold text-[#191c1b]">
              Welcome back
            </h2>
            <p className="font-body-sm text-sm text-[#404944] mt-1">
              Please enter your credentials to continue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="font-label-sm text-xs text-[#404944] block ml-1 font-medium"
              >
                Email Address
              </label>
              <div className="relative group">
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="manager@bistro.com"
                  required
                  className="w-full bg-white border border-[#bfc9c3] rounded-xl px-4 py-3.5 font-body-md text-sm text-[#191c1b] placeholder:text-[#bfc9c3] focus:outline-none focus:ring-1 focus:ring-[#003527] focus:border-[#003527] input-transition"
                />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#bfc9c3] group-focus-within:text-[#003527] transition-colors text-xl">
                  mail
                </span>
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center ml-1">
                <label
                  htmlFor="password"
                  className="font-label-sm text-xs text-[#404944] font-medium"
                >
                  Password
                </label>
                <a
                  href="#forgot"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('Password reset link sent to your registered email.');
                  }}
                  className="font-label-sm text-xs text-[#003527] hover:underline transition-all"
                >
                  Forgot?
                </a>
              </div>
              <div className="relative group">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-white border border-[#bfc9c3] rounded-xl px-4 py-3.5 font-body-md text-sm text-[#191c1b] placeholder:text-[#bfc9c3] focus:outline-none focus:ring-1 focus:ring-[#003527] focus:border-[#003527] input-transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#bfc9c3] hover:text-[#003527] transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center space-x-2 pt-1">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-[#bfc9c3] text-[#003527] focus:ring-[#003527]"
              />
              <label
                htmlFor="remember"
                className="font-body-sm text-sm text-[#404944] select-none"
              >
                Keep me logged in for 30 days
              </label>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#003527] hover:bg-[#0b513d] active:scale-[0.98] text-white font-label-md text-sm py-3.5 rounded-xl transition-all shadow-md shadow-[#003527]/10 flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {isLoading ? (
                <span className="animate-spin material-symbols-outlined text-lg">
                  progress_activity
                </span>
              ) : (
                <>
                  <span>Sign in to Workspace</span>
                  <span className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#bfc9c3]/30" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-[#bfc9c3] font-label-sm">
                Authorized access only
              </span>
            </div>
          </div>

          {/* SSO Options */}
          <button
            type="button"
            onClick={onLoginSuccess}
            className="w-full bg-white border border-[#bfc9c3] hover:bg-[#f2f4f1] active:scale-[0.98] text-[#191c1b] font-label-md text-sm py-3 rounded-xl transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDybnCYHnaYW0zQB6mSzLKhm3ljz3CtqTD8kFbBZRA15xGJYVSMWp-LGcMZa6A1Y-rcoUeHLAbI6qhLe2pCuZo_QE66DSPbQARmDU1VSR2G7UrRL7Ia7V2tAVUCc3kJZrpWCT-_-42KabKHwim78dv6iPw9UwsLCT7LK9ZWb-TUVGKCxrGM13AAkMTzLDltp5Kz-ffTffLn8FLRKqdWWaOmBa4WaZMOkFgmrkAK3_-N2-u0f71pQv7mKYCrHQqKXH_X0cj4jyj26oYm"
              alt="Google"
              className="w-5 h-5"
            />
            <span>Continue with Google</span>
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-6 flex justify-center gap-6">
          <a
            href="#security"
            onClick={(e) => {
              e.preventDefault();
              alert('MenuSync Enterprise Security: 256-bit AES Encryption & SOC2 Type II Compliant.');
            }}
            className="font-label-sm text-xs text-[#404944]/60 hover:text-[#003527] transition-colors"
          >
            Security
          </a>
          <a
            href="#privacy"
            onClick={(e) => {
              e.preventDefault();
              alert('Privacy Policy: Your restaurant and guest data is strictly protected and never shared.');
            }}
            className="font-label-sm text-xs text-[#404944]/60 hover:text-[#003527] transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#support"
            onClick={(e) => {
              e.preventDefault();
              alert('Contact Support: 24/7 Dedicated Concierge at support@menusync.pro');
            }}
            className="font-label-sm text-xs text-[#404944]/60 hover:text-[#003527] transition-colors"
          >
            Contact Support
          </a>
        </footer>
      </main>
    </div>
  );
};
