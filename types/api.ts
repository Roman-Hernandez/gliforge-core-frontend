export interface User {
  id: string;
  name: string;
  email: string;
  plan: "free" | "pro" | "enterprise";
  createdAt: string;
}

export interface Project {
  id: string;
  userId: string;
  name: string;
  slug: string;
  packageName: string;
  description: string | null;
  frameworks: ("react" | "vue" | "svelte")[];
  latestVersion: string | null;
  status: "active" | "archived";
  iconCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Icon {
  id: string;
  projectId: string;
  name: string;
  filePath: string;
  fileSizeOriginal: number;
  fileSizeOptimized: number | null;
  svgContent: string | null;
  status: "pending" | "optimized" | "error";
  createdAt: string;
  updatedAt: string;
}

export interface Version {
  id: string;
  projectId: string;
  version: string;
  type: "major" | "minor" | "patch";
  changelog: string | null;
  iconCount: number;
  status: "pending" | "building" | "published" | "failed";
  npmUrl: string | null;
  buildLog: string | null;
  publishedAt: string | null;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ApiError {
  statusCode: number;
  error: string;
  message: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse extends AuthTokens {
  user: User;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface UploadResult {
  uploaded: number;
  skipped: number;
  icons: Icon[];
}

export interface NpmTokenStatus {
  hasToken: boolean;
  username: string | null;
  maskedToken: string | null;
  lastVerifiedAt: string | null;
  permissions: string[];
}
