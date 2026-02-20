'use client';

import { useSearchParams } from 'next/navigation';
import { SearchForm } from '@/components';
import styles from './SearchSection.module.scss';

export default function SearchSection() {
  const searchParams = useSearchParams();
  const city = searchParams.get('city') || '';
  const checkIn = searchParams.get('checkIn') || '';
  const checkOut = searchParams.get('checkOut') || '';
  const guests = parseInt(searchParams.get('guests') || '1');

  return (
    <section className={styles.searchSection}>
      <div className={styles.container}>
        <SearchForm
          initialCity={city}
          initialCheckIn={checkIn}
          initialCheckOut={checkOut}
          initialGuests={guests}
          variant='inline'
        />
      </div>
    </section>
  );
}
