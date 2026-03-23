import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext.tsx";
import { Eye, EyeOff, ArrowLeft, Loader2 } from "lucide-react";

export function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password || (mode === "signup" && !name)) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
      navigate("/dashboard");
    } catch (err) {
      // When `fetch` fails due to network issues (offline/low internet), it
      // usually throws a TypeError.
      // In that case, show a user-friendly message instead of
      // "Something went wrong...".
      const message = err instanceof Error ? err.message : "";
      const looksLikeNetworkIssue =
        (typeof navigator !== "undefined" && navigator.onLine === false) ||
        /failed to fetch|networkerror|econn(or)?reset|enotfound|timed out|timeout/i.test(
          message
        );

      if (looksLikeNetworkIssue) {
        setError(
          "Your internet connection seems unstable. Please check your connection and try again."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] bg-[#f8faf9] flex items-center justify-center px-3 py-6 sm:px-4 sm:py-12">
      {/* Background subtle pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full bg-[#0f7c41]/[0.03] blur-[100px]" />
        <div className="absolute bottom-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full bg-[#2563eb]/[0.03] blur-[100px]" />
      </div>

      <div className="relative w-full max-w-[440px] min-w-0">
        {/* Back to home */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-[#64748b] hover:text-[#393939] transition-colors mb-6 sm:mb-8 cursor-pointer font-['Inter',sans-serif]"
        >
          <ArrowLeft size={16} />
          <span className="text-xs sm:text-sm">Back to home</span>
        </button>

        {/* Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-6 sm:p-8 lg:p-10">
          {/* Logo */}
        <div className="flex items-center gap-0 mb-6 sm:mb-8 font-['Poppins',sans-serif]" style={{ letterSpacing: "-0.48px" }}>
            <span className="text-[#0f7c41] text-xl sm:text-2xl" style={{ fontWeight: 700 }}>Self</span>
            <span className="text-[#393939] text-xl sm:text-2xl" style={{ fontWeight: 500 }}>ix</span>
          </div>

          {/* Title */}
          <h1 className="font-['Poppins',sans-serif] text-[#0f1629] text-xl sm:text-2xl mb-2" style={{ fontWeight: 600 }}>
            {mode === "login" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="font-['Inter',sans-serif] text-[#64748b] text-xs sm:text-sm mb-6 sm:mb-8">
            {mode === "login"
              ? "Sign in to access your dashboard"
              : "Start fixing your code in minutes"}
          </p>

          {/* Tab toggle */}
          <div className="flex bg-[#f3f4f6] rounded-xl p-1 mb-6 sm:mb-8">
            <button
              onClick={() => { setMode("login"); setError(""); }}
              className={`flex-1 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-['Inter',sans-serif] transition-all cursor-pointer ${
                mode === "login"
                  ? "bg-white text-[#0f1629] shadow-sm"
                  : "text-[#64748b] hover:text-[#393939]"
              }`}
              style={{ fontWeight: 500 }}
            >
              Log In
            </button>
            <button
              onClick={() => { setMode("signup"); setError(""); }}
              className={`flex-1 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-['Inter',sans-serif] transition-all cursor-pointer ${
                mode === "signup"
                  ? "bg-white text-[#0f1629] shadow-sm"
                  : "text-[#64748b] hover:text-[#393939]"
              }`}
              style={{ fontWeight: 500 }}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {mode === "signup" && (
              <div>
                <label className="block text-xs sm:text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full min-w-0 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#94a3b8] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7c41]/20 focus:border-[#0f7c41] transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-xs sm:text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full min-w-0 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#94a3b8] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7c41]/20 focus:border-[#0f7c41] transition-all"
              />
            </div>

            <div>
              <label className="block text-xs sm:text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full min-w-0 px-3 sm:px-4 py-2.5 sm:py-3 pr-12 rounded-xl border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#94a3b8] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:ring-[#0f7c41]/20 focus:border-[#0f7c41] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#64748b] cursor-pointer"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3">
                <p className="text-red-600 text-xs sm:text-sm font-['Inter',sans-serif]">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full min-w-0 py-3 sm:py-3.5 rounded-xl text-white font-['Poppins',sans-serif] cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
              style={{
                fontWeight: 500,
                backgroundImage: "linear-gradient(135deg, #0f7c41 0%, #12934d 50%, #1a6dd4 100%)",
              }}
            >
              {loading && <Loader2 size={18} className="animate-spin" />}
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Sign In"
                : "Create Account"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-[#94a3b8] text-[10px] sm:text-xs mt-4 sm:mt-6 font-['Inter',sans-serif]">
            {mode === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <button onClick={() => setMode("signup")} className="text-[#0f7c41] cursor-pointer hover:underline" style={{ fontWeight: 500 }}>
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button onClick={() => setMode("login")} className="text-[#0f7c41] cursor-pointer hover:underline" style={{ fontWeight: 500 }}>
                  Log in
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
