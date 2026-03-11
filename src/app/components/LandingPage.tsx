import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import {
  imgTexture,
  imgWorkspaceVision,
  imgUnsplash2EdIxO2LkI,
  imgUnsplash2EdIxO2LkI1,
  imgUnsplash2EdIxO2LkI2,
  imgProfileImage,
} from "../../assets/placeholders";
import securityCardImage from "../../assets/sec.png";
import FigmaHero from "../../imports/Hero";
import FigmaBlock3 from "../../imports/Block3";

// ─── Header ───────────────────────────────────────────────────────────────────

function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center gap-0.5 shrink-0 whitespace-nowrap">
            <span className="font-['Poppins',sans-serif] font-bold text-2xl text-[#0f7c41] tracking-tight">Self</span>
            <span className="font-['Poppins',sans-serif] font-medium text-2xl text-[#393939] tracking-tight">ix</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {["Use cases", "Pricing", "Docs"].map((item) => (
              <button
                key={item}
                className="flex items-center gap-1 font-['Poppins',sans-serif] font-medium text-[#393939] text-base hover:text-[#0f7c41] transition-colors"
              >
                {item}
                {item === "Use cases" && (
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24">
                    <path d="M15 11L12 14L9 11" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            ))}
          </nav>

          {/* Right side: Log In (outline) + Sign Up (solid green) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/auth")}
              className="hidden sm:flex bg-white border-2 border-[#0f7c41] px-4 py-2 rounded-xl font-['Poppins',sans-serif] font-medium text-[#0f7c41] text-sm md:text-base hover:bg-[rgba(15,124,65,0.06)] transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => navigate("/auth")}
              className="bg-[#0f7c41] px-4 py-2 rounded-xl font-['Poppins',sans-serif] font-medium text-white text-sm md:text-base hover:bg-[#0d6b38] transition-colors shadow-sm"
            >
              Sign Up
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg text-[#393939] hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24">
                  <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-gray-100 py-5 flex flex-col gap-5">
            {["Use cases", "Pricing", "Docs"].map((item) => (
              <button
                key={item}
                className="text-left font-['Poppins',sans-serif] font-medium text-[#393939] text-base hover:text-[#0f7c41] transition-colors"
              >
                {item}
              </button>
            ))}
            <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">
              <button
                onClick={() => { navigate("/auth"); setOpen(false); }}
                className="text-left font-['Poppins',sans-serif] font-medium text-[#0f7c41] text-base"
              >
                Log In
              </button>
              <button
                onClick={() => { navigate("/auth"); setOpen(false); }}
                className="bg-[#0f7c41] text-white px-4 py-2 rounded-xl font-['Poppins',sans-serif] font-medium text-sm text-center"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

// The Figma hero is designed at exactly 1360 × 740 px.
// We scale it proportionally to fill any viewport width.
const FIGMA_W = 1360;
const FIGMA_H = 740;

function Hero() {
  const wrapperRef = useRef<HTMLElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / FIGMA_W);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      ref={wrapperRef}
      className="relative w-full overflow-hidden"
      style={{ height: FIGMA_H * scale }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: FIGMA_W, height: FIGMA_H, transform: `scale(${scale})` }}
      >
        <FigmaHero />
      </div>
    </section>
  );
}

// ─── Feature Cards ───────────────────────────────────────────────────────────

function FeatureCardsSection() {
  const features = [
    {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M2 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Multi-Language",
      subtitle: "Support",
      description: "Support for 15+ programming languages including Python, JavaScript, Java, and more",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
    },
    {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
          <path d="M21 16V8C20.9996 7.64927 20.9071 7.30481 20.7315 7.00116C20.556 6.69751 20.3037 6.44536 20 6.27L13 2.27C12.696 2.09446 12.3511 2.00205 12 2.00205C11.6489 2.00205 11.304 2.09446 11 2.27L4 6.27C3.69626 6.44536 3.44398 6.69751 3.26846 7.00116C3.09294 7.30481 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09294 16.6952 3.26846 16.9988C3.44398 17.3025 3.69626 17.5546 4 17.73L11 21.73C11.304 21.9055 11.6489 21.9979 12 21.9979C12.3511 21.9979 12.696 21.9055 13 21.73L20 17.73C20.3037 17.5546 20.556 17.3025 20.7315 16.9988C20.9071 16.6952 20.9996 16.3507 21 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3.27002 6.96L12 12.01L20.73 6.96" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M12 22.08V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "Multi-LLM",
      subtitle: "Integration",
      description: "Seamlessly integrate with multiple AI models for enhanced code analysis and fixes",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
    },
    {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
          <path d="M19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M7 3V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M17 3V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 12H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 7H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M3 17H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M17 17H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M17 7H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "AWS",
      subtitle: "Compatible",
      description: "Fully compatible with AWS infrastructure for scalable and secure deployments",
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50",
    },
    {
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
          <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.76489 14.1003 1.98232 16.07 2.86" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: "100+ Auto",
      subtitle: "Fixes",
      description: "Automatically detect and fix over 100 types of code issues and vulnerabilities",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
    },
  ];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="group relative bg-white rounded-2xl border border-gray-200 p-6 flex flex-col gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-transparent overflow-hidden"
          >
            {/* Background gradient on hover */}
            <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            
            {/* Content */}
            <div className="relative z-10">
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              
              {/* Title */}
              <h3 className="font-['Poppins',sans-serif] font-bold text-[#0f1629] text-lg mb-0.5">
                {feature.title}
              </h3>
              <p className="font-['Poppins',sans-serif] font-semibold text-[#64748b] text-base mb-3">
                {feature.subtitle}
              </p>
              
              {/* Description */}
              <p className="font-['Inter',sans-serif] text-[#64748b] text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Technology / Problem ─────────────────────────────────────────────────────

function TechnologySection() {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
      <div className="flex flex-col items-center text-center gap-4 mb-12 sm:mb-16">
        <p className="font-['Poppins',sans-serif] font-semibold text-[#0f7c41] text-sm tracking-widest uppercase">Technology</p>
        <h2 className="font-['Poppins',sans-serif] font-medium text-[#393939] text-2xl sm:text-3xl xl:text-4xl leading-tight tracking-tight">
          Technical Debt Slows Innovation
        </h2>
        <p className="font-['Poppins',sans-serif] text-[#64748b] text-base sm:text-lg max-w-2xl leading-relaxed">
          Every engineering team faces the same challenge. Legacy code accumulates faster than teams can address it.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-4 sm:gap-6">
        {/* Card 1 – Unstructured Projects */}
        <div className="bg-[#f1f5f9] border border-[#e2e8f0] rounded-2xl p-6 sm:p-7 relative overflow-hidden">
          <div className="relative flex flex-col gap-5">
            <span className="inline-block bg-[#e2e8f0] rounded-lg px-3 py-1.5 font-['Inter',sans-serif] font-bold text-[#334155] text-xs sm:text-sm w-fit">
              Unstructured Projects
            </span>
            <div className="flex items-baseline gap-3">
              <span className="font-['Poppins',sans-serif] font-medium text-[#1e293b] text-6xl sm:text-7xl tracking-tight leading-none">
                1%
              </span>
              <span className="font-['Inter',sans-serif] text-[#64748b] text-xs sm:text-sm leading-snug">
                bypassing website<br />blocks
              </span>
            </div>
            <div className="h-[3px] w-3/4 rounded-full bg-[#cbd5e1]">
              <div className="h-[3px] w-[4%] rounded-full bg-[#047857]" />
            </div>
            <p className="text-[#64748b] text-xs sm:text-sm font-['Inter',sans-serif] leading-relaxed max-w-sm">
              Hard to navigate legacy systems with scattered files, inconsistent naming, and no clear architecture.
            </p>
          </div>
        </div>

        {/* Card 2 – Security: single crisp border only, clarity in UI */}
        <div className="rounded-3xl overflow-hidden w-full h-full min-h-[260px] sm:min-h-[320px] lg:min-h-[380px] bg-[#f1f5f9] flex items-center justify-center border border-[#94a3b8] [box-shadow:none] outline-none">
          <img
            src={securityCardImage}
            alt="Security – unsafe patterns, hardcoded credentials, injection vulnerabilities, outdated dependencies"
            className="block w-full h-full object-contain object-center"
            decoding="async"
            loading="eager"
            style={{ imageRendering: 'crisp-edges' }}
          />
        </div>
      </div>
    </section>
  );
}

// ─── Solution Section ─────────────────────────────────────────────────────────

function SolutionSection() {
  const cards = [
    {
      accent: "#2563EB",
      accentBg: "#eff6ff",
      border: "rgba(37,99,235,0.1)",
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 17l10 5 10-5M2 12l10 5 10-5" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Auto-Fix Issues",
      description: "Detects syntax errors, vulnerabilities, and quality issues using a hybrid multi-layer architecture.",
      items: [
        { title: "Pattern-based fixes", sub: "Instant regex & rule matching" },
        { title: "AST analysis", sub: "Deep structural understanding" },
        { title: "AI reasoning", sub: "Complex contextual problem solving" },
      ],
    },
    {
      accent: "#10B981",
      accentBg: "#f0fdf4",
      border: "rgba(16,185,129,0.1)",
      icon: (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
          <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 11v6M9 14h6" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: "Organize Structure",
      description: "Creates industry-standard folder architecture. Moves and categorizes files intelligently.",
      items: [
        { title: "Smart file organization", sub: "Industry-standard architecture" },
        { title: "Broken import repair", sub: "Auto-updates all references" },
        { title: "Config file updates", sub: "Keeps everything in sync" },
      ],
    },
  ];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
      <div className="flex flex-col items-center text-center gap-4 mb-12 sm:mb-16">
        <div className="flex items-center gap-2 bg-[rgba(37,99,235,0.06)] border border-[rgba(37,99,235,0.12)] rounded-full px-4 py-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
          <span className="font-['Inter',sans-serif] font-semibold text-[#2563eb] text-xs tracking-wide">The Solution</span>
        </div>
        <h2 className="font-['Inter',sans-serif] font-bold text-[#0f1629] text-2xl sm:text-3xl xl:text-[2.75rem] leading-tight tracking-tight">
          Autonomous Code Repair Engine
        </h2>
        <p className="font-['Inter',sans-serif] text-[#64748b] text-base sm:text-lg leading-relaxed max-w-2xl">
          Not a chatbot. Not a linter. A full project transformation engine that fixes and restructures your entire codebase.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-3xl p-6 sm:p-8 flex flex-col gap-6 bg-white overflow-hidden"
            style={{ border: `1px solid ${c.border}`, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0" style={{ background: c.accentBg }}>
                {c.icon}
              </div>
              <h3 className="font-['Inter',sans-serif] font-semibold text-[#0f1629] text-xl sm:text-2xl">{c.title}</h3>
            </div>
            <p className="font-['Inter',sans-serif] text-[#64748b] text-base sm:text-lg leading-relaxed">{c.description}</p>
            <div className="flex flex-col gap-3">
              {c.items.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-2xl px-4 py-3.5 bg-[rgba(248,250,252,0.9)] border border-[rgba(0,0,0,0.04)]"
                >
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: c.accentBg }}>
                    <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none">
                      <path d="M2 8L6 12L14 4" stroke={c.accent} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-['Inter',sans-serif] font-semibold text-[#0f1629] text-sm">{item.title}</p>
                    <p className="font-['Inter',sans-serif] text-[#94a3b8] text-xs">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Before / After ───────────────────────────────────────────────────────────

function BeforeAfterSection() {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-12 lg:py-16">
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6 sm:p-8 lg:p-10">
        <h3 className="text-center font-['Inter',sans-serif] font-bold text-[#0f1629] text-xl sm:text-2xl mb-8">
          What Selfix transforms
        </h3>
        <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-4">
          {/* Before */}
          <div className="flex-1 bg-[#fef2f2] border border-[#fecaca] rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444] shrink-0" />
              <span className="font-['Inter',sans-serif] font-semibold text-[#dc2626] text-sm">Before</span>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { file: "src/app.js", note: "// 847 lines, no structure" },
                { file: "utils.js", note: "// no types, mixed concerns" },
                { file: "helper.js", note: "// dead code, duplicates" },
                { file: "config.json", note: "// hardcoded credentials" },
              ].map((row) => (
                <div key={row.file} className="font-mono text-xs sm:text-sm">
                  <span className="text-[#94a3b8]">{row.file}</span>
                  <span className="text-[#f87171] ml-1">{row.note}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <div className="flex md:flex-col items-center justify-center gap-3 py-2 md:py-0 md:px-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] shadow-md flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 rotate-90 md:rotate-0" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M10 4l6 6-6 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-[#94a3b8] text-xs font-['Inter',sans-serif]">Selfix</span>
          </div>

          {/* After */}
          <div className="flex-1 bg-[#f0fdf4] border border-[#bbf7d0] rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e] shrink-0" />
              <span className="font-['Inter',sans-serif] font-semibold text-[#16a34a] text-sm">After</span>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { file: "src/components/", note: "// clean, typed" },
                { file: "src/utils/", note: "// pure functions" },
                { file: "src/services/", note: "// api layer" },
                { file: "src/types/", note: "// fully typed" },
              ].map((row) => (
                <div key={row.file} className="flex items-center gap-2 font-mono text-xs sm:text-sm">
                  <svg className="w-3.5 h-3.5 text-[#22c55e] shrink-0" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7L5.5 10.5L12 3" stroke="#22c55e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-[#94a3b8]">{row.file}</span>
                  <span className="text-[#4ade80]">{row.note}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────

// The Figma Block3 section is designed at 1360 × 1178 px.
const BLOCK3_W = 1360;
const BLOCK3_H = 1178;

function MultifunctionalToolSection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / BLOCK3_W);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      ref={wrapperRef}
      className="relative w-full overflow-hidden"
      style={{ height: BLOCK3_H * scale }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: BLOCK3_W, height: BLOCK3_H, transform: `scale(${scale})` }}
      >
        <FigmaBlock3 />
      </div>
    </section>
  );
}

// Icons for How It Works steps (same as second screenshot: upload, brain, wrench, download — white on colored rounded-square)
const StepIcons = {
  upload: (className?: string) => (
    <svg className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  ),
  // Human brain icon for the Multi-Layer Analysis card
  brain: (className?: string) => (
    <svg className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {/* Left hemisphere */}
      <path d="M10 4a3 3 0 0 0-3 3v1a2.5 2.5 0 0 0-2 2.45V12a2.5 2.5 0 0 0 2 2.45V16a2.5 2.5 0 0 0 2 2.45V21a2 2 0 0 0 2 2" />
      {/* Right hemisphere */}
      <path d="M14 4a3 3 0 0 1 3 3v1a2.5 2.5 0 0 1 2 2.45V12a2.5 2.5 0 0 1-2 2.45V16a2.5 2.5 0 0 1-2 2.45V21a2 2 0 0 1-2 2" />
      {/* Center structure */}
      <path d="M12 2v7M12 11v3M12 16v3" />
    </svg>
  ),
  wrench: (className?: string) => (
    <svg className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  ),
  download: (className?: string) => (
    <svg className={className || "w-6 h-6"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
};

// Bullet icons for Multi-Layer Analysis card (magnifying glass, angle bracket, lightning)
const BulletIcons = {
  search: () => (
    <svg className="w-3.5 h-3.5 text-[#6366f1] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  ),
  code: () => (
    <svg className="w-3.5 h-3.5 text-[#6366f1] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  zap: () => (
    <svg className="w-3.5 h-3.5 text-[#6366f1] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),
};

function HowItWorksSection() {
  const steps: Array<{
    num: string;
    title: string;
    desc: string;
    iconBg: string;
    iconStroke: string;
    icon: keyof typeof StepIcons;
    bullets: Array<{ label: string; icon: keyof typeof BulletIcons }>;
  }> = [
    {
      num: "01",
      title: "Upload Project",
      desc: "Upload your project archive — ZIP, TAR, or connect your repository directly.",
      iconBg: "bg-[#dbeafe]",
      iconStroke: "#2563eb",
      icon: "upload",
      bullets: [],
    },
    {
      num: "02",
      title: "Multi-Layer Analysis",
      desc: "Pattern processing, structural analysis, and AI reasoning work together to understand your codebase.",
      iconBg: "bg-[#ede9fe]",
      iconStroke: "#6366f1",
      icon: "brain",
      bullets: [
        { label: "Pattern Processing", icon: "search" },
        { label: "Structural Analysis", icon: "code" },
        { label: "AI Reasoning", icon: "zap" },
      ],
    },
    {
      num: "03",
      title: "Automated Repair",
      desc: "Fixes are applied automatically — restructuring files, repairing imports, and resolving issues.",
      iconBg: "bg-[#dcfce7]",
      iconStroke: "#16a34a",
      icon: "wrench",
      bullets: [],
    },
    {
      num: "04",
      title: "Download Ready",
      desc: "Get your production-ready project with a full report of all changes made.",
      iconBg: "bg-[#fffbeb]",
      iconStroke: "#d97706",
      icon: "download",
      bullets: [],
    },
  ];

  const renderStepIcon = (iconName: keyof typeof StepIcons, iconStroke: string) => {
    const Icon = StepIcons[iconName];
    return (
      <span className="flex items-center justify-center [&_svg]:shrink-0" style={{ color: iconStroke }}>
        {Icon("w-6 h-6")}
      </span>
    );
  };

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
      <div className="flex flex-col items-center text-center gap-4 mb-12 sm:mb-16">
        <div className="flex items-center gap-2 bg-[rgba(139,92,246,0.06)] border border-[rgba(139,92,246,0.12)] rounded-full px-4 py-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
          <span className="font-['Inter',sans-serif] font-semibold text-[#8b5cf6] text-xs tracking-wide">Pipeline</span>
        </div>
        <h2 className="font-['Inter',sans-serif] font-bold text-[#0f1629] text-2xl sm:text-3xl xl:text-[2.75rem] leading-tight tracking-tight">
          How It Works
        </h2>
        <p className="font-['Inter',sans-serif] text-[#64748b] text-base sm:text-lg leading-relaxed max-w-2xl">
          Four steps from broken project to production-ready software.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {steps.map((step, index) => (
          <div
            key={step.num}
            className="relative bg-white rounded-[1.5rem] border border-[rgba(148,163,184,0.35)] px-6 py-7 flex flex-col gap-4 shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
          >
            {index < steps.length - 1 && (
              <div className="hidden xl:block absolute top-10 -right-6 w-10 h-px bg-gradient-to-r from-[rgba(148,163,184,0.4)] to-transparent" />
            )}

            {/* top row: icon (rounded-square, colored for visibility) + step number */}
            <div className="flex items-start justify-between gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${step.iconBg}`}>
                {renderStepIcon(step.icon, step.iconStroke)}
              </div>
              <div className="relative flex items-center gap-3">
                <span className="font-['Inter',sans-serif] font-semibold text-[#94a3b8] text-xl">
                  {step.num}
                </span>
                <div className="hidden xl:block w-6 h-px bg-[rgba(203,213,225,0.7)]" />
              </div>
            </div>

            <div className="flex flex-col gap-2 mt-1">
              <h3 className="font-['Inter',sans-serif] font-semibold text-[#0f1629] text-base sm:text-lg">
                {step.title}
              </h3>
              <p className="font-['Inter',sans-serif] text-[#64748b] text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>

            {step.bullets.length > 0 && (
              <div className="mt-1 flex flex-col gap-1.5 text-xs text-[#64748b] font-['Inter',sans-serif]">
                {step.bullets.map((item) => {
                  const BulletIcon = BulletIcons[item.icon];
                  return (
                    <div key={item.label} className="flex items-center gap-2">
                      <BulletIcon />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Language & Framework Support ─────────────────────────────────────────────

function LanguageSupportSection() {
  const languages = [
    { name: "Python", color: "#3776ab" },
    { name: "JavaScript", color: "#f7df1e" },
    { name: "TypeScript", color: "#3178c6" },
    { name: "Java", color: "#ed8b00" },
    { name: "C++", color: "#00599c" },
    { name: "Go", color: "#00add8" },
    { name: "Rust", color: "#ce422b" },
    { name: "PHP", color: "#777bb4" },
    { name: "Ruby", color: "#cc342d" },
    { name: "SQL", color: "#4479a1" },
    { name: "Shell", color: "#4eaa25" },
    { name: ".NET", color: "#512bd4" },
  ];

  const frameworks = [
    { name: "Django", color: "#065f46" },
    { name: "Flask", color: "#111827" },
    { name: "FastAPI", color: "#14b8a6" },
    { name: "React", color: "#0ea5e9" },
    { name: "Angular", color: "#ef4444" },
    { name: "Vue", color: "#22c55e" },
    { name: "Express", color: "#111827" },
    { name: "Spring Boot", color: "#22c55e" },
    { name: "Laravel", color: "#f97316" },
    { name: ".NET", color: "#6366f1" },
  ];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
      <div className="flex flex-col items-center text-center gap-4 mb-12 sm:mb-16">
        <div className="flex items-center gap-2 bg-[rgba(14,165,233,0.06)] border border-[rgba(14,165,233,0.12)] rounded-full px-4 py-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
          <span className="font-['Inter',sans-serif] font-semibold text-[#0ea5e9] text-xs tracking-wide">Compatibility</span>
        </div>
        <h2 className="font-['Inter',sans-serif] font-bold text-[#0f1629] text-2xl sm:text-3xl xl:text-[2.75rem] leading-tight tracking-tight">
          Language &amp; Framework Support
        </h2>
        <p className="font-['Inter',sans-serif] text-[#64748b] text-base sm:text-lg leading-relaxed max-w-xl">
          Selfix supports the most popular languages and frameworks out of the box.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        <div>
          <p className="text-center font-['Inter',sans-serif] font-semibold text-[#94a3b8] text-[11px] tracking-[0.12em] uppercase mb-4">Languages</p>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2 bg-white border border-gray-200 shadow-sm rounded-full px-3.5 py-2"
              >
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: lang.color }} />
                <span className="font-['Inter',sans-serif] font-medium text-[#334155] text-xs sm:text-sm">{lang.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-center font-['Inter',sans-serif] font-semibold text-[#94a3b8] text-[11px] tracking-[0.12em] uppercase mb-4">Frameworks</p>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {frameworks.map((fw) => (
              <div
                key={fw.name}
                className="flex items-center gap-2 bg-white border border-gray-200 shadow-sm rounded-full px-3.5 py-2"
              >
                <div
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: fw.color }}
                />
                <span className="font-['Inter',sans-serif] font-medium text-[#334155] text-xs sm:text-sm">
                  {fw.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Vision Section ───────────────────────────────────────────────────────────

function VisionSection() {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12">
      {/* min-h ensures the bg image is visible regardless of content */}
      <div className="relative overflow-hidden rounded-3xl min-h-[340px] sm:min-h-[420px] lg:min-h-[500px] flex items-end">
        <img
          src={imgWorkspaceVision}
          alt="AI workspace — laptop and desk"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Green gradient overlay (vision / smart automation style) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(10,80,42,0.92)] via-[rgba(15,124,65,0.75)] to-[rgba(15,124,65,0.35)]" />
        {/* Content */}
        <div className="relative px-6 sm:px-12 lg:px-16 py-10 sm:py-14 lg:py-20 max-w-2xl">
          <p className="font-['Arimo',sans-serif] text-[rgba(255,255,255,0.65)] text-base sm:text-lg mb-3">Vision</p>
          <h2 className="font-['Arimo',sans-serif] text-white text-2xl sm:text-4xl lg:text-5xl xl:text-[3.5rem] leading-tight tracking-tight mb-5">
            Through Smart Automation with an AI Employee
          </h2>
          <p className="font-['Arimo',sans-serif] text-[rgba(255,255,255,0.82)] text-base sm:text-xl leading-relaxed mb-4">
            Learn how businesses streamline operations and reduce manual workload using autonomous agents.
          </p>
          <p className="font-['Arimo',sans-serif] text-[rgba(255,255,255,0.60)] text-sm sm:text-base">
            Scale output without scaling headcount.
          </p>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────

const testimonials = [
  {
    img: imgUnsplash2EdIxO2LkI,
    name: "Oliver Davies",
    role: "Influencer Search & Outreach",
    text: "It's really vital to know what clients think of you and your brand. And this tool gives you such a possibility. It scans Reddit, X, and YouTube, gathers mentions, and analyzes the content and sentiment — all automatically.",
  },
  {
    img: imgUnsplash2EdIxO2LkI1,
    name: "Sarah Mitchell",
    role: "Senior Software Engineer",
    text: "Selfix restructured our 3-year-old monolith in under an hour. It caught security vulnerabilities we didn't even know existed and organized everything exactly as we'd have wanted done by hand.",
  },
  {
    img: imgUnsplash2EdIxO2LkI2,
    name: "James Park",
    role: "CTO, FinTech Startup",
    text: "We integrated Selfix into our CI pipeline and it now acts as an autonomous code hygiene agent. Our technical debt backlog dropped by 80% in the first month.",
  },
  {
    img: imgProfileImage,
    name: "Ava Johnson",
    role: "Influencer Search & Outreach",
    text: "It's unexpected to admit, but the product works like a full-fledged team of link builders. The tedious and time-consuming process is gone: you create a task, and the workflow goes on its own.",
  },
];

function TestimonialsSection() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggle = (name: string) =>
    setExpanded((prev) => ({ ...prev, [name]: !prev[name] }));

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
      <div className="bg-white border-2 border-[#e2e0eb] rounded-2xl px-5 sm:px-8 lg:px-10 py-10 sm:py-12">
        <div className="flex flex-col lg:flex-row lg:items-start gap-8 lg:gap-12">
          {/* Heading */}
          <div className="shrink-0 lg:w-60 xl:w-72">
            <h2 className="font-['Poppins',sans-serif] font-medium text-[#393939] text-3xl sm:text-4xl xl:text-5xl leading-[1] tracking-tight mb-6">
              Real stories, real results
            </h2>
            <button className="bg-[rgba(52,162,100,0.1)] px-5 py-2.5 rounded-xl font-['Poppins',sans-serif] font-medium text-[#0f7c41] text-sm hover:bg-[rgba(52,162,100,0.18)] transition-colors">
              Read all
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {testimonials.map((t) => {
              const isOpen = !!expanded[t.name];
              return (
                <div key={t.name} className="bg-[#edfbf2] rounded-2xl p-5 flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm">
                      <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-['Poppins',sans-serif] font-medium text-[#020003] text-sm tracking-tight truncate">— {t.name}</p>
                      <p className="font-['Poppins',sans-serif] text-[#020003] text-xs opacity-50 truncate">{t.role}</p>
                    </div>
                  </div>

                  {/* Quote — animates between clamped and full */}
                  <div
                    className="overflow-hidden transition-all duration-300 ease-in-out"
                    style={{ maxHeight: isOpen ? "400px" : "6.5rem" }}
                  >
                    <p className="font-['Inter',sans-serif] text-[#334155] text-sm leading-relaxed opacity-80">
                      {t.text}
                    </p>
                  </div>

                  {/* More / Less toggle */}
                  <button
                    onClick={() => toggle(t.name)}
                    className="flex items-center gap-1 self-start group"
                    aria-expanded={isOpen}
                  >
                    <span className="font-['Inter',sans-serif] font-medium text-[#0f7c41] text-sm group-hover:underline transition-all">
                      {isOpen ? "Less" : "More"}
                    </span>
                    <svg
                      className={`w-4 h-4 text-[#0f7c41] transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path d="M6 9l6 6 6-6" stroke="#0f7c41" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

const footerLinks = [
  { heading: "Resources", links: ["Docs", "Terms of Use", "Privacy Policy"] },
  { heading: "Product", links: ["Pricing", "Use Cases", "Changelog"] },
  { heading: "Company", links: ["About", "Blog", "Contact"] },
];

function Footer() {
  return (
    <footer className="border-t border-[#ECEEF4] bg-white">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-8">
        {/* Logo + divider */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex items-center gap-0.5 shrink-0 whitespace-nowrap">
            <span className="font-['Poppins',sans-serif] font-bold text-xl text-[#0f7c41] tracking-tight">Self</span>
            <span className="font-['Poppins',sans-serif] font-medium text-xl text-[#393939] tracking-tight">ix</span>
          </div>
          <div className="flex-1 h-px bg-[#ECEEF4]" />
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
          {footerLinks.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3">
              <p className="font-['Inter',sans-serif] font-bold text-[#343844] text-sm">{col.heading}</p>
              {col.links.map((l) => (
                <a key={l} href="#" className="font-['Poppins',sans-serif] text-[#4b5162] text-sm hover:text-[#0f7c41] transition-colors">
                  {l}
                </a>
              ))}
            </div>
          ))}
          <div className="flex flex-col gap-3">
            <p className="font-['Inter',sans-serif] font-bold text-[#343844] text-sm">Connect</p>
            <div className="flex gap-2 flex-wrap">
              <a
                href="#"
                aria-label="X"
                title="X"
                className="w-10 h-10 rounded-xl bg-[#f4f5f7] flex items-center justify-center hover:bg-[#0f7c41] text-[#111827] hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d="M18.9 2H22l-6.77 7.73L23 22h-6.83l-5.34-6.95L4.7 22H1.6l7.28-8.32L1 2h7l4.83 6.33L18.9 2Zm-1.2 18h1.72L7.05 3.9H5.2L17.7 20Z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="GitHub"
                title="GitHub"
                className="w-10 h-10 rounded-xl bg-[#f4f5f7] flex items-center justify-center hover:bg-[#0f7c41] text-[#111827] hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.77.6-3.35-1.34-3.35-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.9.83.09-.65.35-1.08.63-1.33-2.21-.25-4.53-1.11-4.53-4.95 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.6 9.6 0 0 1 12 6.8c.85 0 1.7.12 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.7 0 3.85-2.32 4.7-4.54 4.95.36.31.68.93.68 1.87v2.77c0 .26.18.58.69.48A10 10 0 0 0 12 2Z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Discord"
                title="Discord"
                className="w-10 h-10 rounded-xl bg-[#f4f5f7] flex items-center justify-center hover:bg-[#0f7c41] text-[#111827] hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d="M20.32 4.63A18.4 18.4 0 0 0 16 3.3c-.19.34-.36.7-.5 1.06a17.1 17.1 0 0 0-7 0C8.36 4 8.19 3.64 8 3.3c-1.5.27-2.95.72-4.32 1.33C1.37 8.1.78 11.44 1.07 14.74c1.63 1.2 3.44 2.08 5.36 2.6.42-.58.8-1.2 1.12-1.85-.62-.23-1.22-.52-1.79-.85.15-.11.3-.23.44-.35 3.46 1.62 7.21 1.62 10.62 0 .14.12.29.24.44.35-.57.33-1.17.62-1.79.85.32.65.7 1.27 1.12 1.85 1.92-.52 3.73-1.4 5.36-2.6.34-3.82-.58-7.13-2.75-10.11ZM8.7 13.78c-.8 0-1.45-.73-1.45-1.63 0-.9.64-1.63 1.45-1.63.8 0 1.46.73 1.45 1.63 0 .9-.65 1.63-1.45 1.63Zm6.6 0c-.8 0-1.45-.73-1.45-1.63 0-.9.64-1.63 1.45-1.63.8 0 1.46.73 1.45 1.63 0 .9-.65 1.63-1.45 1.63Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="relative mb-6">
          <div className="h-px bg-[#D2D5E2] w-full" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-40 bg-[#0F7C41]" />
        </div>
        <p className="text-center font-['Poppins',sans-serif] text-[#94a3b8] text-xs">
          © 2025 Selfix. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export function LandingPage() {
  return (
    <div className="bg-white min-h-screen w-full overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <FeatureCardsSection />
        <TechnologySection />
        <SolutionSection />
        <BeforeAfterSection />
        <MultifunctionalToolSection />
        <HowItWorksSection />
        <LanguageSupportSection />
        <VisionSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}