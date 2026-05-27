import { initializeApp, getApp, getApps, FirebaseApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  where,
  getDocFromServer,
  Firestore
} from 'firebase/firestore';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  signInWithPopup, 
  GoogleAuthProvider, 
  sendPasswordResetEmail,
  Auth,
  User as FirebaseUser
} from 'firebase/auth';

import { 
  Customer, 
  Salon, 
  Product, 
  Booking, 
  FeedPost, 
  Review, 
  Coupon, 
  AppNotification, 
  ReportData 
} from '../types';

import { 
  INITIAL_SALONS, 
  SERVICES, 
  INITIAL_PRODUCTS, 
  INITIAL_FEED, 
  INITIAL_REVIEWS, 
  COUPONS 
} from '../data';

// ----------------------------------------------------
// Error handling conformant to custom error schemas
// ----------------------------------------------------
enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
  }
}

function handleFirestoreError(auth: Auth | null, error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth?.currentUser?.uid || null,
      email: auth?.currentUser?.email || null,
      emailVerified: auth?.currentUser?.emailVerified || null,
      isAnonymous: auth?.currentUser?.isAnonymous || null,
    },
    operationType,
    path
  };
  console.error('Firestore Error Raised:', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// ----------------------------------------------------
// Detect & Initialize Firebase (Safe Lazy Initialization)
// ----------------------------------------------------
let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

let isFirebaseSupported = false;

// Attempt to load dynamic or standard credentials
try {
  // Try retrieving credentials from local files or process.env configuration safely
  const metaEnv = (import.meta as any).env || {};
  const config = {
    apiKey: metaEnv.VITE_FIREBASE_API_KEY || "",
    authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN || "",
    projectId: metaEnv.VITE_FIREBASE_PROJECT_ID || "",
    storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: metaEnv.VITE_FIREBASE_APP_ID || ""
  };

  if (config.apiKey && config.projectId) {
    if (!getApps().length) {
      app = initializeApp(config);
    } else {
      app = getApp();
    }
    db = getFirestore(app);
    auth = getAuth(app);
    isFirebaseSupported = true;
    console.log('[Firebase] Successfully initialized real live Firebase services.');
  } else {
    console.log('[Firebase] Missing keys in .env. Falling back gracefully to offline-first reactive localStorage emulator.');
  }
} catch (e) {
  console.warn('[Firebase] Initialization error, falling back to local simulation:', e);
}

// ----------------------------------------------------
// HIGH FIDELITY MEMORY / LOCAL STORAGE EMULATION ENGINE
// ----------------------------------------------------
const getLocalData = <T>(key: string, initial: T[]): T[] => {
  const cached = localStorage.getItem(`nl_db_${key}`);
  if (cached) {
    try { return JSON.parse(cached); } catch { return initial; }
  }
  localStorage.setItem(`nl_db_${key}`, JSON.stringify(initial));
  return initial;
};

const setLocalData = <T>(key: string, data: T[]) => {
  localStorage.setItem(`nl_db_${key}`, JSON.stringify(data));
  // Notify custom subscription listeners
  const customEvent = new CustomEvent(`nl_db_updated_${key}`, { detail: data });
  window.dispatchEvent(customEvent);
};

// ----------------------------------------------------
// REALTIME DATA INTEGRATOR & EXPORTS
// ----------------------------------------------------
export const firebaseAPI = {
  isRealFirebase: () => isFirebaseSupported,

  // 1. GET ALL SALONS (Realtime / Static)
  getSalons: (callback: (data: Salon[]) => void) => {
    if (isFirebaseSupported && db) {
      return onSnapshot(collection(db, 'saloes'), (snap) => {
        const list: Salon[] = [];
        snap.forEach((doc) => list.push({ ...doc.data(), id: doc.id } as Salon));
        callback(list.length ? list : INITIAL_SALONS);
      }, (err) => {
        handleFirestoreError(auth, err, OperationType.LIST, 'saloes');
      });
    } else {
      const initial = getLocalData('saloes', INITIAL_SALONS);
      callback(initial);
      const listener = (e: any) => callback(e.detail);
      window.addEventListener('nl_db_updated_saloes', listener);
      return () => window.removeEventListener('nl_db_updated_saloes', listener);
    }
  },

  updateSalon: async (salon: Salon) => {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'saloes', salon.id), salon);
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.WRITE, `saloes/${salon.id}`);
      }
    } else {
      const list = getLocalData<Salon>('saloes', INITIAL_SALONS);
      const updated = list.map(s => s.id === salon.id ? salon : s);
      setLocalData('saloes', updated);
    }
  },

  // 2. PRODUCTS
  getProducts: (callback: (data: Product[]) => void) => {
    if (isFirebaseSupported && db) {
      return onSnapshot(collection(db, 'produtos'), (snap) => {
        const list: Product[] = [];
        snap.forEach((doc) => list.push({ ...doc.data(), id: doc.id } as Product));
        callback(list.length ? list : INITIAL_PRODUCTS);
      }, (err) => {
        handleFirestoreError(auth, err, OperationType.LIST, 'produtos');
      });
    } else {
      const initial = getLocalData('produtos', INITIAL_PRODUCTS);
      callback(initial);
      const listener = (e: any) => callback(e.detail);
      window.addEventListener('nl_db_updated_produtos', listener);
      return () => window.removeEventListener('nl_db_updated_produtos', listener);
    }
  },

  addProduct: async (prod: Product) => {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'produtos', prod.id), prod);
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.WRITE, `produtos/${prod.id}`);
      }
    } else {
      const list = getLocalData<Product>('produtos', INITIAL_PRODUCTS);
      setLocalData('produtos', [prod, ...list]);
    }
  },

  updateProduct: async (prod: Product) => {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'produtos', prod.id), prod);
      } catch (err) {
         handleFirestoreError(auth, err, OperationType.WRITE, `produtos/${prod.id}`);
      }
    } else {
      const list = getLocalData<Product>('produtos', INITIAL_PRODUCTS);
      const updated = list.map(p => p.id === prod.id ? prod : p);
      setLocalData('produtos', updated);
    }
  },

  deleteProduct: async (id: string) => {
    if (isFirebaseSupported && db) {
      try {
        await deleteDoc(doc(db, 'produtos', id));
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.DELETE, `produtos/${id}`);
      }
    } else {
      const list = getLocalData<Product>('produtos', INITIAL_PRODUCTS);
      setLocalData('produtos', list.filter(p => p.id !== id));
    }
  },

  // 3. BOOKINGS (AGENDAMENTOS)
  getBookings: (customerId: string, callback: (data: Booking[]) => void) => {
    if (isFirebaseSupported && db) {
      const q = query(collection(db, 'agendamentos'), where('customerId', '==', customerId));
      return onSnapshot(q, (snap) => {
        const list: Booking[] = [];
        snap.forEach((doc) => list.push({ ...doc.data(), id: doc.id } as Booking));
        callback(list);
      }, (err) => {
        handleFirestoreError(auth, err, OperationType.LIST, 'agendamentos');
      });
    } else {
      const all = getLocalData<Booking>('agendamentos', []);
      const filtered = customerId ? all.filter(b => b.customerId === customerId) : all;
      callback(filtered);
      
      const listener = () => {
        const currentAll = getLocalData<Booking>('agendamentos', []);
        const currentFiltered = customerId ? currentAll.filter(b => b.customerId === customerId) : currentAll;
        callback(currentFiltered);
      };
      
      window.addEventListener('nl_db_updated_agendamentos', listener);
      return () => window.removeEventListener('nl_db_updated_agendamentos', listener);
    }
  },

  getAllBookings: (callback: (data: Booking[]) => void) => {
    if (isFirebaseSupported && db) {
      return onSnapshot(collection(db, 'agendamentos'), (snap) => {
        const list: Booking[] = [];
        snap.forEach((doc) => list.push({ ...doc.data(), id: doc.id } as Booking));
        callback(list);
      }, (err) => {
        handleFirestoreError(auth, err, OperationType.LIST, 'agendamentos');
      });
    } else {
      callback(getLocalData<Booking>('agendamentos', []));
      const listener = (e: any) => callback(e.detail);
      window.addEventListener('nl_db_updated_agendamentos', listener);
      return () => window.removeEventListener('nl_db_updated_agendamentos', listener);
    }
  },

  addBooking: async (booking: Booking) => {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'agendamentos', booking.id), booking);
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.WRITE, `agendamentos/${booking.id}`);
      }
    } else {
      const list = getLocalData<Booking>('agendamentos', []);
      setLocalData('agendamentos', [booking, ...list]);
    }
  },

  updateBookingStatus: async (bookingId: string, status: 'pending' | 'confirmed' | 'cancelled') => {
    if (isFirebaseSupported && db) {
      try {
        await updateDoc(doc(db, 'agendamentos', bookingId), { status });
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.UPDATE, `agendamentos/${bookingId}`);
      }
    } else {
      const list = getLocalData<Booking>('agendamentos', []);
      const updated = list.map(b => b.id === bookingId ? { ...b, status } : b);
      setLocalData('agendamentos', updated);
    }
  },

  // 4. GALLERY & SOCIAL FEED
  getFeed: (callback: (data: FeedPost[]) => void) => {
    if (isFirebaseSupported && db) {
      return onSnapshot(collection(db, 'galerias'), (snap) => {
        const list: FeedPost[] = [];
        snap.forEach((doc) => list.push({ ...doc.data(), id: doc.id } as FeedPost));
        callback(list.length ? list : INITIAL_FEED);
      }, (err) => {
        handleFirestoreError(auth, err, OperationType.LIST, 'galerias');
      });
    } else {
      const initial = getLocalData('galerias', INITIAL_FEED);
      callback(initial);
      const listener = (e: any) => callback(e.detail);
      window.addEventListener('nl_db_updated_galerias', listener);
      return () => window.removeEventListener('nl_db_updated_galerias', listener);
    }
  },

  addFeedPost: async (post: FeedPost) => {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'galerias', post.id), post);
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.WRITE, `galerias/${post.id}`);
      }
    } else {
      const list = getLocalData<FeedPost>('galerias', INITIAL_FEED);
      setLocalData('galerias', [post, ...list]);
    }
  },

  deleteFeedPost: async (id: string) => {
    if (isFirebaseSupported && db) {
      try {
        await deleteDoc(doc(db, 'galerias', id));
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.DELETE, `galerias/${id}`);
      }
    } else {
      const list = getLocalData<FeedPost>('galerias', INITIAL_FEED);
      setLocalData('galerias', list.filter(p => p.id !== id));
    }
  },

  // 5. REVIEWS
  getReviews: (callback: (data: Review[]) => void) => {
    if (isFirebaseSupported && db) {
      return onSnapshot(collection(db, 'avaliacoes'), (snap) => {
        const list: Review[] = [];
        snap.forEach((doc) => list.push({ ...doc.data(), id: doc.id } as Review));
        callback(list.length ? list : INITIAL_REVIEWS);
      }, (err) => {
        handleFirestoreError(auth, err, OperationType.LIST, 'avaliacoes');
      });
    } else {
      const initial = getLocalData('avaliacoes', INITIAL_REVIEWS);
      callback(initial);
      const listener = (e: any) => callback(e.detail);
      window.addEventListener('nl_db_updated_avaliacoes', listener);
      return () => window.removeEventListener('nl_db_updated_avaliacoes', listener);
    }
  },

  addReview: async (rev: Review) => {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'avaliacoes', rev.id), rev);
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.WRITE, `avaliacoes/${rev.id}`);
      }
    } else {
      const list = getLocalData<Review>('avaliacoes', INITIAL_REVIEWS);
      setLocalData('avaliacoes', [rev, ...list]);
    }
  },

  // 6. FAVORITES OR USER INFO
  saveCustomerProfile: async (customer: Customer) => {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'usuarios', customer.id), customer);
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.WRITE, `usuarios/${customer.id}`);
      }
    } else {
      localStorage.setItem(`nl_profile_${customer.id}`, JSON.stringify(customer));
    }
  },

  getCustomerProfile: async (id: string): Promise<Customer | null> => {
    if (isFirebaseSupported && db) {
      try {
        const snap = await getDoc(doc(db, 'usuarios', id));
        if (snap.exists()) {
          return snap.data() as Customer;
        }
        return null;
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.GET, `usuarios/${id}`);
        return null;
      }
    } else {
      const saved = localStorage.getItem(`nl_profile_${id}`);
      return saved ? JSON.parse(saved) : null;
    }
  },

  getCustomers: (callback: (data: Customer[]) => void) => {
    if (isFirebaseSupported && db) {
      return onSnapshot(collection(db, 'usuarios'), (snap) => {
        const list: Customer[] = [];
        snap.forEach((doc) => list.push({ ...doc.data(), id: doc.id } as Customer));
        callback(list);
      }, (err) => {
        handleFirestoreError(auth, err, OperationType.LIST, 'usuarios');
      });
    } else {
      const items: Customer[] = [
        {
          id: 'cust-demo',
          name: 'Mariana de Albuquerque',
          whatsapp: '5511999999999',
          phone: '(11) 99999-9999',
          email: 'mariana.luxe@nextlady.com.br',
          location: 'Jardins, São Paulo - SP',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
          vipPoints: 450,
          vipTier: 'Gold VIP',
          favorites: ['salon-1']
        },
        {
          id: 'cust-2',
          name: 'Clara Maria Vasconcelos',
          whatsapp: '5511988887777',
          phone: '(11) 98888-7777',
          email: 'clara@nextlady.com.br',
          location: 'Ipanema, Rio de Janeiro',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
          vipPoints: 210,
          vipTier: 'Silver VIP',
          favorites: ['salon-1']
        },
        {
          id: 'cust-3',
          name: 'Isadora Montenegro',
          whatsapp: '5581977776666',
          phone: '(81) 97777-6666',
          email: 'isadora@nextlady.com.br',
          location: 'Polana, Maputo - Moçambique',
          avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
          vipPoints: 850,
          vipTier: 'Platinum Elite',
          favorites: ['salon-1']
        }
      ];
      callback(getLocalData<Customer>('usuarios', items));
      const listener = () => {
        callback(getLocalData<Customer>('usuarios', items));
      };
      window.addEventListener('nl_db_updated_usuarios', listener);
      return () => window.removeEventListener('nl_db_updated_usuarios', listener);
    }
  },

  deleteCustomer: async (id: string) => {
    if (isFirebaseSupported && db) {
      try {
        await deleteDoc(doc(db, 'usuarios', id));
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.DELETE, `usuarios/${id}`);
      }
    } else {
      const items = getLocalData<Customer>('usuarios', []);
      const updated = items.filter(c => c.id !== id);
      setLocalData('usuarios', updated);
    }
  },

  // 7. NOTIFICATIONS
  getNotifications: (callback: (data: AppNotification[]) => void) => {
    if (isFirebaseSupported && db) {
      return onSnapshot(collection(db, 'notificacoes'), (snap) => {
        const list: AppNotification[] = [];
        snap.forEach((doc) => list.push({ ...doc.data(), id: doc.id } as AppNotification));
        callback(list);
      }, (err) => {
        handleFirestoreError(auth, err, OperationType.LIST, 'notificacoes');
      });
    } else {
      const list = getLocalData<AppNotification>('notificacoes', [
        {
          id: 'notif-1',
          title: 'Premium Welcome! ✨',
          message: 'Seja bem-vinda ao aplicativo Next Lady. Acesse o menu IA de Tranças para fazer diagnóstico gratuito.',
          type: 'system',
          createdAt: new Date().toISOString(),
          read: false
        }
      ]);
      callback(list);
      const listener = (e: any) => callback(e.detail);
      window.addEventListener('nl_db_updated_notificacoes', listener);
      return () => window.removeEventListener('nl_db_updated_notificacoes', listener);
    }
  },

  addNotification: async (notif: AppNotification) => {
    if (isFirebaseSupported && db) {
      try {
        await setDoc(doc(db, 'notificacoes', notif.id), notif);
      } catch (err) {
        handleFirestoreError(auth, err, OperationType.WRITE, `notificacoes/${notif.id}`);
      }
    } else {
      const list = getLocalData<AppNotification>('notificacoes', []);
      setLocalData('notificacoes', [notif, ...list]);
    }
  },

  markNotificationsAsRead: async () => {
    if (isFirebaseSupported && db) {
      // In Real Firebase we would scan and update; we will simulate or batch
    } else {
      const list = getLocalData<AppNotification>('notificacoes', []);
      const updated = list.map(n => ({ ...n, read: true }));
      setLocalData('notificacoes', updated);
    }
  }
};
