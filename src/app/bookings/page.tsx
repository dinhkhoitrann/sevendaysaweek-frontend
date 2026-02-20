'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { bookingAPI } from '@/services/api';
import { Booking } from '@/types';
import styles from './page.module.scss';

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Demo user ID - in a real app, this would come from authentication
  const userId = 1;

  useEffect(() => {
    async function fetchBookings() {
      setLoading(true);
      setError(null);
      
      try {
        const data = await bookingAPI.getUserBookings(userId);
        setBookings(data);
      } catch (err) {
        setError('Failed to load bookings. Please try again.');
        console.error('Error fetching bookings:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'CONFIRMED':
        return 'badge-success';
      case 'PENDING':
        return 'badge-warning';
      case 'CANCELLED':
        return 'badge-error';
      default:
        return '';
    }
  };

  const getPaymentBadge = (status: string) => {
    switch (status) {
      case 'PAID':
        return 'badge-success';
      case 'PARTIALLY_PAID':
        return 'badge-warning';
      case 'UNPAID':
        return 'badge-error';
      default:
        return '';
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>My Bookings</h1>
          <p>Manage your hotel reservations</p>
        </div>

        {loading && (
          <div className={styles.loading}>
            <div className="loading-spinner" />
            <p>Loading your bookings...</p>
          </div>
        )}

        {error && (
          <div className={styles.error}>
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="btn btn-secondary"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && bookings.length === 0 && (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>📋</span>
            <h2>No bookings yet</h2>
            <p>Start exploring hotels and make your first reservation!</p>
            <Link href="/hotels" className="btn btn-primary">
              Browse Hotels
            </Link>
          </div>
        )}

        {!loading && !error && bookings.length > 0 && (
          <div className={styles.bookingsList}>
            {bookings.map((booking) => (
              <div key={booking.id} className={styles.bookingCard}>
                <div className={styles.bookingHeader}>
                  <div>
                    <span className={`badge ${getStatusBadge(booking.status)}`}>
                      {booking.status}
                    </span>
                    <span className={`badge ${getPaymentBadge(booking.paymentStatus)}`}>
                      {booking.paymentStatus.replace('_', ' ')}
                    </span>
                  </div>
                  <span className={styles.bookingId}>Booking #{booking.id}</span>
                </div>

                <div className={styles.bookingContent}>
                  <div className={styles.roomInfo}>
                    <h3>{booking.room.type}</h3>
                    <p>👤 Capacity: {booking.room.capacity} guests</p>
                  </div>

                  <div className={styles.dates}>
                    <div className={styles.dateItem}>
                      <span className={styles.dateLabel}>Check-in</span>
                      <span className={styles.dateValue}>{formatDate(booking.checkInDate)}</span>
                    </div>
                    <div className={styles.dateArrow}>→</div>
                    <div className={styles.dateItem}>
                      <span className={styles.dateLabel}>Check-out</span>
                      <span className={styles.dateValue}>{formatDate(booking.checkOutDate)}</span>
                    </div>
                  </div>
                </div>

                <div className={styles.bookingFooter}>
                  <div className={styles.price}>
                    <span className={styles.priceLabel}>Total</span>
                    <span className={styles.priceValue}>€{booking.totalPrice.toFixed(2)}</span>
                  </div>
                  
                  {booking.paymentStatus === 'UNPAID' && (
                    <button className="btn btn-primary">
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
