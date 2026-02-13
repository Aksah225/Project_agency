"use client";

import styles from "../../assets/css/Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>VentoVeda</div>
      <ul className={styles.navLinks}>
        <li>Home</li>
        <li>Services</li>
        <li>Clients</li>
        <li>Testimonials</li>
        <li>Newsletter</li>
      </ul>
    </nav>
  );
}
