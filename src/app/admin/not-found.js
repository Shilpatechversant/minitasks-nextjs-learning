import Link from "next/link";
import styles from "./admin.module.css";

export default function AdminNotFound() {
  return (
    <div className={styles.stateBox}>
      <h1>Not found</h1>
      <p>This admin page does not exist.</p>
      <Link href="/admin">Back to dashboard</Link>
    </div>
  );
}
