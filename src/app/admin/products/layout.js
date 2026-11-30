import styles from "../admin.module.css";
import ProductsSubNav from "./ProductsSubNav";

export default function ProductsLayout({ children }) {
  return (
    <>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>Products</h2>
      </div>
      <ProductsSubNav />
      {children}
    </>
  );
}
