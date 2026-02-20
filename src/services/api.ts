import { Hotel, Room, Booking, BookingRequest, Payment, PaymentRequest, User } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8007';

// Generic fetch wrapper with error handling
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Hotel API
export const hotelAPI = {
  getAll: (): Promise<Hotel[]> => fetchAPI('/hotels'),

  search: (city: string): Promise<Hotel[]> => 
    fetchAPI(`/hotels?city=${encodeURIComponent(city)}`),

  getRooms: (hotelId: number): Promise<Room[]> => 
    fetchAPI(`/hotels/${hotelId}/rooms`),

  create: (hotel: Omit<Hotel, 'id'>): Promise<Hotel> => 
    fetchAPI('/hotels', {
      method: 'POST',
      body: JSON.stringify(hotel),
    }),

  addRoom: (hotelId: number, room: Omit<Room, 'id'>): Promise<Room> => 
    fetchAPI(`/hotels/${hotelId}/rooms`, {
      method: 'POST',
      body: JSON.stringify(room),
    }),
};

// Booking API
export const bookingAPI = {
  create: (request: BookingRequest): Promise<Booking> => 
    fetchAPI('/bookings', {
      method: 'POST',
      body: JSON.stringify(request),
    }),

  getUserBookings: (userId: number): Promise<Booking[]> => 
    fetchAPI(`/bookings/user/${userId}`),
};

// Payment API
export const paymentAPI = {
  makePayment: (request: PaymentRequest): Promise<Payment> => 
    fetchAPI('/payments', {
      method: 'POST',
      body: JSON.stringify(request),
    }),
};

// User API
export const userAPI = {
  create: (user: Omit<User, 'id'>): Promise<User> => 
    fetchAPI('/v1/api/user/add', {
      method: 'POST',
      body: JSON.stringify(user),
    }),

  search: (name: string, email: string): Promise<User> => 
    fetchAPI(`/v1/api/user/search?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`),

  getAll: (page: number, size: number, sort = 'id', direction = 'desc'): Promise<PageResponse<User>> => 
    fetchAPI(`/v1/api/user/all?page=${page}&size=${size}&sort=${sort}&direction=${direction}`),
};

// Paginated response type
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
