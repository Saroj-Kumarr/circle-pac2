// lib/nirnayAdminApi.ts
export const NIRNAY_BASE_URL =
  process.env.NEXT_PUBLIC_NIRNAY_API_BASE_URL ??
  "https://cpac.marketsverse.com";

export type MlaAddress = {
  address_line1: string;
  address_line2?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  ward?: string;
  booth?: string;
};

export type MlaEducation = {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: number;
  endYear: number;
};

export type MlaCareer = {
  position: string;
  constituency: string;
  startYear: number;
  endYear?: number;
};

export type MlaSocial = {
  platform: string;
  url: string;
};

export type MlaCurrentPosition = {
  constituency: string;
  state: string;
  electedYear: number;
  isIncumbent: boolean;
};

export type Mla = {
  _id?: string;

  mla_name: string;
  mla_email: string;
  mla_phone: string;
  mla_age?: number;
  mla_gender?: "Male" | "Female" | "Other";
  mla_partyAffiliation?: string;
  mla_maritalStatus?: string;
  mla_avatarUrl?: string;
  mla_bio?: string;

  mla_address: MlaAddress;
  mla_address_history?: MlaAddress[];

  mla_education_history?: MlaEducation[];
  mla_current_position?: MlaCurrentPosition;
  mla_political_career?: MlaCareer[];
  mla_social_links?: MlaSocial[];

  mla_status?: "active" | "inactive";

  createdAt?: string;
  updatedAt?: string;
};

type ApiError = { message?: string };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("cpac_auth_token")
      : null;
  const res = await fetch(`${NIRNAY_BASE_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers || {}),
    },
    cache: "no-store",
  });
  const data = (await res.json().catch(() => ({}))) as T & ApiError;
  if (!res.ok)
    throw new Error(data?.message || `Request failed (${res.status})`);
  return data as T;
}

// Endpoints: confirm on your backend
export async function listMlas() {
  return request<{ items: Mla[] } | Mla[]>("/admin/v1/get/all/mla");
}
export async function getMla(id: string) {
  return request<Mla>(`/admin/v1/mla/${id}`);
}
export async function createMla(payload: Mla) {
  return request<Mla>("/admin/v1/create/mla", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
export async function updateMla(id: string, payload: Partial<Mla>) {
  return request<Mla>(`/admin/v1/update/mla/${id}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}
export async function deleteMla(id: string) {
  return request<{ success: boolean; message?: string }>(
    `/admin/v1/mla/${id}`,
    { method: "DELETE" }
  );
}
