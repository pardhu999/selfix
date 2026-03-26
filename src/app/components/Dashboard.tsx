import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "./AuthContext";
import { ZipFileProcessingModule } from "./ZipFileProcessingModule";
import { ScoreGenModule } from "./ScoreGenModule";
import { GitBranch, Wrench, BarChart3, Sparkles, CheckCircle2, Link2, Lock, Key, Eye, EyeOff, Globe, X, Menu, LogOut, Zap, Activity, Target, TrendingUp, Package } from "lucide-react";
import {
  repoProcess,
  privateRepoSsh,
  zipProcess,
  auditTiered,
  type RepoProcessParams,
  type RepoProcessResponse,
  type PrivateRepoSshParams,
  type PrivateRepoSshResponse,
  type ZipProcessParams,
  type ZipProcessResponse,
  type AuditTieredResponse,
} from "../../constant/api";

type DashboardPanel = "repository" | "zip" | "scoregen";

// ─── Sidebar feature definitions (names must be: Repository, ZIP File, Score Gen) ───
const SIDEBAR_FEATURES: {
  id: DashboardPanel;
  shortLabel: string;
  sublabel: string;
  icon: React.ReactNode;
  color: string;
}[] = [
  { id: "repository", shortLabel: "Repository", sublabel: "Git repository", icon: <GitBranch size={18} />, color: "#2563eb" },
  { id: "zip", shortLabel: "ZIP File", sublabel: "ZIP upload", icon: <Wrench size={18} />, color: "#0f7c41" },
  { id: "scoregen", shortLabel: "Score Gen", sublabel: "Quality analysis", icon: <BarChart3 size={18} />, color: "#0891b2" },
];

function mapRepoErrorMessage(raw: string): string {
  const msg = raw || "";
  const lower = msg.toLowerCase();

  if (lower.includes("url rejected: bad hostname") || lower.includes("bad hostname") || lower.includes("invalid url")) {
    return "The repository URL is invalid. Please enter a valid HTTPS or SSH URL (e.g. https://github.com/user/repo or git@github.com:user/repo.git).";
  }

  if (lower.includes("authentication failed") || lower.includes("could not read username") || lower.includes("access denied") || lower.includes("permission denied") || lower.includes("401") || lower.includes("403")) {
    return "Access was denied. If this is a private repository, use the Private Repository tab and enter your Access Token or SSH key. If it is a public repository, use the Public Repository tab.";
  }

  if (lower.includes("repository not found") || lower.includes("not found") || lower.includes("404")) {
    return "Repository not found. Please check the repository URL and that you have access to it.";
  }

  if (lower.includes("exit code(128)") || lower.includes("fatal:") || lower.includes("could not clone")) {
    return "We could not clone the repository. Please check the repository URL, branch name, and your credentials.";
  }

  if (lower.includes("invalid") || lower.includes("bad") || lower.includes("failed") || lower.includes("error")) {
    return "The repository details appear to be invalid. Please check the repository URL, branch name, and your credentials, then try again.";
  }

  return "Something went wrong while processing the repository. Please check your repository URL, branch, and credentials, then try again.";
}

