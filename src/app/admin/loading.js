import styles from "./admin.module.css";

export default function AdminLoading() {
  return (
    <div className={styles.stateBox}>
      <h1>Loading…</h1>
      <p>Please wait.</p>
    </div>
  );
}
