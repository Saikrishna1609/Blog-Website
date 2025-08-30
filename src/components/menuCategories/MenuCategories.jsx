import Link from "next/link";
import React from "react";
import styles from "./menuCategories.module.css";

const MenuCategories = () => {
  return (
    <div className={styles.categoryList}>
      <Link
        href="/blog?cat=IITs"
        className={`${styles.categoryItem} ${styles.IITs}`}
      >
        IITs
      </Link>
      <Link href="/blog?cat=NITs" className={`${styles.categoryItem} ${styles.NITs}`}>
        NITs
      </Link>
      <Link href="/blog?cat=IIITs" className={`${styles.categoryItem} ${styles.IIITs}`}>
        IIITs
      </Link>
      <Link href="/blog?cat=IIScs" className={`${styles.categoryItem} ${styles.IIScs}`}>
        IIScs
      </Link>
      <Link href="/blog?cat=BITS" className={`${styles.categoryItem} ${styles.BITS}`}>
        BITS
      </Link>
      <Link href="/blog?cat=Student" className={`${styles.categoryItem} ${styles.Student}`}>
        Student
      </Link>
    </div>
  );
};

export default MenuCategories;