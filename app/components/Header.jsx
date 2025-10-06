import styles from "./Header.module.css";
import React from "react";

const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>astro-dossier</h1>
      <h2 className={styles.subtitle}>// demo mode //</h2>
      <p className={styles.description}>
        Explore the capabilities of the astro-dossier application.
      </p>
    </header>
  );
};

export default Header;
