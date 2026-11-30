import styles from "./admin.module.css";

export default function AdminDashboard() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>Overview</h2>
      </div>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <p className={styles.statLabel}>Products</p>
          <p className={styles.statValue}>8</p>
        </div>
        <div className={styles.stat}>
          <p className={styles.statLabel}>Customers</p>
          <p className={styles.statValue}>3</p>
        </div>
      </div>
    </>
  );
}
