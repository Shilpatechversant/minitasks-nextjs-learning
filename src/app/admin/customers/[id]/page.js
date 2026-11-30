import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "../../admin.module.css";
import { getCustomer } from "../data";

export default async function CustomerDetailPage({ params }) {
  const { id } = await params;
  const customer = getCustomer(id);

  if (!customer) notFound();

  return (
    <>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>{customer.name}</h2>
      </div>
      <div className={styles.card}>
        <p className={styles.cardText}>Email: {customer.email}</p>
        <p className={styles.cardText}>Status: {customer.status}</p>
        <p className={styles.cardText}>
          <Link href="/admin/customers">← Back to customers</Link>
        </p>
      </div>
    </>
  );
}
