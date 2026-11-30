import { apiFetch } from "@/lib/api";

export async function getProducts() {
  const res = await apiFetch("/products", { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to fetch products (${res.status})`);

  const data = await res.json();
  return (Array.isArray(data) ? data : (data.data ?? [])).map((p) => ({
    id: String(p.id),
    name: p.name,
    price: Number(p.price) || 0,
    stock: p.stock ?? 0,
    status: p.status ? "Active" : "Inactive",
  }));
}
