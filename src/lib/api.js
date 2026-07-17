import { cookies } from "next/headers";

export const TOKEN_COOKIE = "api_token";

export const apiBase = () =>
  (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");

export async function apiFetch(path, options = {}) {
  const token = (await cookies()).get(TOKEN_COOKIE)?.value;
  return fetch(`${apiBase()}${path}`, {
    ...options,
    headers: {
      Accept: "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });
}
