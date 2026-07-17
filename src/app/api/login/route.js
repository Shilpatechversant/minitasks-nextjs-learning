import { cookies } from "next/headers";
import { apiBase, TOKEN_COOKIE } from "@/lib/api";

export async function POST(request) {
  const res = await fetch(`${apiBase()}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(await request.json()),
  });
  const data = await res.json().catch(() => ({}));

  if (!data.token) {
    return Response.json(
      { message: data.message || "Login failed" },
      { status: 401 },
    );
  }

  (await cookies()).set(TOKEN_COOKIE, data.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 604800,
  });
  return Response.json({ user: data.user });
}
