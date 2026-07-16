"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "../admin.module.css";

const tabs = [
  { href: "/admin/products", label: "All products", exact: true },
  { href: "/admin/products/categories", label: "Categories" },
];

export default function ProductsSubNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.subNav}>
      {tabs.map(({ href, label, exact }) => (
        <Link
          key={href}
          href={href}
          className={`${styles.subNavLink} ${
            (exact ? pathname === href : pathname.startsWith(href))
              ? styles.subNavLinkActive
              : ""
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
