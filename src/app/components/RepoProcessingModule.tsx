import React, { useState } from "react";
import {
  GitBranch,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  BarChart3,
  Target,
  Activity,
  Zap,
  CheckCircle2,
  Package,
  Key,
  Loader2,
} from "lucide-react";
import {
  repoProcess,
  privateRepoSsh,
  type RepoProcessParams,
  type RepoProcessResponse,
  type PrivateRepoSshParams,
  type PrivateRepoSshResponse,
} from "../../constant/api";

export type RepoSubmitPayload = RepoProcessResponse | PrivateRepoSshResponse;

export function isPrivateSshPayload(p: RepoSubmitPayload): p is PrivateRepoSshResponse {
  return (p as PrivateRepoSshResponse)?.authentication_method != null;
}

interface RepoProcessingModuleProps {
  color: string;
  disabled: boolean;
  onSubmit: (payload: RepoSubmitPayload) => void;
  autoFix: boolean;
  setAutoFix: (v: boolean) => void;
  organize: boolean;
  setOrganize: (v: boolean) => void;
  includeAudit: boolean;
  setIncludeAudit: (v: boolean) => void;
  pushChanges: boolean;
  setPushChanges: (v: boolean) => void;
  auditSeverity: "high" | "medium" | "low";
  setAuditSeverity: (v: "high" | "medium" | "low") => void;
  processingLevel: "high" | "medium" | "low";
  setProcessingLevel: (v: "high" | "medium" | "low") => void;
}

