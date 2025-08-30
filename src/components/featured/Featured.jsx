import React from "react";
import styles from "./featured.module.css";
import Image from "next/image";

const Featured = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        <b>Hey, Welcome to PRASTHA!</b> Discover the world of Engineering.
      </h1>
      <div className={styles.post}>
        <div className={styles.imgContainer}>
          <Image src="/nit-ap.jpg" alt="" fill className={styles.image} />
        </div>
        <div className={styles.textContainer}>
          <h1 className={styles.postTitle}>National Institute of Technology Andhra Pradesh</h1>
          <p className={styles.postDesc}>
          NIT Andhra Pradesh (NIT AP), while being the youngest NIT, is a rapidly growing 
          institution known for its strong placement record and emerging reputation, 
          with a focus on fostering innovation and entrepreneurial spirit.
          </p>
          <button className={styles.button}>Read More</button>
        </div>
      </div>
    </div>
  );
};

export default Featured;