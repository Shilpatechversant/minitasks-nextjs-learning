import styles from "../admin.module.css";

export default function ProductsPage() {
  return (
    <div className={styles.card}>
      <p className={styles.cardText}>Product list (nested route: /admin/products).</p>
    </div>
  );
}
