export const NIRNAY_BASE_URL ="https://cpac.marketsverse.com";

type ApiError = { message?: string };
type LoginResponse = { token: string; user?: any };
type SendOtpResponse = {
  success: boolean;
  message: string;
  status?: boolean;
  otp?: string;
};
type VerifyOtpResponse = { token: string; user?: any };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${NIRNAY_BASE_URL}${path}`;
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
    // IMPORTANT for Next.js App Router to avoid caching login calls
    cache: "no-store",
  });

  const data = (await res.json().catch(() => ({}))) as T & ApiError;
  if (!res.ok) {
    const errMsg =
      (data as ApiError)?.message ||
      `Request failed (${res.status} ${res.statusText})`;
    throw new Error(errMsg);
  }
  return data as T;
}

/** Email & password login (sarpanch, mptc-zptc) */
export async function loginUser(params: { email: string; password: string }) {
  return request<LoginResponse>("/user/v1/login", {
    method: "POST",
    body: JSON.stringify(params),
  });
}

/** MLA: send OTP */
export async function sendOtp(params: { email: string }) {
  return request<SendOtpResponse>("/user/v1/send_otp", {
    method: "POST",
    body: JSON.stringify(params),
  });
}

/** MLA: verify OTP */
export async function verifyOtp(params: { email: string; otp: string }) {
  return request<VerifyOtpResponse>("/user/v1/otp_verify", {
    method: "POST",
    body: JSON.stringify(params),
  });
}
