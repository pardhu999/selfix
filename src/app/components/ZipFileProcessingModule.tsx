import React, { useState, useRef } from "react";
import { Wrench, Upload, Zap, Activity, Target, Sparkles, Check, CheckCircle2, BarChart3, TrendingUp } from "lucide-react";
import { type ZipProcessResponse } from "../../constant/api";

const COLOR = "#0f7c41";

const processingLevels = [
  {
    id: "low" as const,
    title: "Low",
    icon: Zap,
    description: "Fast processing with essential fixes only",
    features: "Critical bug fixes, basic formatting, quick security scan",
    time: "5-10 minutes",
  },
  {
    id: "medium" as const,
    title: "Medium",
    icon: Activity,
    description: "Balanced processing with standard fixes and organization",
    features: "Code fixes, structure organization, security checks, basic optimizations",
    time: "10-18 minutes",
  },
  {
    id: "high" as const,
    title: "High",
    icon: Target,
    description: "Comprehensive deep analysis with maximum fixes and optimizations",
    features: "Advanced refactoring, performance optimization, full security audit, architecture improvements",
    time: "20-30 minutes",
  },
];

const PROCESSING_STEPS = [
  "Extract archive",
  "Analyze code",
  "Apply fixes",
  "Organize structure",
  "Generate report",
];

export interface ZipFileProcessingModuleProps {
  processingLevel: "low" | "medium" | "high";
  setProcessingLevel: (v: "low" | "medium" | "high") => void;
  file: File | null;
  setFile: (f: File | null) => void;
  loading: boolean;
  error: string | null;
  setError: (e: string | null) => void;
  result: ZipProcessResponse | null;
  stepIndex: number;
  progress: number;
  onStart: () => Promise<void> | void;
  onReset: () => void;
}

