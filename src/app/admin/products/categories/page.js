import styles from "../../admin.module.css";

export default function CategoriesPage() {
  return (
    <div className={styles.card}>
      <p className={styles.cardText}>
        Categories (nested route: /admin/products/categories).
      </p>
    </div>
  );
}
