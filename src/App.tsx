/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Landing from './components/Landing';
import ClientPanel from './components/ClientPanel';
import SalonPanel from './components/SalonPanel';
import Chatbot from './components/Chatbot';
import AdminPanel from './components/AdminPanel';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import { Customer, Salon, Product, FeedPost, Review, Booking, Coupon } from './types';
import { 
  INITIAL_SALONS, SERVICES, PROFESSIONALS, INITIAL_PRODUCTS, 
  INITIAL_FEED, INITIAL_REVIEWS, COUPONS 
} from './data';
import { firebaseAPI } from './services/firebase';

export default function App() {
  const [userRole, setUserRole] = useState<'none' | 'customer' | 'salon' | 'admin'>('none');
  const [currentCustomer, setCurrentCustomer] = useState<Customer | null>(null);
  const [currentSalon, setCurrentSalon] = useState<Salon | null>(null);

  // Core synchronized states
  const [salons, setSalons] = useState<Salon[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [feedPosts, setFeedPosts] = useState<FeedPost[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Real-Time Firebase Streaming Subscriptions
  useEffect(() => {
    // 1. Salons stream
    const unsubSalons = firebaseAPI.getSalons((data) => {
      setSalons(data);
      localStorage.setItem('nl_salons', JSON.stringify(data));
    });

    // 2. Products stream
    const unsubProducts = firebaseAPI.getProducts((data) => {
      setProducts(data);
      localStorage.setItem('nl_products', JSON.stringify(data));
    });

    // 3. Feed posts stream
    const unsubFeed = firebaseAPI.getFeed((data) => {
      setFeedPosts(data);
      localStorage.setItem('nl_feed', JSON.stringify(data));
    });

    // 4. Client Reviews stream
    const unsubReviews = firebaseAPI.getReviews((data) => {
      setReviews(data);
      localStorage.setItem('nl_reviews', JSON.stringify(data));
    });

    // 5. Booking appointment stream
    const unsubBookings = firebaseAPI.getAllBookings((data) => {
      setBookings(data);
      localStorage.setItem('nl_bookings', JSON.stringify(data));
    });

    // Hydrate current active session if exists
    const savedRole = localStorage.getItem('nl_session_role');
    const savedUser = localStorage.getItem('nl_session_user');
    if (savedRole && savedUser) {
      setUserRole(savedRole as any);
      if (savedRole === 'customer') {
        setCurrentCustomer(JSON.parse(savedUser));
      } else {
        setCurrentSalon(JSON.parse(savedUser));
      }
    }

    return () => {
      unsubSalons();
      unsubProducts();
      unsubFeed();
      unsubReviews();
      unsubBookings();
    };
  }, []);

  // Save states helper wrappers (writes directly to Firebase and triggers sync)
  const handleUpdateSalons = async (updated: Salon[]) => {
    for (const s of updated) {
      const existing = salons.find(es => es.id === s.id);
      if (!existing || JSON.stringify(s) !== JSON.stringify(existing)) {
        await firebaseAPI.updateSalon(s);
      }
    }
    setSalons(updated);
    localStorage.setItem('nl_salons', JSON.stringify(updated));
  };

  const handleUpdateProducts = async (updated: Product[]) => {
    for (const p of updated) {
      const existing = products.find(ep => ep.id === p.id);
      if (!existing || JSON.stringify(p) !== JSON.stringify(existing)) {
        await firebaseAPI.addProduct(p);
      }
    }
    for (const p of products) {
      if (!updated.some(up => up.id === p.id)) {
        await firebaseAPI.deleteProduct(p.id);
      }
    }
    setProducts(updated);
    localStorage.setItem('nl_products', JSON.stringify(updated));
  };

  const handleUpdateFeed = async (updated: FeedPost[]) => {
    for (const f of updated) {
      const existing = feedPosts.find(ef => ef.id === f.id);
      if (!existing || JSON.stringify(f) !== JSON.stringify(existing)) {
        await firebaseAPI.addFeedPost(f);
      }
    }
    for (const f of feedPosts) {
      if (!updated.some(uf => uf.id === f.id)) {
        await firebaseAPI.deleteFeedPost(f.id);
      }
    }
    setFeedPosts(updated);
    localStorage.setItem('nl_feed', JSON.stringify(updated));
  };

  const handleUpdateReviews = async (updated: Review[]) => {
    for (const r of updated) {
      const existing = reviews.find(er => er.id === r.id);
      if (!existing || JSON.stringify(r) !== JSON.stringify(existing)) {
        await firebaseAPI.addReview(r);
      }
    }
    setReviews(updated);
    localStorage.setItem('nl_reviews', JSON.stringify(updated));
  };

  const handleUpdateBookings = async (updated: Booking[]) => {
    for (const b of updated) {
      const existing = bookings.find(eb => eb.id === b.id);
      if (!existing || JSON.stringify(b) !== JSON.stringify(existing)) {
        await firebaseAPI.addBooking(b);
      }
    }
    setBookings(updated);
    localStorage.setItem('nl_bookings', JSON.stringify(updated));
  };

  const handleUpdateCustomer = async (updated: Customer) => {
    setCurrentCustomer(updated);
    localStorage.setItem('nl_session_user', JSON.stringify(updated));
    await firebaseAPI.saveCustomerProfile(updated);
  };

  const handleUpdateSalon = async (updated: Salon) => {
    setCurrentSalon(updated);
    localStorage.setItem('nl_session_user', JSON.stringify(updated));
    await firebaseAPI.updateSalon(updated);
  };

  const loginCustomerAction = (cust: Customer) => {
    setUserRole('customer');
    setCurrentCustomer(cust);
    localStorage.setItem('nl_session_role', 'customer');
    localStorage.setItem('nl_session_user', JSON.stringify(cust));
  };

  const loginSalonAction = (sal: Salon) => {
    setUserRole('salon');
    setCurrentSalon(sal);
    localStorage.setItem('nl_session_role', 'salon');
    localStorage.setItem('nl_session_user', JSON.stringify(sal));

    // make sure this salon exists in the current registry
    const exists = salons.some(s => s.id === sal.id);
    if (!exists) {
      handleUpdateSalons([...salons, sal]);
    }
  };

  const loginAdminAction = (email: string) => {
    setUserRole('admin');
    localStorage.setItem('nl_session_role', 'admin');
    localStorage.setItem('nl_session_user', JSON.stringify({ id: 'admin-master', name: 'Master Administrator', email }));
  };

  const handleLogoutAction = () => {
    setUserRole('none');
    setCurrentCustomer(null);
    setCurrentSalon(null);
    localStorage.removeItem('nl_session_role');
    localStorage.removeItem('nl_session_user');
  };

  return (
    <>
      {userRole === 'none' && (
        <Landing 
          onLoginCustomer={loginCustomerAction}
          onLoginSalon={loginSalonAction}
          onLoginAdmin={loginAdminAction}
          salons={salons}
        />
      )}

      {userRole === 'admin' && (
        <AdminPanel
          onLogout={handleLogoutAction}
          salons={salons}
          bookings={bookings}
          products={products}
          onUpdateSalons={handleUpdateSalons}
          onUpdateProducts={handleUpdateProducts}
          onUpdateBookings={handleUpdateBookings}
        />
      )}

      {userRole === 'customer' && currentCustomer && (
        <ClientPanel
          customer={currentCustomer}
          onUpdateCustomer={handleUpdateCustomer}
          salons={salons}
          onUpdateSalons={handleUpdateSalons}
          services={SERVICES}
          professionals={PROFESSIONALS}
          products={products}
          onUpdateProducts={handleUpdateProducts}
          feedPosts={feedPosts}
          onUpdateFeed={handleUpdateFeed}
          reviews={reviews}
          onUpdateReviews={handleUpdateReviews}
          coupons={COUPONS}
          bookings={bookings}
          onUpdateBookings={handleUpdateBookings}
          onLogout={handleLogoutAction}
        />
      )}

      {userRole === 'salon' && currentSalon && (
        <SalonPanel
          salon={currentSalon}
          onUpdateSalon={handleUpdateSalon}
          products={products}
          onUpdateProducts={handleUpdateProducts}
          feedPosts={feedPosts}
          onUpdateFeed={handleUpdateFeed}
          bookings={bookings}
          onUpdateBookings={handleUpdateBookings}
          onLogout={handleLogoutAction}
        />
      )}

      {/* Floating Sophia Intelligent GPT Chatbot Concierge on all layouts */}
      <Chatbot />

      {/* Premium PWA Installer Popup Prompt */}
      <PWAInstallPrompt />
    </>
  );
}
