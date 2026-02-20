'use client';

import Link from 'next/link';
import styles from './Header.module.scss';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoText}>SevenDaysAWeek</span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/hotels" className={styles.navLink}>
            Hotels
          </Link>
          <Link href="/bookings" className={styles.navLink}>
            My Bookings
          </Link>
        </nav>

        <div className={styles.actions}>
          <Link href="/login" className={styles.loginBtn}>
            Log in
          </Link>
          <Link href="/register" className={styles.registerBtn}>
            Join for free
          </Link>
        </div>
      </div>
    </header>
  );
}
