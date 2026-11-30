import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Mini Admin Dashboard</h1>
      <p>
        <Link href="/admin">Go to admin →</Link>
      </p>
    </main>
  );
}
