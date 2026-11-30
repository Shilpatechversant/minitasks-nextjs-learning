import Link from "next/link";
import styles from "../admin.module.css";
import { customers } from "./data";

export default function CustomersPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>Customers</h2>
      </div>
      <div className={styles.card}>
        <ul className={styles.list}>
          {customers.map((c) => (
            <li key={c.id} className={styles.listItem}>
              <Link
                href={`/admin/customers/${c.id}`}
                className={styles.listLink}
              >
                {c.name}
                <div className={styles.meta}>{c.email}</div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
