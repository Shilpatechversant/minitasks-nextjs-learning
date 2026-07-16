import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Not Found</h1>
      <Link href="/">Go home</Link>
    </div>
  );
}
