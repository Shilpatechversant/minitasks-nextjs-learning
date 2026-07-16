import Link from "next/link";
import styles from "../admin.module.css";

const customers = [
  { id: "1", name: "Alice Johnson", email: "alice@example.com" },
  { id: "2", name: "Bob Smith", email: "bob@example.com" },
  { id: "3", name: "Carol Lee", email: "carol@example.com" },
];

export default function CustomersPage() {
  return (
    <>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>Customers</h2>
        <p className={styles.pageDesc}>
          Click a customer for the dynamic detail page.
        </p>
      </div>
      <div className={styles.card}>
        <ul className={styles.list}>
          {customers.map((customer) => (
            <li key={customer.id} className={styles.listItem}>
              <Link
                href={`/admin/customers/${customer.id}`}
                className={styles.listLink}
              >
                {customer.name}
                <div className={styles.meta}>{customer.email}</div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
