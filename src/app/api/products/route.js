import { apiFetch } from "@/lib/api";

export async function POST(request) {
  const res = await apiFetch("/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(await request.json()),
  });
  return Response.json(await res.json().catch(() => ({})), {
    status: res.status,
  });
}
