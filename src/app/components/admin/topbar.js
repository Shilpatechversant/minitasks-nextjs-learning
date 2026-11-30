import styles from "@/app/admin/admin.module.css";
import LogoutButton from "@/app/components/admin/LogoutButton";
import NotificationsWidget from "@/app/components/admin/NotificationsWidget";

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <h1 className={styles.topbarTitle}>Dashboard</h1>
      <div className={styles.topbarActions}>
        <NotificationsWidget />
        <span className={styles.topbarUser}>Admin</span>
        <div className={styles.avatar} aria-label="User avatar">
          A
        </div>
        <LogoutButton />
      </div>
    </header>
  );
}
