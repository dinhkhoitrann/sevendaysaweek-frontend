import { SearchForm } from '@/components';
import styles from './page.module.scss';

const popularDestinations = [
  { name: 'Berlin', country: 'Germany', emoji: '🇩🇪' },
  { name: 'Munich', country: 'Germany', emoji: '🇩🇪' },
  { name: 'Paris', country: 'France', emoji: '🇫🇷' },
  { name: 'Rome', country: 'Italy', emoji: '🇮🇹' },
  { name: 'London', country: 'UK', emoji: '🇬🇧' },
  { name: 'Amsterdam', country: 'Netherlands', emoji: '🇳🇱' },
];

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Find hotels for your next trip
          </h1>
          <p className={styles.heroSubtitle}>
            Search and book hotels at the best prices
          </p>
        </div>
        <div className={styles.searchContainer}>
          <SearchForm variant="hero" />
        </div>
      </section>

      {/* Benefits Section */}
      <section className={styles.benefits}>
        <div className={styles.container}>
          <div className={styles.benefitsGrid}>
            <div className={styles.benefitCard}>
              <span className={styles.benefitIcon}>💰</span>
              <h3>Best Price Guarantee</h3>
              <p>We match any lower price you find</p>
            </div>
            <div className={styles.benefitCard}>
              <span className={styles.benefitIcon}>🔄</span>
              <h3>Free Cancellation</h3>
              <p>Flexible booking with most hotels</p>
            </div>
            <div className={styles.benefitCard}>
              <span className={styles.benefitIcon}>📞</span>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer service</p>
            </div>
            <div className={styles.benefitCard}>
              <span className={styles.benefitIcon}>⭐</span>
              <h3>Verified Reviews</h3>
              <p>Real reviews from real guests</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className={styles.destinations}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Popular Destinations</h2>
          <div className={styles.destinationsGrid}>
            {popularDestinations.map((dest) => (
              <a
                key={dest.name}
                href={`/hotels?city=${dest.name}`}
                className={styles.destinationCard}
              >
                <span className={styles.destinationEmoji}>{dest.emoji}</span>
                <div className={styles.destinationInfo}>
                  <h3>{dest.name}</h3>
                  <p>{dest.country}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <div className={styles.ctaContent}>
            <h2>Join for free and save more</h2>
            <p>Get exclusive member-only deals and instant savings up to 50%</p>
            <a href="/register" className={styles.ctaButton}>
              Join for free
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
