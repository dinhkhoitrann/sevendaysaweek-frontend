import Link from 'next/link';
import { Hotel } from '@/types';
import styles from './HotelCard.module.scss';

interface HotelCardProps {
  hotel: Hotel;
}

export default function HotelCard({ hotel }: HotelCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty}>
        ★
      </span>
    ));
  };

  const lowestPrice = hotel.rooms?.reduce((min, room) => {
    return room.available && room.pricePerNight < min ? room.pricePerNight : min;
  }, Infinity);

  return (
    <Link href={`/hotels/${hotel.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <div className={styles.imagePlaceholder}>
          <span>🏨</span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.stars}>{renderStars(hotel.starRating || 0)}</div>
          <h3 className={styles.name}>{hotel.name}</h3>
          <p className={styles.location}>
            📍 {hotel.address}, {hotel.city}, {hotel.country}
          </p>
        </div>

        {hotel.description && (
          <p className={styles.description}>{hotel.description}</p>
        )}

        <div className={styles.footer}>
          <div className={styles.roomInfo}>
            {hotel.rooms && hotel.rooms.length > 0 ? (
              <span className={styles.roomCount}>
                {hotel.rooms.filter(r => r.available).length} rooms available
              </span>
            ) : (
              <span className={styles.noRooms}>Check availability</span>
            )}
          </div>

          <div className={styles.priceSection}>
            {lowestPrice && lowestPrice !== Infinity ? (
              <>
                <span className={styles.priceLabel}>from</span>
                <span className={styles.price}>€{lowestPrice.toFixed(2)}</span>
                <span className={styles.priceUnit}>per night</span>
              </>
            ) : (
              <span className={styles.checkPrice}>View prices</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
