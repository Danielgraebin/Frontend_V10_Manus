/**
 * API Client for ORKIO Backend
 * Handles authentication tokens, error handling, and runtime configuration
 */

// Get API base URL from runtime config or environment
function getApiBase(): string {
  // Priority 1: Runtime config (injected by server)
  const runtimeConfig = (globalThis as any).__ORKIO_API_BASE__;
  if (runtimeConfig) {
    return runtimeConfig.replace(/\/$/, "");
  }

  // Priority 2: Build-time environment variable
  const envConfig = import.meta.env.VITE_ORKIO_API_BASE;
  if (envConfig) {
    return envConfig.replace(/\/$/, "");
  }

  // Fallback: Empty string (will fail with clear error)
  return "";
}

const API_BASE = getApiBase();

export interface ApiError {
  message: string;
  status: number;
}

export class ApiClient {
  private static instance: ApiClient;

  private constructor() {}

  static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }
    return ApiClient.instance;
  }

  private getHeaders(includeAuth: boolean = true): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (includeAuth) {
      const token = this.getToken();
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
    }

    return headers;
  }

  async fetch<T>(
    path: string,
    options: RequestInit & { includeAuth?: boolean } = {}
  ): Promise<T> {
    if (!API_BASE) {
      throw new Error(
        "ORKIO_API_BASE não configurado. Verifique as variáveis de ambiente."
      );
    }

    const { includeAuth = true, ...fetchOptions } = options;
    const url = `${API_BASE}${path}`;

    try {
      const response = await fetch(url, {
        ...fetchOptions,
        headers: this.getHeaders(includeAuth),
      });

      let data: any;
      const contentType = response.headers.get("content-type");

      if (contentType?.includes("application/json")) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        const errorMessage =
          data?.error ||
          data?.message ||
          (typeof data === "string" ? data : `HTTP ${response.status}`);
        throw new Error(errorMessage);
      }

      return data;
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("Erro desconhecido ao comunicar com o servidor");
    }
  }

  // Token management
  setToken(token: string): void {
    localStorage.setItem("orkio_token", token);
  }

  getToken(): string | null {
    return localStorage.getItem("orkio_token");
  }

  clearToken(): void {
    localStorage.removeItem("orkio_token");
  }

  hasToken(): boolean {
    return !!this.getToken();
  }
}

export const apiClient = ApiClient.getInstance();
