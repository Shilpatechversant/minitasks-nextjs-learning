import Sidebar from "@/app/components/admin/sidebar";
import Topbar from "@/app/components/admin/topbar";
import styles from "./admin.module.css";

export default function AdminLayout({ children }) {
  return (
    <div className={styles.shell}>
      <Sidebar />
      <div className={styles.main}>
        <Topbar />
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