export function ZipFileProcessingModule({
  processingLevel,
  setProcessingLevel,
  file,
  setFile,
  loading,
  error,
  setError,
  result,
  stepIndex,
  progress,
  onStart,
  onReset,
}: ZipFileProcessingModuleProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [showAllFixes, setShowAllFixes] = useState(false);

  type FixAppliedItem = { file: string; status: string; issues: number };

  const normalizeFixedFilePath = (rawPath: string) => {
    // Backend often returns: /tmp/<id>/extracted/<project>/...
    // Show the important part only (e.g. src/lib/Footer.tsx).
    const unix = rawPath.replace(/\\/g, "/");
    const extractedIdx = unix.indexOf("/extracted/");
    const trimmed = extractedIdx >= 0 ? unix.slice(extractedIdx + "/extracted/".length) : unix;
    // Avoid showing very long temp directory prefixes.
    return trimmed.length > 120 ? `...${trimmed.slice(-117)}` : trimmed;
  };

  const extractFixesApplied = (): FixAppliedItem[] => {
    if (!result) return [];
    const raw = (result.results as unknown as { auto_fix?: { fixes_applied?: unknown } })?.auto_fix?.fixes_applied;
    if (!Array.isArray(raw)) return [];

    const items: FixAppliedItem[] = [];
    for (const entry of raw) {
      if (!entry || typeof entry !== "object") continue;
      const e = entry as Record<string, unknown>;
      const file = typeof e.file === "string" ? e.file : null;
      const status = typeof e.status === "string" ? e.status : null;
      const issues = typeof e.issues === "number" ? e.issues : typeof e.issues === "string" ? Number(e.issues) : null;
      if (!file || !status || issues == null || Number.isNaN(issues)) continue;
      items.push({ file, status, issues });
    }
    return items;
  };

  const validateAndSetFile = (f: File | null | undefined) => {
    if (!f) return;
    if (!f.name.toLowerCase().endsWith(".zip")) {
      setError("Only .zip archives are supported.");
      setFile(null);
      return;
    }
    if (f.size === 0) {
      setError("ZIP file is empty. Please upload a non-empty archive.");
      setFile(null);
      return;
    }
    setError(null);
    setFile(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    validateAndSetFile(f);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    validateAndSetFile(f);
    e.target.value = "";
  };

  const handleBrowse = () => inputRef.current?.click();

  const handleReset = () => {
    onReset();
  };

  return (
    <div className="space-y-8">
      {/* ZIP File Upload */}
      <div className="bg-white border border-gray-100 rounded-xl p-6">
        <h2 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-lg mb-1">
          ZIP File Upload
        </h2>
        <p className="text-[#64748b] text-sm font-['Inter',sans-serif] mb-6">
          Upload a ZIP archive to auto fix, organize, and audit your code
        </p>

        <div
          onDrop={loading ? undefined : handleDrop}
          onDragOver={loading ? undefined : handleDragOver}
          onDragLeave={loading ? undefined : handleDragLeave}
          onClick={loading ? undefined : handleBrowse}
          className={`
            border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-colors
            ${loading ? "cursor-not-allowed opacity-60" : "cursor-pointer"}
            ${isDragging ? "border-[#0f7c41] bg-[#0f7c41]/5" : "border-gray-200 hover:border-[#0f7c41]/50 hover:bg-gray-50/50"}
            ${file ? "bg-[#0f7c41]/5 border-[#0f7c41]/40" : ""}
          `}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".zip"
            onChange={handleFileSelect}
            className="hidden"
          />
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
            style={{ background: `${COLOR}18`, color: COLOR }}
          >
            <Upload size={28} strokeWidth={2} />
          </div>
          <p className="font-['Inter',sans-serif] text-[#0f1629] text-base font-medium mb-1">
            {file ? file.name : "Drop your ZIP file here, or click to browse"}
          </p>
          <p className="text-[#64748b] text-sm font-['Inter',sans-serif] mb-6">
            Supports .zip archives up to 500MB
          </p>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); handleBrowse(); }}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl font-['Poppins',sans-serif] font-medium text-white text-sm transition-colors hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: COLOR }}
          >
            Select File
          </button>
        </div>
      </div>

      {/* Processing Level */}
      <div>
        <h2 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-lg mb-2">
          Processing Level
        </h2>
        <p className="text-[#64748b] text-sm mb-4 font-['Inter',sans-serif]">
          Select the depth and comprehensiveness of code analysis and fixes
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {processingLevels.map((opt) => {
            const Icon = opt.icon;
            const isSelected = processingLevel === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setProcessingLevel(opt.id)}
                disabled={loading}
                className={`text-left p-5 rounded-xl border-2 transition-all bg-white ${
                  isSelected
                    ? "border-[#2563eb] bg-[#2563eb]/5"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 ${
                    isSelected ? "bg-[#2563eb]/15 text-[#2563eb]" : "bg-gray-100 text-[#94a3b8]"
                  }`}
                >
                  <Icon size={20} />
                </div>
                <span className="font-['Poppins',sans-serif] font-medium text-[#0f1629] block mb-1.5">
                  {opt.title}
                </span>
                <span className="font-['Inter',sans-serif] text-sm text-[#64748b] block mb-1">
                  {opt.description}
                </span>
                <span className="font-['Inter',sans-serif] text-xs text-[#94a3b8]">
                  {opt.time}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Level Features */}
      <div className="bg-gradient-to-br from-blue-50/60 to-indigo-50/30 border border-blue-100/60 rounded-xl p-5">
        <p className="text-[11px] uppercase tracking-wider text-[#3b82f6] font-['Inter',sans-serif] font-semibold mb-2">
          Selected Level Features
        </p>
        <p className="font-['Inter',sans-serif] text-[#0f1629] text-sm">
          {processingLevels.find((l) => l.id === processingLevel)?.features}
        </p>
      </div>

      {/* Start ZIP Processing — full-width bar style (second screenshot) */}
      <div className="w-full">
        <button
          type="button"
          onClick={() => void onStart()}
          disabled={loading || !file}
          className="flex w-full items-center justify-center gap-2 py-3 rounded-2xl font-['Poppins',sans-serif] font-semibold text-white text-base shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ background: COLOR }}
        >
          <Sparkles size={20} className={loading ? "animate-pulse" : ""} />
          {loading ? "Processing ZIP…" : "Start ZIP Processing"}
        </button>
        {error && (
          <p className="mt-3 text-sm text-red-600 font-['Inter',sans-serif]">
            {error}
          </p>
        )}
        {result && !error && (
          <>
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-['Inter',sans-serif] font-medium text-[#0f1629] hover:bg-gray-50 transition-colors"
              >
                ↩ Process Another File
              </button>
            </div>
            <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/80 px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                  <CheckCircle2 size={18} />
                </div>
                <div className="text-sm font-['Inter',sans-serif]">
                  <p className="font-semibold text-emerald-900">
                    {result.message}
                  </p>
                  <p className="text-xs text-emerald-800/90 mt-0.5">
                    Files processed: <span className="font-mono">{result.results.total_files}</span> ·
                    Files organized: <span className="font-mono">{result.results.organize.files_organized}</span>
                  </p>
                </div>
              </div>
              {result.download_url && (
                <a
                  href={result.download_url}
                  download={result.filename ?? "processed.zip"}
                  className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-['Inter',sans-serif] font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                >
                  Download processed zip
                </a>
              )}
            </div>

            {/* Quality Scores & Audit — user-friendly cards */}
            {(result.results.quality_scores || result.results.audit) && (
              <div className="mt-6 grid gap-4 md:grid-cols-2 font-['Inter',sans-serif]">
                {result.results.quality_scores && (
                  <div className="bg-white border border-gray-100 rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-[#0f7c41]/10 flex items-center justify-center text-[#0f7c41]">
                        <TrendingUp size={18} />
                      </div>
                      <h3 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-base">
                        Quality Scores
                      </h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-[#64748b]">Before</span>
                        <span className="font-semibold text-slate-900">
                          {result.results.quality_scores.score_before.toFixed(1)} <span className="text-xs font-normal text-slate-500">/ 100</span>
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-[#64748b]">After</span>
                        <span className="font-semibold text-slate-900">
                          {result.results.quality_scores.score_after.toFixed(1)} <span className="text-xs font-normal text-slate-500">/ 100</span>
                        </span>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
                        <span className="text-[#64748b]">Improvement</span>
                        <span className={`font-medium ${
                          (result.results.quality_scores.improvement ?? 0) > 0 ? "text-emerald-600" :
                          (result.results.quality_scores.improvement ?? 0) < 0 ? "text-red-600" : "text-slate-600"
                        }`}>
                          {result.results.quality_scores.improvement != null
                            ? `${result.results.quality_scores.improvement >= 0 ? "+" : ""}${result.results.quality_scores.improvement.toFixed(1)}`
                            : "—"}
                          {result.results.quality_scores.improvement_percentage != null && (
                            <span className="ml-1 text-xs">
                              ({result.results.quality_scores.improvement_percentage >= 0 ? "+" : ""}
                              {result.results.quality_scores.improvement_percentage.toFixed(1)}%)
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Issues fixed</span>
                        <span className="font-mono">{result.results.quality_scores.issues_fixed ?? 0}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Files improved</span>
                        <span className="font-mono">{result.results.quality_scores.files_improved ?? 0}</span>
                      </div>
                      {result.results.quality_scores.status && (
                        <p className="text-xs text-[#64748b] pt-2 border-t border-slate-100">
                          {result.results.quality_scores.status}
                        </p>
                      )}
                    </div>
                  </div>
                )}
                {result.results.audit && (
                  <div className="bg-white border border-gray-100 rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-[#2563eb]/10 flex items-center justify-center text-[#2563eb]">
                        <BarChart3 size={18} />
                      </div>
                      <h3 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-base">
                        Code Quality Report
                      </h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-[#64748b]">Quality score</span>
                        <span className="font-semibold text-slate-900">
                          {result.results.audit.quality_score.toFixed(1)} <span className="text-xs font-normal text-slate-500">/ 100</span>
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-[#64748b]">Quality level</span>
                        <span className="font-medium text-slate-900 capitalize">
                          {result.results.audit.quality_level?.toLowerCase().replace(/_/g, " ") ?? "—"}
                        </span>
                      </div>
                      {result.results.audit.production_readiness && (
                        <div className="pt-2 border-t border-slate-100">
                          <p className="text-xs text-[#64748b] mb-1">Production readiness</p>
                          <p className="text-xs text-slate-700">{result.results.audit.production_readiness}</p>
                        </div>
                      )}
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Severity</span>
                        <span className="font-medium capitalize">{result.results.audit.severity?.toLowerCase() ?? "—"}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Total issues</span>
                        <span className="font-mono">{result.results.audit.total_issues ?? 0}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Security issues</span>
                        <span className="font-mono">{result.results.audit.security_issues ?? 0}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Fixes Applied Summary */}
            {(() => {
              const fixes = extractFixesApplied();
              if (!fixes.length) return null;

              const totalIssues = fixes.reduce((sum, f) => sum + (Number(f.issues) || 0), 0);
              const byStatus = fixes.reduce(
                (acc, f) => {
                  acc[f.status] = (acc[f.status] ?? 0) + 1;
                  return acc;
                },
                {} as Record<string, number>
              );

              const sorted = [...fixes].sort((a, b) => (b.issues || 0) - (a.issues || 0));
              const visible = showAllFixes ? sorted : sorted.slice(0, 8);

              return (
                <div className="mt-6 bg-white border border-gray-100 rounded-xl p-5 font-['Inter',sans-serif]">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#0f7c41]/10 flex items-center justify-center text-[#0f7c41]">
                      <Wrench size={18} />
                    </div>
                    <h3 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-base">
                      Fixes Applied
                    </h3>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                    <div className="text-sm text-slate-700">
                      Fixed <span className="font-mono">{fixes.length}</span> files ·{" "}
                      <span className="font-mono">{totalIssues}</span> issues addressed
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(byStatus).map(([status, count]) => (
                        <span key={status} className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {status}: <span className="font-mono">{count}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {visible.map((f, idx) => (
                      <div key={`${f.file}-${idx}`} className="flex items-start justify-between gap-3 text-sm">
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900 break-all">
                            {normalizeFixedFilePath(f.file)}
                          </p>
                          <p className="text-xs text-[#64748b]">
                            Status: <span className="font-medium capitalize">{f.status}</span>
                          </p>
                        </div>
                        <div className="shrink-0 text-right">
                          <div className="text-xs text-[#64748b]">Issues</div>
                          <div className="font-mono font-semibold text-slate-900">{f.issues}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {sorted.length > 8 && (
                    <button
                      type="button"
                      className="mt-4 w-full sm:w-auto px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-['Inter',sans-serif] font-medium text-[#0f1629] hover:bg-gray-50 transition-colors"
                      onClick={() => setShowAllFixes((p) => !p)}
                    >
                      {showAllFixes ? "Show fewer fixes" : `Show all ${sorted.length} fixes`}
                    </button>
                  )}
                </div>
              );
            })()}
          </>
        )}
      </div>

      {/* Processing Steps Preview */}
      <div className="bg-white border border-gray-100 rounded-xl p-6">
        <h2 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-lg mb-4 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#0f7c41]/10 text-[#0f7c41]">
            <Check size={18} />
          </div>
          Processing Steps Preview
        </h2>
        <div className="mb-4">
          <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-2 rounded-full bg-[#0f7c41] transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2 text-xs font-['Inter',sans-serif] text-[#64748b]">
            {loading
              ? `Step ${stepIndex + 1} of ${PROCESSING_STEPS.length} · ${PROCESSING_STEPS[stepIndex]}`
              : result
                ? "Processing complete."
                : "Ready to start ZIP processing."}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 md:gap-6">
          {PROCESSING_STEPS.map((step, index) => {
            const isDone = result != null || index < stepIndex;
            const isActive = loading && index === stepIndex;
            return (
              <div
                key={step}
                className={`flex items-center gap-2 font-['Inter',sans-serif] text-sm ${
                  isDone
                    ? "text-[#0f1629]"
                    : isActive
                      ? "text-[#0f1629]"
                      : "text-[#64748b]"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                    isDone
                      ? "bg-[#0f7c41] text-white"
                      : isActive
                        ? "bg-white text-[#0f7c41] border border-[#0f7c41]/40 animate-pulse"
                        : "bg-[#0f7c41]/15 text-[#0f7c41]"
                  }`}
                >
                  <Check size={14} strokeWidth={2.5} />
                </div>
                <span>{step}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
