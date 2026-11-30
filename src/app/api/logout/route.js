import { cookies } from "next/headers";
import { apiFetch, TOKEN_COOKIE } from "@/lib/api";

export async function POST() {
  await apiFetch("/logout", { method: "POST" }).catch(() => {});
  (await cookies()).delete(TOKEN_COOKIE);
  return Response.json({ ok: true });
}
