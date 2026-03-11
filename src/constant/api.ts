const BASE_URL = 'http://192.168.100.210:8002';

// ----- Centralized Authorization -----

let authBearerToken: string | null = null;

/**
 * Set the bearer token for all authenticated API calls. Call after login with
 * the `bearer_token` or `token` from LoginResponse.
 */
export function setAuthToken(token: string | null): void {
  authBearerToken = token
    ? token.startsWith('Bearer ') ? token : `Bearer ${token}`
    : null;
}

/**
 * Clear the stored token. Call on logout.
 */
export function clearAuthToken(): void {
  authBearerToken = null;
}

/**
 * Return the current bearer token (or null). Useful for persistence (e.g. localStorage).
 */
export function getAuthToken(): string | null {
  return authBearerToken;
}

/**
 * Authenticated fetch: adds Authorization header when a token is set.
 * Use for all APIs that require authentication; do not use for /login.
 */
async function fetchWithAuth(url: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  if (authBearerToken) {
    headers.set('Authorization', authBearerToken);
  }
  return fetch(url, { ...init, headers });
}

// ----- Types from backend responses -----

export interface RepoProcessParams {
  repository_url: string;
  branch: string;
  target_branch: string;
  access_token?: string;
  auto_fix: boolean;
  organize: boolean;
  push_changes: boolean;
  include_audit: boolean;
  audit_severity: "high" | "medium" | "low";
  commit_message?: string;
}

export interface RepoProcessAutoFixResult {
  files_fixed: number;
  issues_found: number;
  fixes_applied: unknown[];
}

export interface RepoProcessOrganizeResult {
  files_organized: number;
  detected_languages: string[];
  detected_frameworks: string[];
  validation?: { valid: boolean; issues: string[]; warnings: string[] };
}

export interface RepoProcessAuditResult {
  quality_score: number;
  quality_level: string;
  production_readiness: string;
  severity: string;
  total_issues: number;
  security_issues: number;
  // Some backends also return these fields (seen in sample response).
  // Keep optional so older responses still type-check.
  files_fixed?: number;
  fix_bonus_applied?: number;
}