export function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePanel, setActivePanel] = useState<DashboardPanel>("repository");
  const [repoType, setRepoType] = useState<"public" | "private">("public");
  const [privateAuthMethod, setPrivateAuthMethod] = useState<"token" | "ssh">("token");
  const [showAccessToken, setShowAccessToken] = useState(false);
  const [repoUrl, setRepoUrl] = useState("");
  const [sshUrl, setSshUrl] = useState("");
  const [accessToken, setAccessToken] = useState("");
  const [sshKeyContent, setSshKeyContent] = useState("");
  const [branchName, setBranchName] = useState("");
  const [processingLevel, setProcessingLevel] = useState<"low" | "medium" | "high">("medium");
  const [targetBranchOption, setTargetBranchOption] = useState<"same" | "new">("same");
  const [targetBranch, setTargetBranch] = useState("");
  const [commitMessage, setCommitMessage] = useState("Auto fix and organize code");
  const [repoLoading, setRepoLoading] = useState(false);
  const [repoError, setRepoError] = useState<string | null>(null);
  const [repoResult, setRepoResult] = useState<RepoProcessResponse | PrivateRepoSshResponse | null>(null);
  const [repoStepIndex, setRepoStepIndex] = useState(0);
  const [repoProgress, setRepoProgress] = useState(0);
  const [showTargetBranchHint, setShowTargetBranchHint] = useState(false);
  const [showAllRepoFixes, setShowAllRepoFixes] = useState(false);

  // ZIP panel animation is only a client-side preview; keep constant in sync with ZipFileProcessingModule.
  const ZIP_PROCESSING_STEPS_LENGTH = 5;

  // ─── ZIP File Processing (persist across panel switching) ──────────────────
  const [zipProcessingLevel, setZipProcessingLevel] = useState<"low" | "medium" | "high">("medium");
  const [zipFile, setZipFile] = useState<File | null>(null);
  const [zipLoading, setZipLoading] = useState(false);
  const [zipError, setZipError] = useState<string | null>(null);
  const [zipResult, setZipResult] = useState<ZipProcessResponse | null>(null);
  const [zipStepIndex, setZipStepIndex] = useState(0);
  const [zipProgress, setZipProgress] = useState(0);

  // ─── Score Generator (persist across panel switching) ──────────────────────
  const [scoreSeverity, setScoreSeverity] = useState<"high" | "medium" | "low">("medium");
  const [scoreFile, setScoreFile] = useState<File | null>(null);
  const [scoreLoading, setScoreLoading] = useState(false);
  const [scoreError, setScoreError] = useState<string | null>(null);
  const [scoreResult, setScoreResult] = useState<AuditTieredResponse | null>(null);

  const displayName = user?.name || (user?.email ? user.email.split("@")[0] : "User");

  const repoProcessingSteps = [
    "Clone repository",
    "Analyze code",
    "Apply fixes",
    "Organize structure",
    "Commit and push",
  ];

  const handleBranchChange = (value: string) => {
    // Allow only alphabets and numbers in branch input
    const sanitized = value.replace(/[^a-zA-Z0-9]/g, "");
    setBranchName(sanitized);
  };

  const handleTargetBranchChange = (value: string) => {
    // Allow only alphabets and numbers in target/new branch input
    const sanitized = value.replace(/[^a-zA-Z0-9]/g, "");
    setTargetBranch(sanitized);
  };

  const handleCommitMessageChange = (value: string) => {
    // Allow only alphabets (and spaces) in commit message
    const sanitized = value.replace(/[^a-zA-Z\s]/g, "");
    setCommitMessage(sanitized);
  };

  const isRepoFormValid = (() => {
    const hasUrl = (repoUrl.trim() || sshUrl.trim()).length > 0;
    const hasBranch = branchName.trim().length > 0;
    const hasTargetBranchName = targetBranch.trim().length > 0;
    const hasCommitMessage = commitMessage.trim().length > 0;
    if (!hasUrl || !hasBranch || !hasTargetBranchName || !hasCommitMessage) return false;
    if (repoType === "private") {
      if (privateAuthMethod === "token" && !accessToken.trim()) return false;
      if (privateAuthMethod === "ssh" && !sshKeyContent.trim()) return false;
    }
    return true;
  })();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const resetRepoForm = () => {
    setRepoUrl("");
    setSshUrl("");
    setAccessToken("");
    setSshKeyContent("");
    setBranchName("");
    setTargetBranchOption("same");
    setTargetBranch("");
    setRepoError(null);
    setRepoResult(null);
    setShowAllRepoFixes(false);
  };

  const handleChangeRepoType = (type: "public" | "private") => {
    setRepoType(type);
    resetRepoForm();
  };

  type FixAppliedItem = { file: string; status: string; issues: number };

  const normalizeRepoFixedFilePath = (rawPath: string): string => {
    const unix = rawPath.replace(/\\/g, "/");
    const extractedIdx = unix.indexOf("/extracted/");
    if (extractedIdx >= 0) {
      const after = unix.slice(extractedIdx + "/extracted/".length);
      return after.length > 120 ? `...${after.slice(-117)}` : after;
    }
    const srcIdx = unix.indexOf("/src/");
    if (srcIdx >= 0) {
      const fromSrc = unix.slice(srcIdx + 1); // keep "src/..."
      return fromSrc.length > 120 ? `...${fromSrc.slice(-117)}` : fromSrc;
    }
    return unix.length > 120 ? `...${unix.slice(-117)}` : unix;
  };

  const extractRepoFixesApplied = (res: RepoProcessResponse | PrivateRepoSshResponse | null): FixAppliedItem[] => {
    if (!res) return [];
    const raw = (res as unknown as { results?: { auto_fix?: { fixes_applied?: unknown } } }).results?.auto_fix?.fixes_applied;
    if (!Array.isArray(raw)) return [];

    const items: FixAppliedItem[] = [];
    for (const entry of raw) {
      if (!entry || typeof entry !== "object") continue;
      const e = entry as Record<string, unknown>;
      const file = typeof e.file === "string" ? e.file : null;
      const status = typeof e.status === "string" ? e.status : null;
      const issues =
        typeof e.issues === "number" ? e.issues : typeof e.issues === "string" ? Number(e.issues) : null;
      if (!file || !status || issues == null || Number.isNaN(issues)) continue;
      items.push({ file, status, issues });
    }
    return items;
  };

  const repoFixes = extractRepoFixesApplied(repoResult);

  const handleStartRepositoryProcessing = async () => {
    const trimmedRepoUrl = repoUrl.trim();
    const trimmedSshUrl = sshUrl.trim();
    const repository_url = (trimmedRepoUrl || trimmedSshUrl).trim();

    // Friendly, mode‑specific validation messages
    if (!repository_url) {
      if (repoType === "private") {
        setRepoError("Please enter a repository URL (HTTPS or SSH) for the private repository.");
      } else {
        setRepoError("Please enter a repository URL (HTTPS or SSH) for the public repository.");
      }
      return;
    }

    if (repoType === "private") {
      if (privateAuthMethod === "token" && !accessToken.trim()) {
        setRepoError("Please enter your Access Token to connect to the private repository.");
        return;
      }
      if (privateAuthMethod === "ssh" && !sshKeyContent.trim()) {
        setRepoError("Please paste your SSH private key to connect to the private repository.");
        return;
      }
    }

    if (!branchName.trim()) {
      setRepoError("Please enter a branch name (e.g. main or master).");
      return;
    }

    if (!targetBranch.trim()) {
      setRepoError("Please enter a target branch name.");
      return;
    }

    if (!commitMessage.trim()) {
      setRepoError("Please enter a commit message.");
      return;
    }

    const finalBranch = branchName.trim() || "main";
    const finalTargetBranch = targetBranch.trim() || finalBranch;

    const auditSeverity: RepoProcessParams["audit_severity"] =
      processingLevel === "high" ? "high" : processingLevel === "low" ? "low" : "medium";

    setRepoError(null);
    setRepoResult(null);
    setRepoStepIndex(0);
    setRepoProgress(5);
    setRepoLoading(true);
    try {
      if (repoType === "public" || (repoType === "private" && privateAuthMethod === "token")) {
        // Public repo, or private repo using HTTPS + access token -> /repo-process
        const params: RepoProcessParams = {
          repository_url,
          branch: finalBranch,
          target_branch: finalTargetBranch,
          auto_fix: true,
          organize: true,
          push_changes: true,
          include_audit: true,
          audit_severity: auditSeverity,
          commit_message: commitMessage,
        };
        if (accessToken.trim()) {
          params.access_token = accessToken.trim();
        }
        const res = await repoProcess(params);
        setRepoResult(res);
      } else {
        // Private repo with SSH key -> /private-repo-ssh
        if (!sshKeyContent.trim()) {
          setRepoError("Please paste your SSH private key.");
          return;
        }
        const payload: PrivateRepoSshParams = {
          ssh_repo_url: repository_url,
          ssh_key_content: sshKeyContent.trim(),
          auto_fix: true,
          organize: true,
          push_changes: true,
          branch: finalBranch,
          target_branch: finalTargetBranch,
          include_audit: true,
          audit_severity: auditSeverity,
          commit_message: commitMessage,
        };
        if (accessToken.trim()) {
          payload.access_token = accessToken.trim();
        }
        // git_username is optional – we don't collect it in this UI yet
        const res = await privateRepoSsh(payload);
        setRepoResult(res);
      }

      setRepoProgress(100);
      setRepoStepIndex(repoProcessingSteps.length - 1);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to process repository.";
      setRepoError(mapRepoErrorMessage(message));
    } finally {
      setRepoLoading(false);
    }
  };

  const resetZipModule = () => {
    setZipFile(null);
    setZipResult(null);
    setZipError(null);
    setZipStepIndex(0);
    setZipProgress(0);
    setZipProcessingLevel("medium");
    setZipLoading(false);
  };

  const handleStartZipProcessing = async () => {
    if (!zipFile) {
      setZipError("Please upload a .zip file first.");
      return;
    }
    if (zipFile.size === 0) {
      setZipError("ZIP file is empty. Please upload a non-empty archive.");
      setZipFile(null);
      return;
    }

    const params: ZipProcessParams = {
      auto_fix: true,
      organize: true,
      include_audit: true,
      fix_severity: zipProcessingLevel === "high" ? "high" : zipProcessingLevel === "low" ? "low" : "medium",
      use_enhanced: true,
    };

    setZipError(null);
    setZipResult(null);
    setZipStepIndex(0);
    setZipProgress(5);
    setZipLoading(true);
    try {
      const res = await zipProcess(zipFile, params);
      setZipResult(res);
      setZipProgress(100);
      setZipStepIndex(ZIP_PROCESSING_STEPS_LENGTH - 1);
    } catch (err) {
      const message = err instanceof Error ? err.message : "ZIP processing failed.";
      setZipError(message);
    } finally {
      setZipLoading(false);
    }
  };

  const resetScoreGen = () => {
    setScoreFile(null);
    setScoreResult(null);
    setScoreError(null);
    setScoreSeverity("medium");
    setScoreLoading(false);
  };

  const handleStartScoreGen = async () => {
    if (!scoreFile) {
      setScoreError("Please upload a .zip file first.");
      return;
    }

    setScoreError(null);
    setScoreResult(null);
    setScoreLoading(true);
    try {
      const res = await auditTiered(scoreFile, scoreSeverity);
      setScoreResult(res);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Score generation failed.";
      setScoreError(message);
    } finally {
      setScoreLoading(false);
    }
  };

  // Simple client-side animation for processing steps/progress bar
  useEffect(() => {
    if (!repoLoading) return;

    const interval = window.setInterval(() => {
      setRepoStepIndex((prev) => {
        if (prev >= repoProcessingSteps.length - 1) return prev;
        return prev + 1;
      });
      setRepoProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + 8;
      });
    }, 1200);

    return () => window.clearInterval(interval);
  }, [repoLoading, repoProcessingSteps.length]);

  // Client-side preview animation for ZIP steps/progress.
  // This should continue even if the user switches sidebar panels.
  useEffect(() => {
    if (!zipLoading) return;

    const interval = window.setInterval(() => {
      setZipStepIndex((prev) => {
        if (prev >= ZIP_PROCESSING_STEPS_LENGTH - 1) return prev;
        return prev + 1;
      });
      setZipProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + 10;
      });
    }, 1200);

    return () => window.clearInterval(interval);
  }, [zipLoading, ZIP_PROCESSING_STEPS_LENGTH]);

  // Page title and icon for header (screenshot style: icon in rounded green box + title)
  const headerTitle =
    activePanel === "repository"
      ? { label: "Repository Processing", icon: <GitBranch size={20} className="text-[#0f7c41]" /> }
      : activePanel === "zip"
        ? { label: "ZIP File Processing", icon: <Wrench size={20} className="text-[#0f7c41]" /> }
        : { label: "Score Generator", icon: <BarChart3 size={20} className="text-[#0f7c41]" /> };

  const avatarLetter = (displayName || "U").charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      {/* Mobile overlay — tap to close sidebar (no blur) */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} aria-hidden />
      )}

      {/* Sidebar — same structure, size, alignment and padding as FEATURES snippet */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-auto h-screen w-[280px] bg-white border-r border-gray-100 flex flex-col shrink-0 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 h-[65px] border-b border-gray-50 shrink-0">
          <div className="flex items-center gap-0 font-['Poppins',sans-serif]" style={{ letterSpacing: "-0.48px" }}>
            <span className="text-[22px]" style={{ fontWeight: 700 }}>
              <span className="text-[#0f7c41]">Self</span>
              <span className="text-[#393939]">ix</span>
            </span>
            <span className="ml-2 text-[10px] bg-[#0f7c41]/10 text-[#0f7c41] px-2 py-0.5 rounded-full font-['Inter',sans-serif]" style={{ fontWeight: 600 }}>
              Agent
            </span>
          </div>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-[#94a3b8] hover:text-[#393939] cursor-pointer p-1" aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {SIDEBAR_FEATURES.map((f) => {
            const isActive = activePanel === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => { setActivePanel(f.id); setSidebarOpen(true); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer group ${
                  isActive
                    ? "bg-[#0f7c41]/[0.07] text-[#0f7c41]"
                    : "text-[#64748b] hover:bg-gray-50 hover:text-[#393939]"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive ? "bg-[#0f7c41]/10" : "bg-gray-50 group-hover:bg-gray-100"
                  }`}
                  style={isActive ? { color: f.color } : {}}
                >
                  {f.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-['Inter',sans-serif] truncate" style={{ fontWeight: isActive ? 600 : 500 }}>
                    {f.shortLabel}
                  </p>
                  <p className="text-[11px] text-[#94a3b8] truncate font-['Inter',sans-serif]">
                    {f.sublabel}
                  </p>
                </div>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full shrink-0" style={{ background: f.color }} />
                )}
              </button>
            );
          })}
        </nav>

        <div className="shrink-0 p-5 border-t border-gray-100">
          <p className="font-['Inter',sans-serif] text-xs text-[#64748b] leading-relaxed">
            15+ Languages: Python, JavaScript, TypeScript, Java, C++, Go, Rust, and more.
          </p>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header — left (menu + title) | right (avatar + name + Logout) */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-3 sm:px-6 shrink-0 gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button type="button" onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-[#64748b] hover:text-[#393939] shrink-0" aria-label="Open menu">
              <Menu size={20} />
            </button>
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0f7c41]/10 flex items-center justify-center shrink-0">
                {headerTitle.icon}
              </div>
              <h1 className="min-w-0 font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-base sm:text-lg md:text-xl leading-tight truncate">
                {headerTitle.label}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="w-8 h-8 rounded-full bg-[#0f7c41]/10 flex items-center justify-center">
              <span className="font-['Inter',sans-serif] text-sm font-semibold text-[#0f7c41]">{avatarLetter}</span>
            </div>
            <span className="hidden sm:inline font-['Inter',sans-serif] text-sm text-[#393939] truncate max-w-[140px]">
              {displayName}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 font-['Inter',sans-serif] text-sm text-[#64748b] hover:text-[#393939] transition-colors"
            >
              <LogOut size={16} className="shrink-0" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {activePanel === "zip" ? (
            <ZipFileProcessingModule
              processingLevel={zipProcessingLevel}
              setProcessingLevel={setZipProcessingLevel}
              file={zipFile}
              setFile={setZipFile}
              loading={zipLoading}
              error={zipError}
              setError={setZipError}
              result={zipResult}
              stepIndex={zipStepIndex}
              progress={zipProgress}
              onStart={() => void handleStartZipProcessing()}
              onReset={resetZipModule}
            />
          ) : activePanel === "scoregen" ? (
            <ScoreGenModule
              severity={scoreSeverity}
              setSeverity={setScoreSeverity}
              file={scoreFile}
              setFile={setScoreFile}
              loading={scoreLoading}
              error={scoreError}
              result={scoreResult}
              onStart={() => void handleStartScoreGen()}
              onReset={resetScoreGen}
              setError={setScoreError}
            />
          ) : (
            <>

          {/* Repository Source */}
          <div className="mb-6">
            <h2 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-base mb-1">
              Repository Source
            </h2>
            <p className="text-[#64748b] text-sm font-['Inter',sans-serif] mb-4">
              Auto fix, organize, and audit code directly from Git repositories
            </p>
            <div className="flex gap-0 border-b border-gray-200">
              <button
                onClick={() => handleChangeRepoType("public")}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-['Inter',sans-serif] border-b-2 transition-colors ${
                  repoType === "public"
                    ? "text-[#0f1629] border-[#2563eb] font-semibold"
                    : "text-[#64748b] border-transparent hover:text-[#393939] font-medium"
                }`}
              >
                <Globe size={16} />
                Public Repository
              </button>
              <button
                onClick={() => handleChangeRepoType("private")}
                className={`flex items-center gap-2 px-4 py-2.5 text-sm font-['Inter',sans-serif] border-b-2 transition-colors ${
                  repoType === "private"
                    ? "text-[#0f1629] border-[#2563eb] font-semibold"
                    : "text-[#64748b] border-transparent hover:text-[#393939] font-medium"
                }`}
              >
                <Lock size={16} />
                Private Repository
              </button>
            </div>
          </div>

          {/* Form fields — Public vs Private */}
          <div className="space-y-4 max-w-2xl">
            {repoType === "private" ? (
              /* Private Repository fields */
              <>
                <div>
                  <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                    Repository URL (HTTPS or SSH) <span className="text-red-600" aria-label="Required"> *</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94a3b8] pointer-events-none">
                      <Link2 size={18} />
                    </div>
                    <input
                      type="text"
                      autoComplete="off"
                      value={repoUrl || sshUrl}
                      onChange={(e) => {
                        const v = e.target.value;
                        if (!v) {
                          setRepoUrl("");
                          setSshUrl("");
                        } else if (v.startsWith("git@")) {
                          setSshUrl(v);
                          setRepoUrl("");
                        } else {
                          setRepoUrl(v);
                          setSshUrl("");
                        }
                      }}
                      placeholder="https://github.com/user/repo or git@github.com:user/repo.git"
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] bg-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                    Authentication <span className="text-red-600" aria-label="Required"> *</span>
                  </label>
                  <p className="text-xs text-[#64748b] font-['Inter',sans-serif] mb-2">
                    For private repository: provide either Access Token or SSH Key.
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPrivateAuthMethod("token")}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-['Inter',sans-serif] transition-colors ${
                        privateAuthMethod === "token"
                          ? "bg-[#2563eb] text-white font-medium"
                          : "bg-white border border-gray-200 text-[#64748b] hover:bg-gray-50"
                      }`}
                    >
                      <Key size={16} />
                      Access Token
                    </button>
                    <span className="text-sm font-['Inter',sans-serif] text-[#64748b] font-medium px-1">or</span>
                    <button
                      type="button"
                      onClick={() => setPrivateAuthMethod("ssh")}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-['Inter',sans-serif] transition-colors ${
                        privateAuthMethod === "ssh"
                          ? "bg-[#2563eb] text-white font-medium"
                          : "bg-white border border-gray-200 text-[#64748b] hover:bg-gray-50"
                      }`}
                    >
                      <Lock size={16} />
                      SSH Key
                    </button>
                  </div>
                </div>
                {privateAuthMethod === "token" && (
                  <div>
                    <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                      Access Token <span className="text-red-600" aria-label="Required"> *</span>
                    </label>
                    <div className="relative">
                      <input
                        type={showAccessToken ? "text" : "password"}
                        autoComplete="new-password"
                        value={accessToken}
                        onChange={(e) => setAccessToken(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-4 py-2.5 pr-10 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] bg-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowAccessToken(!showAccessToken)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-[#64748b]"
                        aria-label={showAccessToken ? "Hide token" : "Show token"}
                      >
                        {showAccessToken ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                )}
                {privateAuthMethod === "ssh" && (
                  <div>
                    <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                      SSH Private Key <span className="text-red-600" aria-label="Required"> *</span>
                    </label>
                    <textarea
                      value={sshKeyContent}
                      onChange={(e) => setSshKeyContent(e.target.value)}
                      placeholder="Paste your private key (PEM format)"
                      rows={4}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] bg-white font-mono"
                    />
                  </div>
                )}
                <div>
                  <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                    Branch <span className="text-red-600" aria-label="Required"> *</span>
                  </label>
                  <input
                    type="text"
                    autoComplete="off"
                    value={branchName}
                    onChange={(e) => handleBranchChange(e.target.value)}
                    placeholder="main"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] bg-white"
                  />
                </div>
              </>
            ) : (
              /* Public Repository fields */
              <>
                <div>
                  <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                    Repository URL <span className="text-red-600" aria-label="Required"> *</span>
                  </label>
                  <p className="text-xs text-[#64748b] font-['Inter',sans-serif] mb-1.5">
                    Provide either Repository URL (HTTPS) or SSH Repository URL or Access Token.
                  </p>
                  <input
                    type="text"
                    autoComplete="off"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="https://github.com/user/repo"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] bg-white"
                  />
                </div>
                <div>
                  <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                    SSH Repository URL <span className="text-red-600" aria-label="Required"> *</span>
                  </label>
                  <p className="text-xs text-[#64748b] font-['Inter',sans-serif] mb-1.5">
                    Or use SSH Repository URL or Access Token (for private repository or rate limit increases).
                  </p>
                  <input
                    type="text"
                    autoComplete="off"
                    value={sshUrl}
                    onChange={(e) => setSshUrl(e.target.value)}
                    placeholder="git@github.com:user/repo.git"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] bg-white"
                  />
                </div>
                <div className="flex items-center gap-3 py-1">
                  <span className="flex-1 h-px bg-gray-200" aria-hidden />
                  <span className="text-sm font-['Inter',sans-serif] text-[#64748b] font-medium">or</span>
                  <span className="flex-1 h-px bg-gray-200" aria-hidden />
                </div>
                <div>
                  <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                    Access Token <span className="text-red-600" aria-label="Required"> *</span>
                  </label>
                  <p className="text-xs text-[#64748b] font-['Inter',sans-serif] mb-1.5">
                    Or use Access Token (for private repository or rate limit increases).
                  </p>
                  <div className="relative">
                    <input
                      type={showAccessToken ? "text" : "password"}
                      autoComplete="new-password"
                      value={accessToken}
                      onChange={(e) => setAccessToken(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pr-10 px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] bg-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowAccessToken((prev) => !prev)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#94a3b8] hover:text-[#64748b]"
                      aria-label={showAccessToken ? "Hide access token" : "Show access token"}
                    >
                      {showAccessToken ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                    Branch <span className="text-red-600" aria-label="Required"> *</span>
                  </label>
                  <input
                    type="text"
                    autoComplete="off"
                    value={branchName}
                    onChange={(e) => handleBranchChange(e.target.value)}
                    placeholder="main"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 focus:border-[#2563eb] bg-white"
                  />
                </div>
              </>
            )}
          </div>

          {/* Processing Level — KPI-style cards (first screenshot) */}
          <div className="mt-8">
            <h2 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-lg mb-2">
              Processing Level
            </h2>
            <p className="text-[#64748b] text-sm mb-4 font-['Inter',sans-serif]">
              Select the depth and comprehensiveness of code analysis and fixes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(
                [
                  {
                    id: "low" as const,
                    title: "Low",
                    desc: "Fast processing with essential fixes only",
                    time: "5-10 minutes",
                    Icon: Zap,
                  },
                  {
                    id: "medium" as const,
                    title: "Medium",
                    desc: "Balanced processing with standard fixes and organization",
                    time: "10-18 minutes",
                    Icon: Activity,
                  },
                  {
                    id: "high" as const,
                    title: "High",
                    desc: "Comprehensive deep analysis with maximum fixes and optimizations",
                    time: "20-30 minutes",
                    Icon: Target,
                  },
                ]
              ).map((opt) => {
                const Icon = opt.Icon;
                const isSelected = processingLevel === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setProcessingLevel(opt.id)}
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
                      {opt.desc}
                    </span>
                    <span className="font-['Inter',sans-serif] text-xs text-[#94a3b8]">
                      {opt.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Execution Settings */}
          <div className="mt-8 bg-white border border-gray-100 rounded-xl p-6 space-y-4">
            <h2 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-lg">
              Execution Settings
            </h2>
            <div>
              <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                Target Branch for Changes <span className="text-red-600" aria-label="Required"> *</span>
              </label>
              <select
                value={targetBranchOption}
                onChange={(e) => {
                  const option = e.target.value as "same" | "new";
                  setTargetBranchOption(option);
                  if (option === "same" && branchName.trim()) {
                    setTargetBranch(branchName.trim());
                  }
                }}
                onClick={() => setShowTargetBranchHint(true)}
                onFocus={() => setShowTargetBranchHint(true)}
                className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] focus:outline-none focus:ring-2 focus:ring-[#0f7c41]/20 focus:border-[#0f7c41]"
              >
                <option value="same">Same branch</option>
                <option value="new">New branch</option>
              </select>
              {showTargetBranchHint && (
                <p className="mt-1.5 text-xs text-[#94a3b8] font-['Inter',sans-serif]">
                  Decide whether to reuse the current branch or create a new one for Selfix changes.
                </p>
              )}
            </div>
            {targetBranchOption === "same" && (
              <div>
                <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                  Target branch
                </label>
                <input
                  type="text"
                  value={targetBranch}
                  onChange={(e) => handleTargetBranchChange(e.target.value)}
                  placeholder={targetBranch || "Same as source branch"}
                  className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] bg-white"
                />
              </div>
            )}
            {targetBranchOption === "new" && (
              <div>
                <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                  New Branch Name <span className="text-red-600" aria-label="Required"> *</span>
                </label>
                <input
                  type="text"
                  value={targetBranch}
                  onChange={(e) => handleTargetBranchChange(e.target.value)}
                  placeholder={branchName ? `e.g. ${branchName}-processed` : "e.g. main-processed"}
                  className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0f7c41]/20 focus:border-[#0f7c41]"
                />
              </div>
            )}
            <div>
              <label className="block font-['Inter',sans-serif] text-sm font-medium text-[#0f1629] mb-1.5">
                Commit Message <span className="text-red-600" aria-label="Required"> *</span>
              </label>
              <input
                type="text"
                value={commitMessage}
                onChange={(e) => handleCommitMessageChange(e.target.value)}
                placeholder="Auto fix and organize code"
                className="w-full max-w-md px-4 py-2.5 border border-gray-200 rounded-lg font-['Inter',sans-serif] text-sm text-[#0f1629] placeholder:text-[#94a3b8] focus:outline-none focus:ring-2 focus:ring-[#0f7c41]/20 focus:border-[#0f7c41]"
              />
            </div>
          </div>

          {/* Start Repository Processing — match ZIP button style */}
          <div className="mt-6 w-full">
            <button
              type="button"
              onClick={() => void handleStartRepositoryProcessing()}
              disabled={repoLoading || !isRepoFormValid}
              className="flex w-full items-center justify-center gap-2 py-3 rounded-2xl font-['Poppins',sans-serif] font-semibold text-white text-base md:text-lg shadow-sm transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed bg-[#2563eb]"
            >
              {repoLoading ? (
                <>
                  <Sparkles size={20} className="animate-pulse" />
                  Processing…
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Start Repository Processing
                </>
              )}
            </button>
            {repoError && (
              <p className="mt-3 text-sm text-red-600 font-['Inter',sans-serif]">
                {repoError}
              </p>
            )}
            {repoResult && !repoError && (
              <div className="mt-4 mb-2">
                <button
                  type="button"
                  onClick={resetRepoForm}
                  className="px-4 py-2 rounded-xl font-['Poppins',sans-serif] font-medium text-sm border border-gray-300 bg-white text-[#0f1629] hover:bg-gray-50 transition-colors"
                >
                  ← Process Another Repository
                </button>
              </div>
            )}
            {repoResult && !repoError && (
              <div className="mt-2 rounded-xl border border-emerald-100 bg-emerald-50/80 px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                    <CheckCircle2 size={18} />
                  </div>
                  <div className="text-sm font-['Inter',sans-serif]">
                    <p className="font-semibold text-emerald-900">
                      {repoResult.message || "Processed: Auto‑fix + Organize and pushed"}
                    </p>
                    <p className="text-xs text-emerald-800/90 mt-0.5">
                      Repository <span className="font-mono break-all">{repoResult.repository}</span> · Branch{" "}
                      <span className="font-mono">{repoResult.branch}</span>{" "}
                      → <span className="font-mono">{repoResult.target_branch}</span>
                    </p>
                  </div>
                </div>
                {repoResult.download_url && (
                  <a
                    href={repoResult.download_url}
                    download={repoResult.filename ?? "processed.zip"}
                    className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2 text-sm font-['Inter',sans-serif] font-semibold text-white shadow-sm hover:bg-emerald-700 transition-colors"
                  >
                    Download processed zip
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Results Summary — user-friendly view of backend response */}
          {repoResult && !repoError && "results" in repoResult && (
            (repoResult.results?.organize || repoResult.results?.quality_scores || repoResult.results?.audit) ? (
              <div className="mt-6 grid gap-4 md:grid-cols-3 font-['Inter',sans-serif]">
                {/* Organize */}
                {repoResult.results?.organize && (
                  <div className="bg-white border border-gray-100 rounded-xl p-5 md:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-[#0f7c41]/10 flex items-center justify-center text-[#0f7c41]">
                        <Package size={18} />
                      </div>
                      <h3 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-base">
                        Organization
                      </h3>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-[#64748b]">Files organized</span>
                        <span className="font-semibold text-slate-900 font-mono">
                          {repoResult.results.organize.files_organized ?? 0}
                        </span>
                      </div>

                      {!!repoResult.results.organize.detected_languages?.length && (
                        <div className="pt-2 border-t border-slate-100">
                          <p className="text-xs text-[#64748b] mb-2">Detected languages</p>
                          <div className="flex flex-wrap gap-2">
                            {repoResult.results.organize.detected_languages.map((l) => (
                              <span key={l} className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-700">
                                {l}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {!!repoResult.results.organize.detected_frameworks?.length && (
                        <div className="pt-2 border-t border-slate-100">
                          <p className="text-xs text-[#64748b] mb-2">Detected frameworks</p>
                          <div className="flex flex-wrap gap-2">
                            {repoResult.results.organize.detected_frameworks.map((f) => (
                              <span key={f} className="text-xs px-2 py-1 rounded-full bg-[#2563eb]/10 text-[#2563eb]">
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Quality scores */}
                {repoResult.results?.quality_scores && (
                  <div className="bg-white border border-gray-100 rounded-xl p-5 md:col-span-1">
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
                          {repoResult.results.quality_scores.score_before?.toFixed?.(1) ?? repoResult.results.quality_scores.score_before}{" "}
                          <span className="text-xs font-normal text-slate-500">/ 100</span>
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-[#64748b]">After</span>
                        <span className="font-semibold text-slate-900">
                          {repoResult.results.quality_scores.score_after?.toFixed?.(1) ?? repoResult.results.quality_scores.score_after}{" "}
                          <span className="text-xs font-normal text-slate-500">/ 100</span>
                        </span>
                      </div>
                      <div className="pt-2 border-t border-slate-100 flex justify-between items-center">
                        <span className="text-[#64748b]">Improvement</span>
                        <span
                          className={`font-medium ${
                            (repoResult.results.quality_scores.improvement ?? 0) > 0
                              ? "text-emerald-600"
                              : (repoResult.results.quality_scores.improvement ?? 0) < 0
                                ? "text-red-600"
                                : "text-slate-600"
                          }`}
                        >
                          {repoResult.results.quality_scores.improvement != null
                            ? `${repoResult.results.quality_scores.improvement >= 0 ? "+" : ""}${Number(repoResult.results.quality_scores.improvement).toFixed(1)}`
                            : "—"}
                          {repoResult.results.quality_scores.improvement_percentage != null && (
                            <span className="ml-1 text-xs">
                              ({repoResult.results.quality_scores.improvement_percentage >= 0 ? "+" : ""}
                              {Number(repoResult.results.quality_scores.improvement_percentage).toFixed(1)}%)
                            </span>
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Issues fixed</span>
                        <span className="font-mono">
                          {repoResult.results.quality_scores.issues_fixed ??
                            repoResult.results.auto_fix?.files_fixed ??
                            0}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Files improved</span>
                        <span className="font-mono">
                          {repoResult.results.quality_scores.files_improved ??
                            repoResult.results.auto_fix?.issues_found ??
                            0}
                        </span>
                      </div>
                      {repoResult.results.quality_scores.status && (
                        <p className="text-xs text-[#64748b] pt-2 border-t border-slate-100">
                          {repoResult.results.quality_scores.status}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Audit */}
                {repoResult.results?.audit && (
                  <div className="bg-white border border-gray-100 rounded-xl p-5 md:col-span-1">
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
                          {repoResult.results.audit.quality_score?.toFixed?.(1) ?? repoResult.results.audit.quality_score}{" "}
                          <span className="text-xs font-normal text-slate-500">/ 100</span>
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline gap-2">
                        <span className="text-[#64748b]">Quality level</span>
                        <span className="font-medium text-slate-900 capitalize">
                          {repoResult.results.audit.quality_level?.toLowerCase?.().replace?.(/_/g, " ") ?? repoResult.results.audit.quality_level ?? "—"}
                        </span>
                      </div>
                      {repoResult.results.audit.production_readiness && (
                        <div className="pt-2 border-t border-slate-100">
                          <p className="text-xs text-[#64748b] mb-1">Production readiness</p>
                          <p className="text-xs text-slate-700">{repoResult.results.audit.production_readiness}</p>
                        </div>
                      )}
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Severity</span>
                        <span className="font-medium capitalize">{repoResult.results.audit.severity?.toLowerCase?.() ?? repoResult.results.audit.severity ?? "—"}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Total issues</span>
                        <span className="font-mono">{repoResult.results.audit.total_issues ?? 0}</span>
                      </div>
                      <div className="flex justify-between text-xs text-slate-600">
                        <span>Security issues</span>
                        <span className="font-mono">{repoResult.results.audit.security_issues ?? 0}</span>
                      </div>
                      {(repoResult.results.audit.files_fixed != null || repoResult.results.audit.fix_bonus_applied != null) && (
                        <div className="pt-2 border-t border-slate-100 flex justify-between text-xs text-slate-600">
                          <span>Files fixed / bonus</span>
                          <span className="font-mono">
                            {repoResult.results.audit.files_fixed ?? 0} / {repoResult.results.audit.fix_bonus_applied ?? 0}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Fixes Applied (from backend auto_fix.fixes_applied) */}
                {repoFixes.length > 0 && (
                  <div className="bg-white border border-gray-100 rounded-xl p-5 md:col-span-1">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-9 h-9 rounded-lg bg-[#0f7c41]/10 flex items-center justify-center text-[#0f7c41]">
                        <Wrench size={18} />
                      </div>
                      <h3 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-base">
                        Fixes Applied
                      </h3>
                    </div>

                    {(() => {
                      const sorted = [...repoFixes].sort((a, b) => (b.issues || 0) - (a.issues || 0));
                      const totalIssues = sorted.reduce((sum, f) => sum + (Number(f.issues) || 0), 0);
                      const byStatus = sorted.reduce(
                        (acc, f) => {
                          acc[f.status] = (acc[f.status] ?? 0) + 1;
                          return acc;
                        },
                        {} as Record<string, number>
                      );
                      const visible = showAllRepoFixes ? sorted : sorted.slice(0, 8);

                      return (
                        <>
                          <div className="text-sm text-slate-700 mb-4">
                            Fixed <span className="font-mono">{sorted.length}</span> files ·{" "}
                            <span className="font-mono">{totalIssues}</span> issues addressed
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {Object.entries(byStatus).map(([status, count]) => (
                              <span key={status} className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                {status}: <span className="font-mono">{count}</span>
                              </span>
                            ))}
                          </div>

                          <div className="space-y-2">
                            {visible.map((f, idx) => (
                              <div key={`${f.file}-${idx}`} className="flex items-start justify-between gap-3 text-sm">
                                <div className="min-w-0">
                                  <p className="font-medium text-slate-900 break-all">
                                    {normalizeRepoFixedFilePath(f.file)}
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
                              className="mt-4 w-full px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-['Inter',sans-serif] font-medium text-[#0f1629] hover:bg-gray-50 transition-colors"
                              onClick={() => setShowAllRepoFixes((p) => !p)}
                            >
                              {showAllRepoFixes ? "Show fewer fixes" : `Show all ${sorted.length} fixes`}
                            </button>
                          )}
                        </>
                      );
                    })()}
                  </div>
                )}
              </div>
            ) : null
          )}

          {/* Processing Steps Preview */}
          <div className="mt-8 bg-white border border-gray-100 rounded-xl p-6">
            <h2 className="font-['Poppins',sans-serif] font-semibold text-[#0f1629] text-lg mb-4 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[#0f7c41]/10 text-[#0f7c41]">
                <CheckCircle2 size={18} />
              </div>
              Processing Steps Preview
            </h2>
            {/* Progress bar */}
            <div className="mb-4">
              <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-2 rounded-full bg-[#0f7c41] transition-all duration-500"
                  style={{ width: `${repoProgress}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-['Inter',sans-serif] text-[#64748b]">
                {repoLoading
                  ? `Step ${repoStepIndex + 1} of ${repoProcessingSteps.length} · ${repoProcessingSteps[repoStepIndex]}`
                  : repoResult
                    ? "Processing complete."
                    : "Ready to start processing."}
              </p>
            </div>

            {/* Step chips */}
            <div className="flex flex-wrap gap-3">
              {repoProcessingSteps.map((step, index) => {
                const isDone = repoResult != null || index < repoStepIndex;
                const isActive = repoLoading && index === repoStepIndex;
                return (
                  <div
                    key={step}
                    className={`flex items-center gap-2 px-4 py-2.5 border rounded-xl font-['Inter',sans-serif] text-sm font-medium ${
                      isDone
                        ? "bg-[#0f7c41]/10 border-[#0f7c41]/30 text-[#0f1629]"
                        : isActive
                          ? "bg-[#e0f2fe] border-[#38bdf8] text-[#0f172a]"
                          : "bg-gray-50 border-gray-200 text-[#64748b]"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        isDone
                          ? "bg-[#0f7c41] text-white"
                          : isActive
                            ? "bg-white text-[#0f7c41] border border-[#0f7c41]/40 animate-pulse"
                            : "bg-white text-[#94a3b8] border border-gray-200"
                      }`}
                    >
                      <CheckCircle2 size={14} strokeWidth={2.5} />
                    </div>
                    {step}
                  </div>
                );
              })}
            </div>
          </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
