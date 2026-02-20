'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { hotelAPI, bookingAPI } from '@/services/api';
import { Hotel, Room } from '@/types';
import styles from './page.module.scss';

export default function HotelDetailPage() {
  const params = useParams();
  const router = useRouter();
  const hotelId = parseInt(params.id as string);

  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [bookingForm, setBookingForm] = useState({
    checkIn: '',
    checkOut: '',
    userId: 1, // Demo user ID
  });
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      
      try {
        const [hotelsData, roomsData] = await Promise.all([
          hotelAPI.getAll(),
          hotelAPI.getRooms(hotelId),
        ]);
        
        const foundHotel = hotelsData.find(h => h.id === hotelId);
        if (!foundHotel) {
          setError('Hotel not found');
          return;
        }
        
        setHotel(foundHotel);
        setRooms(roomsData);
      } catch (err) {
        setError('Failed to load hotel details. Please try again.');
        console.error('Error fetching hotel:', err);
      } finally {
        setLoading(false);
      }
    }

    if (hotelId) {
      fetchData();
    }
  }, [hotelId]);

  const handleBookRoom = async () => {
    if (!selectedRoom || !bookingForm.checkIn || !bookingForm.checkOut) {
      alert('Please select dates and a room');
      return;
    }

    setBooking(true);
    try {
      await bookingAPI.create({
        userId: bookingForm.userId,
        roomId: selectedRoom.id,
        checkInDate: bookingForm.checkIn,
        checkOutDate: bookingForm.checkOut,
      });
      
      alert('Booking confirmed!');
      router.push('/bookings');
    } catch (err) {
      alert('Failed to create booking. Please try again.');
      console.error('Booking error:', err);
    } finally {
      setBooking(false);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? styles.starFilled : styles.starEmpty}>
        ★
      </span>
    ));
  };

  const today = new Date().toISOString().split('T')[0];

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>
          <div className="loading-spinner" />
          <p>Loading hotel details...</p>
        </div>
      </div>
    );
  }

  if (error || !hotel) {
    return (
      <div className={styles.page}>
        <div className={styles.error}>
          <p>{error || 'Hotel not found'}</p>
          <button onClick={() => router.back()} className="btn btn-secondary">
            Go back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Hotel Header */}
      <section className={styles.header}>
        <div className={styles.container}>
          <div className={styles.stars}>{renderStars(hotel.starRating || 0)}</div>
          <h1 className={styles.name}>{hotel.name}</h1>
          <p className={styles.location}>
            📍 {hotel.address}, {hotel.city}, {hotel.country}
          </p>
        </div>
      </section>

      {/* Hotel Content */}
      <section className={styles.content}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Main Content */}
            <div className={styles.main}>
              {/* Image Placeholder */}
              <div className={styles.imageGallery}>
                <div className={styles.imagePlaceholder}>
                  <span>🏨</span>
                </div>
              </div>

              {/* Description */}
              {hotel.description && (
                <div className={styles.section}>
                  <h2>About this hotel</h2>
                  <p>{hotel.description}</p>
                </div>
              )}

              {/* Rooms */}
              <div className={styles.section}>
                <h2>Available Rooms</h2>
                {rooms.length === 0 ? (
                  <p className={styles.noRooms}>No rooms available at this time.</p>
                ) : (
                  <div className={styles.roomsList}>
                    {rooms.map((room) => (
                      <div
                        key={room.id}
                        className={`${styles.roomCard} ${
                          selectedRoom?.id === room.id ? styles.selected : ''
                        } ${!room.available ? styles.unavailable : ''}`}
                        onClick={() => room.available && setSelectedRoom(room)}
                      >
                        <div className={styles.roomInfo}>
                          <h3>{room.type}</h3>
                          <p>👤 Up to {room.capacity} guests</p>
                          <span className={`badge ${room.available ? 'badge-success' : 'badge-error'}`}>
                            {room.available ? 'Available' : 'Booked'}
                          </span>
                        </div>
                        <div className={styles.roomPrice}>
                          <span className={styles.price}>€{room.pricePerNight.toFixed(2)}</span>
                          <span className={styles.perNight}>per night</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className={styles.sidebar}>
              <div className={styles.bookingCard}>
                <h3>Book this hotel</h3>
                
                <div className={styles.formGroup}>
                  <label htmlFor="checkIn">Check-in</label>
                  <input
                    type="date"
                    id="checkIn"
                    min={today}
                    value={bookingForm.checkIn}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, checkIn: e.target.value }))}
                    className="form-input"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="checkOut">Check-out</label>
                  <input
                    type="date"
                    id="checkOut"
                    min={bookingForm.checkIn || today}
                    value={bookingForm.checkOut}
                    onChange={(e) => setBookingForm(prev => ({ ...prev, checkOut: e.target.value }))}
                    className="form-input"
                  />
                </div>

                {selectedRoom && (
                  <div className={styles.selectedRoom}>
                    <p>Selected: <strong>{selectedRoom.type}</strong></p>
                    <p className={styles.totalPrice}>
                      €{selectedRoom.pricePerNight.toFixed(2)} / night
                    </p>
                  </div>
                )}

                <button
                  onClick={handleBookRoom}
                  disabled={!selectedRoom || !bookingForm.checkIn || !bookingForm.checkOut || booking}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  {booking ? 'Booking...' : 'Book Now'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
