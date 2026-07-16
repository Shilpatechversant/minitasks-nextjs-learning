"use client";

import { useState } from "react";
import styles from "../admin.module.css";
import ProductList from "./ProductList";
import ProductSearch from "./ProductSearch";

export default function ProductFilter({ products }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = !q
    ? products
    : products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );

  return (
    <div className={styles.card}>
      <ProductSearch value={query} onChange={setQuery} />
      <ProductList products={filtered} />
    </div>
  );
}
