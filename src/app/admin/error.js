"use client";

import styles from "./admin.module.css";

export default function AdminError({ error, reset }) {
  return (
    <div className={styles.stateBox}>
      <h1>Something went wrong</h1>
      <p>{error?.message || "An unexpected error occurred."}</p>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
