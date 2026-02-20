// Hotel types
export interface Hotel {
  id: number;
  name: string;
  description: string;
  address: string;
  city: string;
  country: string;
  starRating: number;
  rooms?: Room[];
}

export interface Room {
  id: number;
  type: string;
  pricePerNight: number;
  capacity: number;
  available: boolean;
}

// Booking types
export interface Booking {
  id: number;
  checkInDate: string;
  checkOutDate: string;
  totalPrice: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  user: User;
  room: Room;
}

export type BookingStatus = 'CONFIRMED' | 'CANCELLED' | 'PENDING';
export type PaymentStatus = 'UNPAID' | 'PAID' | 'PARTIALLY_PAID';

export interface BookingRequest {
  userId: number;
  roomId: number;
  checkInDate: string;
  checkOutDate: string;
}

// User types
export interface User {
  id: number;
  userName: string;
  userEmail: string;
  billingAddress?: BillingAddress;
}

export interface BillingAddress {
  id: number;
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

// Payment types
export interface Payment {
  id: number;
  amount: number;
  method: string;
  status: string;
  transactionDate: string;
}

export interface PaymentRequest {
  bookingId: number;
  amount: number;
  method: string;
}

// Search params
export interface SearchParams {
  city?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}
