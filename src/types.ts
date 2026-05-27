/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Customer {
  id: string;
  name: string;
  whatsapp: string;
  phone: string;
  email: string;
  location: string;
  avatar: string;
  password?: string;
  vipPoints: number;
  vipTier: 'Classic' | 'Silver VIP' | 'Gold VIP' | 'Platinum Elite';
  favorites: string[]; // salon IDs
}

export interface Salon {
  id: string;
  name: string;
  description: string;
  whatsapp: string;
  phone: string;
  email: string;
  address: string;
  location: string;
  workingHours: string;
  logo: string;
  coverBanner: string;
  rating: number;
  reviewsCount: number;
}

export interface Professional {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string;
  category: string;
  description: string;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  salonId: string;
  salonName: string;
  service: Service;
  professional: Professional;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'pending' | 'confirmed' | 'cancelled';
  price: number;
  couponUsed?: string;
}

export interface Product {
  id: string;
  salonId: string;
  name: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  image: string;
  isPromoted: boolean;
  promoPrice?: number;
}

export interface GalleryItem {
  id: string;
  salonId: string;
  url: string;
  title: string;
  type: 'general' | 'before_after';
  beforeUrl?: string;
  afterUrl?: string;
  description?: string;
  createdAt: string;
}

export interface FeedPost {
  id: string;
  salonId: string;
  salonName: string;
  salonLogo: string;
  image: string;
  title: string;
  content: string;
  type: 'offer' | 'news' | 'before_after';
  beforeUrl?: string; // For before_after post types
  afterUrl?: string;
  likes: number;
  comments: { id: string; userName: string; text: string; createdAt: string }[];
  isLikedByMe?: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  salonId: string;
  customerId: string;
  customerName: string;
  customerAvatar: string;
  rating: number; // 1-5 stars
  comment: string;
  createdAt: string;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  description: string;
  minSpend?: number;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'booking' | 'system' | 'promo';
  createdAt: string;
  read: boolean;
}

export interface ReportData {
  customerCount: number;
  productsSold: number;
  bookingsCount: number;
  totalRevenue: number;
  topServices: { name: string; count: number; revenue: number }[];
  dailyFaturamento: { date: string; value: number }[];
  weeklyFaturamento: { week: string; value: number }[];
  monthlyFaturamento: { month: string; value: number }[];
}
