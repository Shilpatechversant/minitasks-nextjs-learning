"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../admin.module.css";

const tabs = [
  { href: "/admin/products", label: "All products", exact: true },
  { href: "/admin/products/categories", label: "Categories" },
];

export default function ProductsLayout({ children }) {
  const pathname = usePathname();

  return (
    <>
      <div className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>Products</h2>
        <p className={styles.pageDesc}>Nested routes under Catalog.</p>
      </div>
      <nav className={styles.subNav}>
        {tabs.map((tab) => {
          const active = tab.exact
            ? pathname === tab.href
            : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`${styles.subNavLink} ${
                active ? styles.subNavLinkActive : ""
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>
      {children}
    </>
  );
}
