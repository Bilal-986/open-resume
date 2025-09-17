import { BACKEND_API_BASE_URL } from "lib/constants";
import type { Resume } from "lib/redux/types";

export type ResumeRecord = {
  id: number;
  title: string;
  data: Resume;
  created_at: string;
  updated_at: string;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BACKEND_API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${init?.method || "GET"} ${path} failed: ${res.status} ${text}`);
  }
  return res.json();
}

export async function createResume(payload: { title?: string; data: Resume }): Promise<ResumeRecord> {
  return request<ResumeRecord>(`/resumes/`, {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateResume(id: number, payload: { title?: string; data: Resume }): Promise<ResumeRecord> {
  return request<ResumeRecord>(`/resumes/${id}/`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function getResume(id: number): Promise<ResumeRecord> {
  return request<ResumeRecord>(`/resumes/${id}/`);
}

export async function listResumes(): Promise<ResumeRecord[]> {
  return request<ResumeRecord[]>(`/resumes/`);
}

export async function getLatestResume(): Promise<ResumeRecord | undefined> {
  const items = await listResumes();
  return items[0];
} 