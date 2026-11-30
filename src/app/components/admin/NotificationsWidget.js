"use client";

import { useNotifications } from "@/app/hooks/useNotifications";
import styles from "@/app/admin/admin.module.css";

export default function NotificationsWidget() {
  const { data } = useNotifications();
  const unread = data?.unread ?? 0;

  return (
    <div className={styles.notif} title="Unread notifications (live)">
      <span className={styles.notifLabel}>Notifications</span>
      {unread > 0 && <span className={styles.notifBadge}>{unread}</span>}
    </div>
  );
}
