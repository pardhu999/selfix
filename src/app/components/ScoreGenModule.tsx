import React, { useState, useRef } from "react";
import { Upload, BarChart3, CheckCircle2 } from "lucide-react";
import { auditTiered, type AuditTieredResponse, type AuditTieredSeverity } from "../../constant/api";

type SeverityLevel = "high" | "medium" | "low";

const SEVERITY_OPTIONS: {
  id: SeverityLevel;
  title: string;
  subtitle: string;
  description: string;
}[] = [
  {
    id: "high",
    title: "High",
    subtitle: "E2E, unit tests, security, performance",
    description: "Run the most exhaustive checks for critical systems.",
  },
  {
    id: "medium",
    title: "Medium",
    subtitle: "Integration tests, security, bugs",
    description: "Balanced coverage for most repositories and services.",
  },
  {
    id: "low",
    title: "Low",
    subtitle: "Basic security scanning",
    description: "Quick pass to catch obvious issues and smells.",
  },
];

export function ScoreGenModule() {
  const [severity, setSeverity] = useState<SeverityLevel>("medium");
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AuditTieredResponse | null>(null);

  const handleBrowse = () => inputRef.current?.click();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f?.name.toLowerCase().endsWith(".zip")) {
      setFile(f);
    }
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f?.name.toLowerCase().endsWith(".zip")) {
      setFile(f);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError(null);
    setSeverity("medium");
  };

  const handleStart = async () => {
    if (!file) {
      setError("Please upload a .zip file first.");
      return;
    }

    const sev: AuditTieredSeverity = severity;
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const res = await auditTiered(file, sev);
      setResult(res);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Score generation failed.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Upload area (top section) */}
      <div className="bg-white border border-gray-100 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#0f7c41]/10 flex items-center justify-center text-[#0f7c41]">
            <BarChart3 size={22} />
          </div>
          <div>
            <h2 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-lg">
              Score Generator
            </h2>
            <p className="text-[#64748b] text-sm font-['Inter',sans-serif]">
              Drop analysis artifacts and choose a severity level to generate scores.
            </p>
          </div>
        </div>

        <div
          onClick={loading ? undefined : handleBrowse}
          onDrop={loading ? undefined : handleDrop}
          onDragOver={loading ? undefined : handleDragOver}
          onDragLeave={loading ? undefined : handleDragLeave}
          className={`border-2 border-dashed rounded-2xl py-10 px-4 flex flex-col items-center justify-center text-center transition-colors ${
            loading
              ? "cursor-not-allowed opacity-60"
              : "cursor-pointer"
          } ${
            isDragging
              ? "border-[#0f7c41] bg-[#0f7c41]/5"
              : "border-gray-200 bg-slate-50/60 hover:border-[#0f7c41]/50 hover:bg-gray-50"
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".zip"
            onChange={handleFileSelect}
            className="hidden"
          />
          <div className="w-14 h-14 rounded-full bg-[#0f7c41]/10 flex items-center justify-center text-[#0f7c41] mb-4">
            <Upload size={28} />
          </div>
          <p className="font-['Inter',sans-serif] text-sm text-[#0f1629] mb-1">
            {file ? (
              <span className="font-semibold break-all">{file.name}</span>
            ) : (
              <>
                Drop your <span className="font-semibold">.zip</span> file here
              </>
            )}
          </p>
          <p className="font-['Inter',sans-serif] text-sm text-[#2563eb] mb-2 cursor-pointer">
            or browse to select
          </p>
          <p className="font-['Inter',sans-serif] text-xs text-[#94a3b8]">
            Supports .zip up to 100 MB
          </p>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={() => void handleStart()}
            disabled={loading || !file}
            className="px-5 py-2.5 rounded-xl font-['Poppins',sans-serif] font-medium text-white text-sm shadow-sm transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ background: "#0891b2" }}
          >
            {loading ? "Generating scores…" : "Generate Scores"}
          </button>
        </div>

        {error && (
          <p className="mt-2 text-sm text-red-600 font-['Inter',sans-serif]">
            {error}
          </p>
        )}

        {result && !error && (
          <>
            <div className="mt-4 flex justify-start">
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-xl font-['Poppins',sans-serif] font-medium text-sm border border-gray-300 bg-white text-[#0f1629] hover:bg-gray-50 transition-colors"
              >
                ← Analyze Another File
              </button>
            </div>
            {result.download_url && (
              <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/80 px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <CheckCircle2 size={18} />
                  </div>
                  <div className="text-sm font-['Inter',sans-serif]">
                    <p className="font-semibold text-emerald-900">
                      {result.status === "success" ? "Score generation complete" : result.status}
                    </p>
                    <p className="text-xs text-emerald-800/90 mt-0.5">
                      Severity: <span className="font-mono">{result.severity ?? "—"}</span>
                      {result.filename && (
                        <> · File: <span className="font-mono truncate max-w-[200px] inline-block align-bottom" title={result.filename}>{result.filename}</span></>
                      )}
                    </p>
                  </div>
                </div>
                <a
                  href={result.download_url}
                  download={result.filename ?? "audited.zip"}
                  className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-['Inter',sans-serif] font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                >
                  Download audited zip
                </a>
              </div>
            )}
            {result.results && (
          <div className="mt-4 grid gap-4 md:grid-cols-3 text-sm font-['Inter',sans-serif]">
            {/* Overall quality card */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-['Poppins',sans-serif] font-semibold tracking-wide text-slate-700">
                  Overall Quality
                </p>
                {result.results.severity && (
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-emerald-50 text-emerald-700">
                    {result.results.severity}
                  </span>
                )}
              </div>
              <p className="text-3xl font-semibold text-slate-900 font-['Poppins',sans-serif]">
                {result.results.quality_score != null
                  ? Number(result.results.quality_score).toFixed(1)
                  : "—"}
                {result.results.quality_score != null && (
                  <span className="ml-1 text-sm text-slate-500">/ 100</span>
                )}
              </p>
              {(result.results.score_before != null ||
                result.results.score_after != null ||
                result.results.penalty_applied != null) && (
                <p className="mt-3 text-sm text-slate-600">
                  Before:{" "}
                  <span className="font-mono">
                    {result.results.score_before != null
                      ? Number(result.results.score_before).toFixed(1)
                      : "—"}
                  </span>{" "}
                  · After:{" "}
                  <span className="font-mono">
                    {result.results.score_after != null
                      ? Number(result.results.score_after).toFixed(1)
                      : "—"}
                  </span>
                  {result.results.penalty_applied != null && (
                    <>
                      {" "}
                      · Penalty:{" "}
                      <span className="font-mono">
                        -{Number(result.results.penalty_applied).toFixed(1)}
                      </span>
                    </>
                  )}
                </p>
              )}
              {(result.results.quality_level || result.results.production_readiness) && (
                <p className="mt-2 text-sm text-slate-600">
                  {result.results.quality_level ?? "—"}
                  {result.results.quality_level && result.results.production_readiness ? " · " : " "}
                  {result.results.production_readiness ?? ""}
                </p>
              )}
            </div>

            {/* Issues summary */}
            {(result.results.total_issues != null ||
              result.results.security_issues != null ||
              result.results.critical_issues != null ||
              result.results.bug_issues != null ||
              result.results.quality_issues != null) && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <p className="text-sm font-['Poppins',sans-serif] font-semibold tracking-wide text-slate-700 mb-2">
                  Issues Summary
                </p>
                <dl className="space-y-1.5 text-sm text-slate-700">
                  <div className="flex justify-between">
                    <dt>Total issues</dt>
                    <dd className="font-mono">
                      {result.results.total_issues ?? 0}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Security</dt>
                    <dd className="font-mono">
                      {result.results.security_issues ?? 0}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Critical</dt>
                    <dd className="font-mono">
                      {result.results.critical_issues ?? 0}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Bugs</dt>
                    <dd className="font-mono">
                      {result.results.bug_issues ?? 0}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Quality</dt>
                    <dd className="font-mono">
                      {result.results.quality_issues ?? 0}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            {/* Project overview: files, languages, metrics */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
              <p className="text-sm font-['Poppins',sans-serif] font-semibold tracking-wide text-slate-700 mb-2">
                Project Overview
              </p>
              {(result.results.total_files != null ||
                result.results.code_files != null) && (
                <p className="text-sm text-slate-700 mb-2">
                  Files:{" "}
                  <span className="font-mono">
                    {result.results.code_files ?? result.results.total_files ?? 0}
                  </span>{" "}
                  code files{" "}
                  {result.results.total_files != null && (
                    <>
                      {" "}
                      of{" "}
                      <span className="font-mono">
                        {result.results.total_files}
                      </span>
                      {" "}total
                    </>
                  )}
                </p>
              )}
              {Array.isArray(result.results.languages_detected) &&
                result.results.languages_detected.length > 0 && (
                  <>
                    <p className="text-sm text-slate-500 mb-1">
                      Languages detected
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {result.results.languages_detected.map((lang) => (
                        <span
                          key={lang}
                          className="inline-flex items-center rounded-full bg-white border border-slate-200 px-2 py-0.5 text-[11px] text-slate-700"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              {result.results.audit_metrics && (
                <>
                  <p className="text-sm text-slate-500 mb-1">
                    Audit metrics
                  </p>
                  <div className="grid grid-cols-3 gap-1 text-xs text-slate-700">
                    <span>
                      Readability:{" "}
                      <span className="font-mono">
                        {result.results.audit_metrics.readability ?? "—"}
                      </span>
                    </span>
                    <span>
                      Maintainability:{" "}
                      <span className="font-mono">
                        {result.results.audit_metrics.maintainability ?? "—"}
                      </span>
                    </span>
                    <span>
                      Security:{" "}
                      <span className="font-mono">
                        {result.results.audit_metrics.security ?? "—"}
                      </span>
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
            )}
          </>
        )}
      </div>

      {/* Severity level list (High / Medium / Low) */}
      <div className="bg-white border border-gray-100 rounded-xl p-6">
        <h3 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-base mb-1 flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#0f7c41]/10 flex items-center justify-center text-[#0f7c41]">
            <CheckCircle2 size={16} />
          </div>
          Severity Level
        </h3>
        <p className="text-[#64748b] text-sm font-['Inter',sans-serif] mb-4">
          Pick how deep and strict the score generation should be.
        </p>

        <div className="space-y-3">
          {SEVERITY_OPTIONS.map((opt) => {
            const isActive = severity === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSeverity(opt.id)}
                className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl border transition-colors cursor-pointer ${
                  isActive
                    ? "border-[#0891b2] bg-[#0891b2] text-white"
                    : "border-gray-200 bg-white hover:border-[#0891b2]/70"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border ${
                    isActive
                      ? "border-white/60 bg-white/10"
                      : "border-[#dbeafe] bg-[#eff6ff]"
                  }`}
                >
                  <span
                    className={`inline-block w-2.5 h-2.5 rounded-full ${
                      isActive ? "bg-white" : "bg-[#0891b2]"
                    }`}
                  />
                </div>

                <div className="flex-1 text-left">
                  <p
                    className={`font-['Poppins',sans-serif] text-sm font-semibold ${
                      isActive ? "text-white" : "text-[#0f1629]"
                    }`}
                  >
                    {opt.title}
                  </p>
                  <p
                    className={`font-['Inter',sans-serif] text-xs mb-0.5 ${
                      isActive ? "text-white/80" : "text-[#64748b]"
                    }`}
                  >
                    {opt.subtitle}
                  </p>
                  <p
                    className={`font-['Inter',sans-serif] text-xs ${
                      isActive ? "text-white/80" : "text-[#94a3b8]"
                    }`}
                  >
                    {opt.description}
                  </p>
                </div>

                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    isActive
                      ? "border-white bg-white/10"
                      : "border-[#cbd5f5] bg-white"
                  }`}
                >
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#0891b2]" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
