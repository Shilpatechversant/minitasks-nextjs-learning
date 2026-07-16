import styles from "@/app/admin/admin.module.css";

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <h1 className={styles.topbarTitle}>Dashboard</h1>
      <div className={styles.topbarActions}>
        <span className={styles.topbarUser}>Admin</span>
        <div className={styles.avatar} aria-label="User avatar">
          A
        </div>
      </div>
    </header>
  );
}
