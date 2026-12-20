import { ofetch } from "ofetch";

let refreshInFlight: Promise<void> | null = null;
const publicAuthPaths = new Set(["/auth/login", "/auth/register/student", "/auth/register/alumni", "/auth/verify-email", "/auth/resend-otp", "/auth/google", "/auth/forgot-password", "/auth/reset-password", "/auth/refresh-token"]);
const baseClient = ofetch.create({ baseURL: "/api/v1", credentials: "include", retry: 0 });

const refreshSession = async () => {
  if (!refreshInFlight) {
    refreshInFlight = ofetch("/api/v1/auth/refresh-token", { method: "POST", credentials: "include", retry: 0 }).then(() => undefined).finally(() => { refreshInFlight = null; });
  }
  return refreshInFlight;
};

type ApiOptions = Parameters<typeof ofetch>[1];

const apiClient = async <T>(request: string, options?: ApiOptions): Promise<T> => {
  try {
    return await baseClient<T>(request, options as never);
  } catch (error) {
    const response = (error as { response?: { status?: number } }).response;
    const headers = options?.headers;
    const alreadyRetried = headers instanceof Headers ? headers.get("x-auth-retry") === "1" : false;
    const path = request.replace("/api/v1", "");
    if (response?.status !== 401 || publicAuthPaths.has(path) || alreadyRetried) throw error;
    try {
      await refreshSession();
      return await baseClient<T>(request, { ...options, headers: { ...(options?.headers ?? {}), "x-auth-retry": "1" }, retry: 0 } as never);
    } catch (refreshError) {
      if (typeof window !== "undefined") window.location.assign("/login");
      throw refreshError;
    }
  }
};

export default apiClient;
