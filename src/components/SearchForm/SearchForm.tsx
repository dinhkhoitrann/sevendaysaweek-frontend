'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import styles from './SearchForm.module.scss';

interface SearchFormProps {
  initialCity?: string;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  variant?: 'hero' | 'inline';
}

export default function SearchForm({
  initialCity = '',
  initialCheckIn = '',
  initialCheckOut = '',
  initialGuests = 1,
  variant = 'hero',
}: SearchFormProps) {
  const router = useRouter();
  const [city, setCity] = useState(initialCity);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    const params = new URLSearchParams();
    if (city) params.set('city', city);
    if (checkIn) params.set('checkIn', checkIn);
    if (checkOut) params.set('checkOut', checkOut);
    if (guests) params.set('guests', guests.toString());
    
    router.push(`/hotels?${params.toString()}`);
  };

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];

  return (
    <form 
      className={`${styles.form} ${styles[variant]}`} 
      onSubmit={handleSubmit}
    >
      <div className={styles.inputGroup}>
        <label htmlFor="city" className={styles.label}>
          <span className={styles.icon}>📍</span>
          Location
        </label>
        <input
          type="text"
          id="city"
          placeholder="City, hotel, region, address"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className={styles.input}
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="checkIn" className={styles.label}>
          <span className={styles.icon}>📅</span>
          Check-in
        </label>
        <input
          type="date"
          id="checkIn"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          min={today}
          className={styles.input}
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="checkOut" className={styles.label}>
          <span className={styles.icon}>📅</span>
          Check-out
        </label>
        <input
          type="date"
          id="checkOut"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          min={checkIn || today}
          className={styles.input}
        />
      </div>

      <div className={styles.inputGroup}>
        <label htmlFor="guests" className={styles.label}>
          <span className={styles.icon}>👤</span>
          Guests
        </label>
        <select
          id="guests"
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className={styles.input}
        >
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <option key={num} value={num}>
              {num} {num === 1 ? 'Guest' : 'Guests'}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className={styles.submitBtn}>
        Search hotels
      </button>
    </form>
  );
}
