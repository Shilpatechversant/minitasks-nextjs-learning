import styles from "../admin.module.css";

export default function ProductSearch({ value, onChange }) {
  return (
    <input
      type="search"
      className={styles.filterInput}
      placeholder="Search by name or category…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search products"
    />
  );
}
