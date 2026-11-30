"use client";

import styles from "../admin.module.css";

export default function Error({ error, reset }) {
  return (
    <div className={styles.stateBox}>
      <h1>Couldn&apos;t load products</h1>
      <p>{error?.message || "Something went wrong."}</p>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
