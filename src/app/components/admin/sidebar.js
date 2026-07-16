"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/app/admin/admin.module.css";

const sections = [
  {
    title: "Main",
    items: [{ href: "/admin", label: "Dashboard", exact: true }],
  },
  {
    title: "Catalog",
    items: [
      { href: "/admin/products", label: "Products", exact: true },
      { href: "/admin/products/categories", label: "Categories" },
    ],
  },
  {
    title: "People",
    items: [{ href: "/admin/customers", label: "Customers" }],
  },
];

function isActive(pathname, href, exact) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <Link href="/admin" className={styles.brand}>
        Admin
      </Link>
      <nav className={styles.nav}>
        {sections.map((section) => (
          <div key={section.title} className={styles.section}>
            <p className={styles.sectionTitle}>{section.title}</p>
            {section.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${
                  isActive(pathname, item.href, item.exact)
                    ? styles.navLinkActive
                    : ""
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <div className={styles.sidebarFooter}>
        <Link href="/" className={styles.backLink}>
          ← Home
        </Link>
      </div>
    </aside>
  );
}
