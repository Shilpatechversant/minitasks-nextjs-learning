import { apiFetch } from "@/lib/api";

export async function GET() {
  const res = await apiFetch("/notifications", { cache: "no-store" });
  return Response.json(res.ok ? await res.json() : { unread: 0 });
}
