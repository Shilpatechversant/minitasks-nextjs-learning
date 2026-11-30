import styles from "../admin.module.css";

export default function ProductList({ products }) {
  if (!products.length) {
    return <p className={styles.emptyState}>No products found.</p>;
  }

  return (
    <ul className={styles.list}>
      {products.map((p) => (
        <li key={p.id} className={styles.listItem}>
          <div className={styles.productRow}>
            <div>
              <div className={styles.productName}>{p.name}</div>
              <div className={styles.meta}>
                Stock: {p.stock} · {p.status}
              </div>
            </div>
            <span className={styles.productPrice}>${p.price.toFixed(2)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
