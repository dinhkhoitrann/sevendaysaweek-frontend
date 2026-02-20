import { HotelCard } from '@/components';
import { Hotel } from '@/types';
import styles from './HotelsList.module.scss';
import { hotelAPI } from '@/services/api';

async function getHotels(city?: string): Promise<Hotel[]> {
  const hotels = city ? hotelAPI.search(city) : hotelAPI.getAll();
  return hotels;
}

interface HotelsListProps {
  city?: string;
}

export default async function HotelsList({ city }: HotelsListProps) {
  const hotels = await getHotels(city);

  return (
    <section className={styles.results}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>
            {city ? `Hotels in ${city}` : 'All Hotels'}
          </h1>
          <p className={styles.count}>
            {hotels.length} {hotels.length === 1 ? 'hotel' : 'hotels'} found
          </p>
        </div>

        {hotels.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🏨</span>
            <h2>No hotels found</h2>
            <p>
              Try searching for a different location or adjusting your filters.
            </p>
          </div>
        ) : (
          <div className={styles.hotelsList}>
            {hotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