export interface RepoProcessResponse {
  status: string;
  message: string;
  repository: string;
  branch: string;
  target_branch: string;
  authentication_used: string | null;
  pushed: boolean;
  push_error: string | null;
  conflicts_resolved?: number;
  download_url: string | null;
  filename: string | null;
  storage: string | null;
  results: {
    auto_fix: RepoProcessAutoFixResult;
    organize: RepoProcessOrganizeResult;
    // Some deployments also return these in repo processing (same as zip-process).
    quality_scores?: ZipProcessQualityScores;
    audit?: RepoProcessAuditResult;
  };
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResponse {
  status: string;
  message: string;
  bearer_token: string;
  token: string;
  expires_at: string;
  token_type: string;
}

export interface LogoutResponse {
  status: string;
  message: string;
}

// ----- API functions -----

export async function login(params: LoginParams): Promise<LoginResponse> {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: {
      'accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username: params.username,
      password: params.password,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    let message = `Login failed: ${res.status} ${res.statusText}`;
    try {
      const json = JSON.parse(text) as { detail?: string; message?: string };
      message = json.detail ?? json.message ?? message;
    } catch {
      if (text) message = text;
    }
    throw new Error(message);
  }

  return (await res.json()) as LoginResponse;
}

export async function logout(bearerToken: string): Promise<LogoutResponse> {
  const res = await fetch(`${BASE_URL}/logout`, {
    method: 'POST',
    headers: {
      'accept': 'application/json',
      'Authorization': bearerToken.startsWith('Bearer ') ? bearerToken : `Bearer ${bearerToken}`,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    let message = `Logout failed: ${res.status} ${res.statusText}`;
    try {
      const json = JSON.parse(text) as { detail?: string; message?: string };
      message = json.detail ?? json.message ?? message;
    } catch {
      if (text) message = text;
    }
    throw new Error(message);
  }

  return (await res.json()) as LogoutResponse;
}

/**
 * Call backend `POST /repo-process` as:
 *   /repo-process?repository_url=...&branch=...&target_branch=...&...
 * Body is empty.
 */
export async function repoProcess(params: RepoProcessParams): Promise<RepoProcessResponse> {
  const search = new URLSearchParams();
  search.set("repository_url", params.repository_url);
  search.set("branch", params.branch);
  search.set("target_branch", params.target_branch);
  search.set("auto_fix", String(params.auto_fix));
  search.set("organize", String(params.organize));
  search.set("push_changes", String(params.push_changes));
  search.set("include_audit", String(params.include_audit));
  search.set("audit_severity", params.audit_severity);

  if (params.access_token != null && params.access_token.trim() !== "") {
    search.set("access_token", params.access_token.trim());
  }
  if (params.commit_message != null && params.commit_message.trim() !== "") {
    search.set("commit_message", params.commit_message.trim());
  }

  const url = `${BASE_URL}/repo-process?${search.toString()}`;
  const res = await fetchWithAuth(url, {
    method: "POST",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    const text = await res.text();
    let message = `Repo process failed: ${res.status} ${res.statusText}`;
    try {
      const json = JSON.parse(text) as { detail?: string; message?: string };
      message = json.detail ?? json.message ?? message;
    } catch {
      if (text) message = text;
    }
    throw new Error(message);
  }

  return res.json() as Promise<RepoProcessResponse>;
}

// ----- Private repo (SSH) -----

export interface PrivateRepoSshParams {
  ssh_repo_url: string;
  ssh_key_content: string;
  access_token?: string;
  git_username?: string;
  auto_fix: boolean;
  organize: boolean;
  push_changes: boolean;
  branch: string;
  target_branch: string;
  include_audit: boolean;
  audit_severity: "high" | "medium" | "low";
  commit_message?: string;
}

export interface PrivateRepoSshFixApplied {
  file: string;
  status: string;
  issues: number;
}

export interface PrivateRepoSshEntryPoint {
  entry_file: string;
  confidence: string;
  language: string;
  all_candidates: string[];
}

export interface PrivateRepoSshResponse {
  status: string;
  message: string;
  repository: string;
  branch: string;
  target_branch: string;
  authentication_method: string;
  pushed: boolean;
  push_error: string | null;
  conflicts_resolved?: number;
  download_url: string | null;
  filename: string | null;
  local_path?: string;
  storage?: string;
  entry_point?: PrivateRepoSshEntryPoint;
  results: {
    auto_fix: {
      files_fixed: number;
      issues_found: number;
      fixes_applied: PrivateRepoSshFixApplied[];
    };
    organize?: RepoProcessOrganizeResult;
    quality_scores?: ZipProcessQualityScores;
    audit?: RepoProcessAuditResult;
  };
}

/**
 * POST /private-repo-ssh with JSON body.
 */
export async function privateRepoSsh(
  params: PrivateRepoSshParams
): Promise<PrivateRepoSshResponse> {
  const body: Record<string, unknown> = {
    ssh_repo_url: params.ssh_repo_url,
    ssh_key_content: params.ssh_key_content,
    auto_fix: params.auto_fix,
    organize: params.organize,
    push_changes: params.push_changes,
    branch: params.branch,
    target_branch: params.target_branch,
    include_audit: params.include_audit,
    audit_severity: params.audit_severity,
  };

  if (params.access_token != null && params.access_token.trim() !== "") {
    body.access_token = params.access_token.trim();
  }
  if (params.git_username != null && params.git_username.trim() !== "") {
    body.git_username = params.git_username.trim();
  }
  if (params.commit_message != null && params.commit_message.trim() !== "") {
    body.commit_message = params.commit_message.trim();
  }

  const url = `${BASE_URL}/private-repo-ssh`;
  const res = await fetchWithAuth(url, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    let message = `Private repo (SSH) failed: ${res.status} ${res.statusText}`;
    try {
      const json = JSON.parse(text) as { detail?: string; message?: string };
      message = json.detail ?? json.message ?? message;
    } catch {
      if (text) message = text;
    }
    throw new Error(message);
  }

  return res.json() as Promise<PrivateRepoSshResponse>;
}

// ----- ZIP process (ZIP file upload) -----

export interface ZipProcessParams {
  auto_fix: boolean;
  organize: boolean;
  include_audit: boolean;
  audit_severity: "high" | "medium" | "low";
}

export interface ZipProcessQualityScores {
  score_before: number;
  score_after: number;
  improvement: number;
  improvement_percentage: number;
  improvement_level?: string;
  issues_fixed: number;
  files_improved: number;
  status: string;
}

export interface ZipProcessResponse {
  status: string;
  message: string;
  filename: string;
  total_files: number;
  download_url: string | null;
  storage: string | null;
  results: {
    total_files: number;
    auto_fix: RepoProcessAutoFixResult;
    organize: RepoProcessOrganizeResult;
    quality_scores: ZipProcessQualityScores;
    audit: RepoProcessAuditResult;
  };
}

/**
 * POST /zip-process with multipart/form-data:
 *   file: File
 *   query: auto_fix, organize, include_audit, audit_severity
 */
export async function zipProcess(
  file: File,
  params: ZipProcessParams
): Promise<ZipProcessResponse> {
  const search = new URLSearchParams();
  search.set("auto_fix", String(params.auto_fix));
  search.set("organize", String(params.organize));
  search.set("include_audit", String(params.include_audit));
  search.set("audit_severity", params.audit_severity);

  const formData = new FormData();
  formData.append("file", file, file.name);

  const url = `${BASE_URL}/zip-process?${search.toString()}`;
  const res = await fetchWithAuth(url, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text();
    let message = `Zip process failed: ${res.status} ${res.statusText}`;
    try {
      const json = JSON.parse(text) as { detail?: string; message?: string };
      message = json.detail ?? json.message ?? message;
    } catch {
      if (text) message = text;
    }
    throw new Error(message);
  }

  return res.json() as Promise<ZipProcessResponse>;
}

// ----- Audit tiered (Score generator) -----

export type AuditTieredSeverity = "high" | "medium" | "low";

export interface AuditTieredTestResults {
  total_issues?: number;
  security_issues?: number;
  critical_issues?: number;
  testing_depth?: string;
}

export interface AuditTieredAuditMetrics {
  readability: number;
  maintainability: number;
  security: number;
}

export interface AuditTieredResults {
  // Overall quality
  severity: string;
  quality_score: number;
  quality_level: string;
  production_readiness: string;

  // Files / project stats
  total_files?: number;
  code_files?: number;

  // Before / after scores & penalties
  score_before?: number;
  score_after?: number;
  penalty_applied?: number;

  // Issues summary
  total_issues?: number;
  security_issues?: number;
  critical_issues?: number;
  bug_issues?: number;
  quality_issues?: number;

  // Languages & metrics
  languages_detected?: string[];
  audit_metrics?: AuditTieredAuditMetrics;

  // Legacy / extended fields from other variants
  testing_applied?: string[];
  test_results?: AuditTieredTestResults;
}

export interface AuditTieredResponse {
  status: string;
  severity?: string;
  download_url?: string | null;
  filename?: string | null;
  results?: AuditTieredResults;
}

/**
 * POST /audit-tiered with multipart/form-data (file) and query param severity.
 */
export async function auditTiered(
  file: File,
  severity: AuditTieredSeverity
): Promise<AuditTieredResponse> {
  const search = new URLSearchParams();
  search.set("severity", severity);

  const formData = new FormData();
  formData.append("file", file, file.name);

  const url = `${BASE_URL}/audit-tiered?${search.toString()}`;
  const res = await fetchWithAuth(url, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: formData,
  });

  if (!res.ok) {
    const text = await res.text();
    let message = `Audit (tiered) failed: ${res.status} ${res.statusText}`;
    try {
      const json = JSON.parse(text) as { detail?: string; message?: string };
      message = json.detail ?? json.message ?? message;
    } catch {
      if (text) message = text;
    }
    throw new Error(message);
  }

  return res.json() as Promise<AuditTieredResponse>;
}


