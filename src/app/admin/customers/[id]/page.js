import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../../admin.module.css";

const customers = {
  1: { name: "Alice Johnson", email: "alice@example.com", status: "Active" },
  2: { name: "Bob Smith", email: "bob@example.com", status: "Active" },
  3: { name: "Carol Lee", email: "carol@example.com", status: "Inactive" },
};

export default async function CustomerDetailPage({ params }) {
  const { id } = await params;
  const customer = customers[id];

  if (!customer) {
    notFound();
  }

  return (
    <>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>{customer.name}</h2>
        <p className={styles.pageDesc}>
          Dynamic route: /admin/customers/{id}
        </p>
      </div>
      <div className={styles.card}>
        <p className={styles.cardText}>Email: {customer.email}</p>
        <p className={styles.cardText}>Status: {customer.status}</p>
        <p className={styles.cardText} style={{ marginTop: "1rem" }}>
          <Link href="/admin/customers">← Back to customers</Link>
        </p>
      </div>
    </>
  );
}