export function RepoProcessingModule({
  color,
  disabled,
  onSubmit,
  autoFix,
  setAutoFix: _setAutoFix,
  organize,
  setOrganize: _setOrganize,
  includeAudit,
  setIncludeAudit: _setIncludeAudit,
  pushChanges,
  setPushChanges: _setPushChanges,
  auditSeverity,
  setAuditSeverity,
  processingLevel,
  setProcessingLevel,
}: RepoProcessingModuleProps) {
  const [repoTab, setRepoTab] = useState<"public" | "private">("public");
  const [repoUrl, setRepoUrl] = useState("");
  const [branch, setBranch] = useState("main");
  const [accessToken, setAccessToken] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [targetBranch, setTargetBranch] = useState<"same" | "new">("same");
  const [newBranchName, setNewBranchName] = useState("");
  const [commitMessage, setCommitMessage] = useState("Auto fix and organize code");
  const [sshUrl, setSshUrl] = useState("");
  const [authMethod, setAuthMethod] = useState<"token" | "ssh">("token");
  const [sshKeyContent, setSshKeyContent] = useState("");
  const [gitUsername, setGitUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Audit severity info
  const auditInfo: Record<"high" | "medium" | "low", { useCase: string; time: string; tests: string }> = {
    high: {
      useCase: "Production-critical applications requiring comprehensive testing",
      time: "15-25 minutes",
      tests: "E2E tests, unit tests, security scans, performance analysis",
    },
    medium: {
      useCase: "Development and staging environments with moderate requirements",
      time: "8-15 minutes",
      tests: "Integration tests, security scans, bug detection",
    },
    low: {
      useCase: "Quick quality checks and basic security validation",
      time: "3-8 minutes",
      tests: "Basic security scanning and code style checks",
    },
  };

  // Processing level info
  const processingInfo: Record<"high" | "medium" | "low", { description: string; features: string; time: string }> = {
    high: {
      description: "Comprehensive deep analysis with maximum fixes and optimizations",
      features: "Advanced refactoring, performance optimization, full security audit, architecture improvements",
      time: "20-30 minutes",
    },
    medium: {
      description: "Balanced processing with standard fixes and organization",
      features: "Code fixes, structure organization, security checks, basic optimizations",
      time: "10-18 minutes",
    },
    low: {
      description: "Fast processing with essential fixes only",
      features: "Critical bug fixes, basic formatting, quick security scan",
      time: "5-10 minutes",
    },
  };

  const isFormValid = () => {
    const url = repoUrl.trim() || sshUrl.trim();
    if (!url) return false;
    if (repoTab === "private") {
      if (authMethod === "token" && !accessToken.trim()) return false;
      if (authMethod === "ssh" && !sshKeyContent.trim()) return false;
    }
    if (targetBranch === "new" && !newBranchName.trim()) return false;
    return true;
  };

  const parseFieldError = (message: string): { field: string | null; msg: string } => {
    const lower = message.toLowerCase();
    if (lower.includes("repository not found") || lower.includes("repo not found") || lower.includes("could not find repository") || lower.includes("repository url") || lower.includes("invalid url") || lower.includes("not a valid") || lower.includes("clone") || lower.includes("does not exist"))
      return { field: "repoUrl", msg: message };
    if (lower.includes("branch") && (lower.includes("not found") || lower.includes("does not exist") || lower.includes("invalid")))
      return { field: "branch", msg: message };
    if (lower.includes("token") || lower.includes("unauthorized") || lower.includes("authentication") || lower.includes("403") || lower.includes("401") || lower.includes("bad credentials"))
      return { field: "accessToken", msg: message };
    if (lower.includes("ssh") || lower.includes("private key") || lower.includes("key"))
      return { field: "sshKey", msg: message };
    return { field: null, msg: message };
  };

  const handleSubmit = async () => {
    if (!isFormValid()) {
      setError("Please fill in all required repository details.");
      return;
    }

    setError(null);
    setFieldErrors({});
    setLoading(true);

    const url = (repoUrl.trim() || sshUrl.trim()).trim();
    const baseBranch = branch.trim() || "main";
    const finalTargetBranch =
      targetBranch === "same"
        ? baseBranch
        : (newBranchName.trim() || `${baseBranch}-processed`);

    const severity: "high" | "medium" | "low" = auditSeverity;
    const commit = commitMessage.trim() || undefined;
    const token = accessToken.trim() || undefined;
    const gitUser = gitUsername.trim() || undefined;

    try {
      if (repoTab === "public" || (repoTab === "private" && authMethod === "token")) {
        // Public repository or private with access token -> /repo-process
        const params: RepoProcessParams = {
          repository_url: url,
          branch: baseBranch,
          target_branch: finalTargetBranch,
          auto_fix: autoFix,
          organize,
          push_changes: pushChanges,
          include_audit: includeAudit,
          fix_severity: severity,
          use_enhanced: true,
          commit_message: commit,
        };
        if (token) {
          params.access_token = token;
        }
        const res = await repoProcess(params);
        onSubmit(res);
      } else {
        // Private repository with SSH key -> /private-repo-ssh
        const payload: PrivateRepoSshParams = {
          ssh_repo_url: url,
          ssh_key_content: sshKeyContent.trim(),
          auto_fix: autoFix,
          organize,
          push_changes: pushChanges,
          branch: baseBranch,
          target_branch: finalTargetBranch,
          include_audit: includeAudit,
          audit_severity: severity,
          commit_message: commit,
        };
        if (token) {
          payload.access_token = token;
        }
        if (gitUser) {
          payload.git_username = gitUser;
        }
        const res = await privateRepoSsh(payload);
        onSubmit(res);
      }
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Repo process request failed.";
      const { field, msg } = parseFieldError(message);
      if (field) {
        setFieldErrors({ [field]: msg });
        setError(null);
      } else {
        setError(msg);
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Section 1: Repository Source */}
      <div className="bg-white border border-gray-100 p-6 space-y-4" style={{ borderRadius: "8px" }}>
        <div>
          <h3 className="text-sm font-['Inter',sans-serif] text-[#0f1629] mb-1" style={{ fontWeight: 600 }}>
            Repository Source
          </h3>
          <p className="text-[13px] text-[#64748b] font-['Inter',sans-serif]">
            Auto fix, organize, and audit code directly from Git repositories
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-gray-200">
          <button
            onClick={() => setRepoTab("public")}
            disabled={disabled}
            className={`px-4 py-2.5 text-[13px] font-['Inter',sans-serif] transition-all border-b-2 ${
              repoTab === "public"
                ? "text-[#0f1629] border-current"
                : "text-[#94a3b8] border-transparent hover:text-[#64748b]"
            }`}
            style={repoTab === "public" ? { fontWeight: 600, borderColor: color } : { fontWeight: 500 }}
          >
            <div className="flex items-center gap-2">
              <Globe size={14} />
              Public Repository
            </div>
          </button>
          <button
            onClick={() => setRepoTab("private")}
            disabled={disabled}
            className={`px-4 py-2.5 text-[13px] font-['Inter',sans-serif] transition-all border-b-2 ${
              repoTab === "private"
                ? "text-[#0f1629] border-current"
                : "text-[#94a3b8] border-transparent hover:text-[#64748b]"
            }`}
            style={repoTab === "private" ? { fontWeight: 600, borderColor: color } : { fontWeight: 500 }}
          >
            <div className="flex items-center gap-2">
              <Lock size={14} />
              Private Repository
            </div>
          </button>
        </div>

        {/* Public Tab */}
        {repoTab === "public" && (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                Repository URL
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]">
                  <GitBranch size={16} />
                </div>
                <input
                  type="url"
                  value={repoUrl}
                  onChange={(e) => { setRepoUrl(e.target.value); if (fieldErrors.repoUrl) setFieldErrors(p => ({ ...p, repoUrl: "" })); }}
                  placeholder="https://github.com/user/repo"
                  disabled={disabled}
                  className={`w-full pl-10 pr-4 py-3 border bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-mono text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50 ${fieldErrors.repoUrl ? "border-red-400" : "border-gray-200"}`}
                  style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
                />
              </div>
              {fieldErrors.repoUrl && (
                <p className="text-[12px] text-red-600 mt-1.5 font-['Inter',sans-serif] flex items-center gap-1">
                  <span>⚠</span> {fieldErrors.repoUrl}
                </p>
              )}
            </div>
            
            <div>
              <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                SSH Repository URL
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]">
                  <Key size={16} />
                </div>
                <input
                  type="text"
                  value={sshUrl}
                  onChange={(e) => setSshUrl(e.target.value)}
                  placeholder="git@github.com:user/repo.git"
                  disabled={disabled}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-mono text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50"
                  style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                Access Token (Optional)
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]">
                  <Key size={16} />
                </div>
                <input
                  type="password"
                  value={accessToken}
                  onChange={(e) => { setAccessToken(e.target.value); if (fieldErrors.accessToken) setFieldErrors(p => ({ ...p, accessToken: "" })); }}
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                  disabled={disabled}
                  className={`w-full pl-10 pr-4 py-3 border bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-mono text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50 ${fieldErrors.accessToken ? "border-red-400" : "border-gray-200"}`}
                  style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
                />
              </div>
              {fieldErrors.accessToken && (
                <p className="text-[12px] text-red-600 mt-1.5 font-['Inter',sans-serif] flex items-center gap-1">
                  <span>⚠</span> {fieldErrors.accessToken}
                </p>
              )}
              <p className="text-[11px] text-[#94a3b8] mt-1.5 font-['Inter',sans-serif]">
                For private repositories or rate limit increases
              </p>
            </div>
            
            <div>
              <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                Branch
              </label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="main"
                disabled={disabled}
                className="w-full px-4 py-3 border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50"
                style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
              />
              {fieldErrors.branch && (
                <p className="text-[12px] text-red-600 mt-1.5 font-['Inter',sans-serif] flex items-center gap-1">
                  <span>⚠</span> {fieldErrors.branch}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Private Tab */}
        {repoTab === "private" && (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                Repository URL (HTTPS or SSH)
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8]">
                  <GitBranch size={16} />
                </div>
                <input
                  type="text"
                  value={repoUrl}
                  onChange={(e) => { setRepoUrl(e.target.value); if (fieldErrors.repoUrl) setFieldErrors(p => ({ ...p, repoUrl: "" })); }}
                  placeholder="https://github.com/user/repo or git@github.com:user/repo.git"
                  disabled={disabled}
                  className={`w-full pl-10 pr-4 py-3 border bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-mono text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50 ${fieldErrors.repoUrl ? "border-red-400" : "border-gray-200"}`}
                  style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
                />
              </div>
              {fieldErrors.repoUrl && (
                <p className="text-[12px] text-red-600 mt-1.5 font-['Inter',sans-serif] flex items-center gap-1">
                  <span>⚠</span> {fieldErrors.repoUrl}
                </p>
              )}
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[1px] text-[#94a3b8] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 600 }}>
                Authentication
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setAuthMethod("token")}
                  disabled={disabled}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-['Inter',sans-serif] border transition-all cursor-pointer ${
                    authMethod === "token"
                      ? "border-transparent text-white"
                      : "border-gray-200 text-[#64748b] bg-white hover:bg-gray-50"
                  }`}
                  style={authMethod === "token" ? { fontWeight: 600, background: color } : { fontWeight: 500 }}
                >
                  <Key size={14} />
                  Access Token
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMethod("ssh")}
                  disabled={disabled}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13px] font-['Inter',sans-serif] border transition-all cursor-pointer ${
                    authMethod === "ssh"
                      ? "border-transparent text-white"
                      : "border-gray-200 text-[#64748b] bg-white hover:bg-gray-50"
                  }`}
                  style={authMethod === "ssh" ? { fontWeight: 600, background: color } : { fontWeight: 500 }}
                >
                  <Lock size={14} />
                  SSH Key
                </button>
              </div>
            </div>
            {authMethod === "token" && (
              <div>
                <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                  Access Token
                </label>
                <div className="relative">
                  <input
                    type={showToken ? "text" : "password"}
                    value={accessToken}
                    onChange={(e) => { setAccessToken(e.target.value); if (fieldErrors.accessToken) setFieldErrors(p => ({ ...p, accessToken: "" })); }}
                    placeholder="ghp_xxxxxxxxxxxx or glpat-xxxxxxxxxxxx"
                    disabled={disabled}
                    className={`w-full px-4 py-3 pr-10 border bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-mono text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50 ${fieldErrors.accessToken ? "border-red-400" : "border-gray-200"}`}
                    style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
                  />
                  <button
                    type="button"
                    onClick={() => setShowToken(!showToken)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#64748b] cursor-pointer"
                  >
                    {showToken ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {fieldErrors.accessToken && (
                  <p className="text-[12px] text-red-600 mt-1.5 font-['Inter',sans-serif] flex items-center gap-1">
                    <span>⚠</span> {fieldErrors.accessToken}
                  </p>
                )}
              </div>
            )}
            {authMethod === "ssh" && (
              <>
                <div>
                  <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                    SSH Private Key Content
                  </label>
                  <textarea
                    value={sshKeyContent}
                    onChange={(e) => { setSshKeyContent(e.target.value); if (fieldErrors.sshKey) setFieldErrors(p => ({ ...p, sshKey: "" })); }}
                    placeholder={"-----BEGIN OPENSSH PRIVATE KEY-----\n...\n-----END OPENSSH PRIVATE KEY-----"}
                    disabled={disabled}
                    rows={5}
                    className={`w-full px-4 py-3 border bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-mono text-xs focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50 resize-y ${fieldErrors.sshKey ? "border-red-400" : "border-gray-200"}`}
                    style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
                  />
                  {fieldErrors.sshKey && (
                    <p className="text-[12px] text-red-600 mt-1.5 font-['Inter',sans-serif] flex items-center gap-1">
                      <span>⚠</span> {fieldErrors.sshKey}
                    </p>
                  )}
                  <p className="text-[11px] text-[#94a3b8] mt-1.5 font-['Inter',sans-serif]">
                    Paste your private key (PEM format). Used locally and never stored.
                  </p>
                </div>
                <div>
                  <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                    Git username (optional)
                  </label>
                  <input
                    type="text"
                    value={gitUsername}
                    onChange={(e) => setGitUsername(e.target.value)}
                    placeholder="Git username for commit attribution"
                    disabled={disabled}
                    className="w-full px-4 py-3 border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50"
                    style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
                  />
                </div>
              </>
            )}
            <div>
              <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
                Branch
              </label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="main"
                disabled={disabled}
                className="w-full px-4 py-3 border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50"
                style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
              />
              {fieldErrors.branch && (
                <p className="text-[12px] text-red-600 mt-1.5 font-['Inter',sans-serif] flex items-center gap-1">
                  <span>⚠</span> {fieldErrors.branch}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* NEW: Processing Level Selection - Always Visible */}
      <div className="bg-white border border-gray-100 p-6 space-y-4" style={{ borderRadius: "8px" }}>
        <div>
          <h3 className="text-sm font-['Inter',sans-serif] text-[#0f1629] mb-1" style={{ fontWeight: 600 }}>
            Processing Level
          </h3>
          <p className="text-[13px] text-[#64748b] font-['Inter',sans-serif]">
            Select the depth and comprehensiveness of code analysis and fixes
          </p>
        </div>

        {/* Level Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Low */}
          <button
            onClick={() => setProcessingLevel("low")}
            disabled={disabled}
            className={`p-4 border-2 rounded-lg text-left transition-all cursor-pointer hover:shadow-md ${
              processingLevel === "low"
                ? "border-current shadow-sm"
                : "border-gray-200 hover:border-gray-300"
            }`}
            style={processingLevel === "low" ? { borderColor: color } : {}}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={processingLevel === "low" ? { background: `${color}15`, color } : { background: "#f1f5f9", color: "#94a3b8" }}
              >
                <Zap size={16} />
              </div>
              <div className="text-sm font-['Inter',sans-serif] text-[#0f1629]" style={{ fontWeight: 600 }}>
                Low
              </div>
            </div>
            <div className="text-[12px] text-[#64748b] font-['Inter',sans-serif] mb-2">
              {processingInfo.low.description}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#94a3b8] font-['Inter',sans-serif]">
              <Activity size={11} />
              {processingInfo.low.time}
            </div>
          </button>

          {/* Medium */}
          <button
            onClick={() => setProcessingLevel("medium")}
            disabled={disabled}
            className={`p-4 border-2 rounded-lg text-left transition-all cursor-pointer hover:shadow-md ${
              processingLevel === "medium"
                ? "border-current shadow-sm"
                : "border-gray-200 hover:border-gray-300"
            }`}
            style={processingLevel === "medium" ? { borderColor: color } : {}}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={processingLevel === "medium" ? { background: `${color}15`, color } : { background: "#f1f5f9", color: "#94a3b8" }}
              >
                <Activity size={16} />
              </div>
              <div className="text-sm font-['Inter',sans-serif] text-[#0f1629]" style={{ fontWeight: 600 }}>
                Medium
              </div>
            </div>
            <div className="text-[12px] text-[#64748b] font-['Inter',sans-serif] mb-2">
              {processingInfo.medium.description}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#94a3b8] font-['Inter',sans-serif]">
              <Activity size={11} />
              {processingInfo.medium.time}
            </div>
          </button>

          {/* High */}
          <button
            onClick={() => setProcessingLevel("high")}
            disabled={disabled}
            className={`p-4 border-2 rounded-lg text-left transition-all cursor-pointer hover:shadow-md ${
              processingLevel === "high"
                ? "border-current shadow-sm"
                : "border-gray-200 hover:border-gray-300"
            }`}
            style={processingLevel === "high" ? { borderColor: color } : {}}
          >
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={processingLevel === "high" ? { background: `${color}15`, color } : { background: "#f1f5f9", color: "#94a3b8" }}
              >
                <Target size={16} />
              </div>
              <div className="text-sm font-['Inter',sans-serif] text-[#0f1629]" style={{ fontWeight: 600 }}>
                High
              </div>
            </div>
            <div className="text-[12px] text-[#64748b] font-['Inter',sans-serif] mb-2">
              {processingInfo.high.description}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-[#94a3b8] font-['Inter',sans-serif]">
              <Activity size={11} />
              {processingInfo.high.time}
            </div>
          </button>
        </div>

        {/* Selected Level Details */}
        <div className="bg-gradient-to-br from-blue-50/40 to-indigo-50/20 border border-blue-100/50 p-4 rounded-lg">
          <div className="text-[11px] uppercase tracking-[1px] text-[#94a3b8] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 600 }}>
            Selected Level Features
          </div>
          <div className="text-[13px] text-[#393939] font-['Inter',sans-serif]">
            {processingInfo[processingLevel].features}
          </div>
        </div>
      </div>

      {/* Section 2: Audit Configuration (visible when Include Quality Audit is on) */}
      {includeAudit && (
        <div className="bg-white border border-gray-100 p-6 space-y-4" style={{ borderRadius: "8px" }}>
          <div className="flex items-center gap-2">
            <BarChart3 size={16} style={{ color }} />
            <h3 className="text-sm font-['Inter',sans-serif] text-[#0f1629]" style={{ fontWeight: 600 }}>
              Audit Configuration
            </h3>
          </div>

          {/* Segmented control */}
          <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
            <button
              onClick={() => setAuditSeverity("low")}
              disabled={disabled}
              className={`flex-1 px-4 py-2.5 text-[13px] font-['Inter',sans-serif] transition-all flex items-center justify-center gap-2 ${
                auditSeverity === "low"
                  ? "bg-white text-[#0f1629] shadow-sm"
                  : "text-[#64748b] hover:text-[#393939]"
              }`}
              style={
                auditSeverity === "low"
                  ? { fontWeight: 600, borderRadius: "6px" }
                  : { fontWeight: 500, borderRadius: "6px" }
              }
            >
              <Zap size={14} />
              Low
            </button>
            <button
              onClick={() => setAuditSeverity("medium")}
              disabled={disabled}
              className={`flex-1 px-4 py-2.5 text-[13px] font-['Inter',sans-serif] transition-all flex items-center justify-center gap-2 ${
                auditSeverity === "medium"
                  ? "bg-white text-[#0f1629] shadow-sm"
                  : "text-[#64748b] hover:text-[#393939]"
              }`}
              style={
                auditSeverity === "medium"
                  ? { fontWeight: 600, borderRadius: "6px" }
                  : { fontWeight: 500, borderRadius: "6px" }
              }
            >
              <Activity size={14} />
              Medium
            </button>
            <button
              onClick={() => setAuditSeverity("high")}
              disabled={disabled}
              className={`flex-1 px-4 py-2.5 text-[13px] font-['Inter',sans-serif] transition-all flex items-center justify-center gap-2 ${
                auditSeverity === "high"
                  ? "bg-white text-[#0f1629] shadow-sm"
                  : "text-[#64748b] hover:text-[#393939]"
              }`}
              style={
                auditSeverity === "high"
                  ? { fontWeight: 600, borderRadius: "6px" }
                  : { fontWeight: 500, borderRadius: "6px" }
              }
            >
              <Target size={14} />
              High
            </button>
          </div>

          {/* Dynamic info panel */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 p-4 space-y-3" style={{ borderRadius: "8px" }}>
            <div>
              <div className="text-[11px] uppercase tracking-[1px] text-[#94a3b8] mb-1 font-['Inter',sans-serif]" style={{ fontWeight: 600 }}>
                Use Case
              </div>
              <div className="text-[13px] text-[#393939] font-['Inter',sans-serif]">
                {auditInfo[auditSeverity].useCase}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[1px] text-[#94a3b8] mb-1 font-['Inter',sans-serif]" style={{ fontWeight: 600 }}>
                Estimated Execution Time
              </div>
              <div className="text-[13px] text-[#393939] font-['Inter',sans-serif]">
                {auditInfo[auditSeverity].time}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[1px] text-[#94a3b8] mb-1 font-['Inter',sans-serif]" style={{ fontWeight: 600 }}>
                Tests Included
              </div>
              <div className="text-[13px] text-[#393939] font-['Inter',sans-serif]">
                {auditInfo[auditSeverity].tests}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section 3: Execution Settings */}
      <div className="bg-white border border-gray-100 p-6 space-y-4" style={{ borderRadius: "8px" }}>
        <h3 className="text-sm font-['Inter',sans-serif] text-[#0f1629] mb-1" style={{ fontWeight: 600 }}>
          Execution Settings
        </h3>
        <p className="text-[13px] text-[#64748b] font-['Inter',sans-serif] mb-4">
          Configure where to apply changes and how to commit them.
        </p>

        <div>
          <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
            Target Branch for Changes
          </label>
          <select
            value={targetBranch}
            onChange={(e) => setTargetBranch(e.target.value as "same" | "new")}
            disabled={disabled}
            className="w-full px-4 py-3 border border-gray-200 bg-[#f9fafb] text-[#0f1629] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50"
            style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
          >
            <option value="same">Same branch</option>
            <option value="new">New branch</option>
          </select>
        </div>

        {targetBranch === "new" && (
          <div>
            <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
              New Branch Name
            </label>
            <input
              type="text"
              value={newBranchName}
              onChange={(e) => setNewBranchName(e.target.value)}
              placeholder={`e.g. ${branch}-processed`}
              disabled={disabled}
              className="w-full px-4 py-3 border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50"
              style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
            />
          </div>
        )}

        <div>
          <label className="block text-sm text-[#393939] mb-2 font-['Inter',sans-serif]" style={{ fontWeight: 500 }}>
            Commit Message
          </label>
          <input
            type="text"
            value={commitMessage}
            onChange={(e) => setCommitMessage(e.target.value)}
            placeholder="Auto fix and organize code"
            disabled={disabled}
            className="w-full px-4 py-3 border border-gray-200 bg-[#f9fafb] text-[#0f1629] placeholder:text-[#b4bfcc] font-['Inter',sans-serif] text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all disabled:opacity-50"
            style={{ borderRadius: "8px", "--tw-ring-color": `${color}33` } as React.CSSProperties}
          />
        </div>
      </div>

      {/* Section 4: Action Area */}
      {error && (
        <div
          className="p-4 rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm font-['Inter',sans-serif]"
          style={{ borderRadius: "8px" }}
        >
          {error}
        </div>
      )}
      <div className="flex gap-3">
        <button
          onClick={() => void handleSubmit()}
          disabled={disabled || loading || !isFormValid()}
          className="flex-1 py-3.5 text-white font-['Inter',sans-serif] cursor-pointer hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm"
          style={{ fontWeight: 600, background: color, borderRadius: "8px" }}
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Processing…
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Start Repository Processing
            </>
          )}
        </button>
      </div>

      {/* Footer: Processing Steps Preview */}
      <div className="bg-white border border-gray-100 p-6" style={{ borderRadius: "8px" }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100" style={{ color }}>
            <CheckCircle2 size={18} />
          </div>
          <span className="text-sm text-[#0f1629] font-['Inter',sans-serif]" style={{ fontWeight: 600 }}>
            Processing Steps Preview
          </span>
        </div>
        <div className="flex flex-wrap gap-3">
          {["Clone repository", "Analyze code", "Apply fixes", "Organize structure", "Commit and push"].map((step, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 border border-gray-200 text-[13px] text-[#0f1629] font-['Inter',sans-serif]"
              style={{ borderRadius: "10px", fontWeight: 500 }}
            >
              <div className="w-6 h-6 rounded-full flex items-center justify-center bg-white border border-gray-200 shrink-0" style={{ color }}>
                <CheckCircle2 size={14} strokeWidth={2.5} />
              </div>
              {step}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}