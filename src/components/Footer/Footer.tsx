import Link from 'next/link';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.section}>
            <h4 className={styles.title}>SevenDaysAWeek</h4>
            <p className={styles.description}>
              Find and book the perfect hotel for your next trip. 
              Best prices guaranteed.
            </p>
          </div>

          <div className={styles.section}>
            <h4 className={styles.title}>Quick Links</h4>
            <ul className={styles.links}>
              <li><Link href="/hotels">Search Hotels</Link></li>
              <li><Link href="/bookings">My Bookings</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4 className={styles.title}>Popular Destinations</h4>
            <ul className={styles.links}>
              <li><Link href="/hotels?city=Berlin">Berlin</Link></li>
              <li><Link href="/hotels?city=Munich">Munich</Link></li>
              <li><Link href="/hotels?city=Paris">Paris</Link></li>
              <li><Link href="/hotels?city=Rome">Rome</Link></li>
            </ul>
          </div>

          <div className={styles.section}>
            <h4 className={styles.title}>Support</h4>
            <ul className={styles.links}>
              <li><Link href="/help">Help Center</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} SevenDaysAWeek. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
