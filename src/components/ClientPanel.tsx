/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Customer, Salon, Service, Professional, Product, FeedPost, Review, Booking, Coupon, AppNotification } from '../types';
import { 
  Compass, ShoppingBag, Radio, Calendar, Crown, User, Bell, Heart,
  Star, MessageCircle, Share2, Filter, Scissors, Clock, MapPin, 
  ChevronRight, Check, Send, Award, Phone, Shield, Power, Trash2, Tag, Edit, AlertCircle, X
} from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';

interface ClientPanelProps {
  customer: Customer;
  onUpdateCustomer: (updated: Customer) => void;
  salons: Salon[];
  onUpdateSalons: (updated: Salon[]) => void;
  services: Service[];
  professionals: Professional[];
  products: Product[];
  onUpdateProducts: (updated: Product[]) => void;
  feedPosts: FeedPost[];
  onUpdateFeed: (updated: FeedPost[]) => void;
  reviews: Review[];
  onUpdateReviews: (updated: Review[]) => void;
  coupons: Coupon[];
  bookings: Booking[];
  onUpdateBookings: (updated: Booking[]) => void;
  onLogout: () => void;
}

export default function ClientPanel({
  customer,
  onUpdateCustomer,
  salons,
  onUpdateSalons,
  services,
  professionals,
  products,
  onUpdateProducts,
  feedPosts,
  onUpdateFeed,
  reviews,
  onUpdateReviews,
  coupons,
  bookings,
  onUpdateBookings,
  onLogout
}: ClientPanelProps) {
  
  const [activeTab, setActiveTab] = useState<'explore' | 'shop' | 'feed' | 'appointments' | 'vip' | 'profile'>('explore');
  const [selectedSalon, setSelectedSalon] = useState<Salon | null>(salons[0] || null);
  
  // Appointment scheduling wizard state
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedProf, setSelectedProf] = useState<Professional | null>(null);
  const [scheduledDate, setScheduledDate] = useState('2026-05-28');
  const [scheduledTime, setScheduledTime] = useState('14:00');
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState('');

  // Feed comment state
  const [newCommentInputs, setNewCommentInputs] = useState<{ [postId: string]: string }>({});

  // New review form
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [reviewSalonId, setReviewSalonId] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // Profiles inputs state
  const [profName, setProfName] = useState(customer.name);
  const [profWhatsapp, setProfWhatsapp] = useState(customer.whatsapp);
  const [profPhone, setProfPhone] = useState(customer.phone);
  const [profEmail, setProfEmail] = useState(customer.email);
  const [profLocation, setProfLocation] = useState(customer.location);
  const [profPassword, setProfPassword] = useState('');
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  // Shop category filtering
  const [productCategory, setProductCategory] = useState('Todos');

  // Customer Notifications (simulated live array)
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'notif-1',
      title: 'Bem-vinda ao Next Lady VIP',
      message: 'Você acaba de ganhar 100 pontos de boas-vindas no nosso clube de luxo!',
      type: 'system',
      createdAt: '2026-05-27T12:00:00Z',
      read: false
    }
  ]);

  const [showNotifications, setShowNotifications] = useState(false);

  // Toggle Salons as favorites
  const handleToggleFavorite = (salonId: string) => {
    const isFav = customer.favorites.includes(salonId);
    const newFavs = isFav 
      ? customer.favorites.filter(id => id !== salonId)
      : [...customer.favorites, salonId];
    
    onUpdateCustomer({
      ...customer,
      favorites: newFavs
    });
  };

  // Trigger Custom WhatsApp Redirect
  const triggerWhatsAppChat = (number: string, message: string) => {
    const cleanNumber = number.replace(/[^\d]/g, '');
    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noreferrer');
  };

  // Promo coupon calculator
  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const found = coupons.find(c => c.code.toUpperCase() === promoCodeInput.trim().toUpperCase());
    if (found) {
      setAppliedCoupon(found);
      
      // Send alert notification
      const newNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        title: 'Cupom Aplicado com Sucesso',
        message: `O cupom ${found.code} reduziu ${found.discountPercentage}% do valor da transição!`,
        type: 'promo',
        createdAt: new Date().toISOString(),
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
    } else {
      alert('Cupom inválido ou expirado da rede!');
    }
  };

  // Submit Booking Flow
  const handleConfirmSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedProf || !selectedSalon) {
      alert('Por favor, selecione serviço e profissional!');
      return;
    }

    let finalPrice = selectedService.price;
    if (appliedCoupon) {
      finalPrice = finalPrice - (finalPrice * (appliedCoupon.discountPercentage / 100));
    }

    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      salonId: selectedSalon.id,
      salonName: selectedSalon.name,
      service: selectedService,
      professional: selectedProf,
      date: scheduledDate,
      time: scheduledTime,
      status: 'confirmed',
      price: finalPrice,
      couponUsed: appliedCoupon?.code
    };

    onUpdateBookings([...bookings, newBooking]);
    
    // Add VIP points (10% of booking price as points)
    const pointsEarned = Math.round(selectedService.price * 0.1);
    const newPointsTotal = customer.vipPoints + pointsEarned;
    
    // Auto-upgrade VIP levels
    let newTier = customer.vipTier;
    if (newPointsTotal > 500) newTier = 'Platinum Elite';
    else if (newPointsTotal > 300) newTier = 'Gold VIP';
    else if (newPointsTotal > 150) newTier = 'Silver VIP';

    onUpdateCustomer({
      ...customer,
      vipPoints: newPointsTotal,
      vipTier: newTier
    });

    const successNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: 'Agendamento Confirmado! ✨',
      message: `Seu horário para ${selectedService.name} em ${scheduledDate} às ${scheduledTime} está confirmado.`,
      type: 'booking',
      createdAt: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [successNotif, ...prev]);

    setBookingSuccessMsg(`Seu atendimento para ${selectedService.name} foi agendado com sucesso!`);
    
    // Auto-trigger Whatsapp notification text to send
    const whatsappMsg = `Olá Next Lady! Gostaria de confirmar meu agendamento de ${selectedService.name} no dia ${scheduledDate} às ${scheduledTime} com ${selectedProf.name}. Obrigado!`;
    setTimeout(() => {
      triggerWhatsAppChat(selectedSalon.whatsapp, whatsappMsg);
      setIsBookingOpen(false);
      setSelectedService(null);
      setAppliedCoupon(null);
      setBookingSuccessMsg('');
    }, 1500);
  };

  // Cancel Booking
  const handleCancelBooking = (bookingId: string) => {
    const confirmation = window.confirm('Deseja realmente cancelar este atendimento de luxo?');
    if (!confirmation) return;

    const updated = bookings.map(b => 
      b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
    );
    onUpdateBookings(updated);

    const cancelNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: 'Agendamento Cancelado',
      message: 'Uma de suas reservas capilares foi devidamente cancelada no sistema.',
      type: 'system',
      createdAt: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [cancelNotif, ...prev]);
  };

  // Submit Comments on Post
  const handleAddComment = (postId: string) => {
    const text = newCommentInputs[postId];
    if (!text?.trim()) return;

    const updatedFeed = feedPosts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: `fc-${Date.now()}`,
              userName: customer.name,
              text: text.trim(),
              createdAt: new Date().toISOString()
            }
          ]
        };
      }
      return post;
    });

    onUpdateFeed(updatedFeed);
    setNewCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  // Toggle Likes inside feed
  const handleToggleLike = (postId: string) => {
    const updated = feedPosts.map(post => {
      if (post.id === postId) {
        const liked = !post.isLikedByMe;
        return {
          ...post,
          likes: liked ? post.likes + 1 : post.likes - 1,
          isLikedByMe: liked
        };
      }
      return post;
    });
    onUpdateFeed(updated);
  };

  // Submit Review / Rating Stars
  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      salonId: reviewSalonId,
      customerId: customer.id,
      customerName: customer.name,
      customerAvatar: customer.avatar,
      rating: reviewRating,
      comment: reviewComment,
      createdAt: new Date().toISOString()
    };

    onUpdateReviews([newRev, ...reviews]);
    
    // Recalculate average rating of salon
    const salonReviews = [newRev, ...reviews].filter(r => r.salonId === reviewSalonId);
    const avgRating = salonReviews.reduce((acc, r) => acc + r.rating, 0) / salonReviews.length;

    const updatedSalons = salons.map(s => {
      if (s.id === reviewSalonId) {
        return {
          ...s,
          rating: parseFloat(avgRating.toFixed(1)),
          reviewsCount: salonReviews.length
        };
      }
      return s;
    });
    onUpdateSalons(updatedSalons);

    setIsReviewOpen(false);
    setReviewComment('');
    alert('Agradecemos imensamente seu feedback estético precioso!');
  };

  // Update Profile
  const handleUpdateProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCustomer({
      ...customer,
      name: profName,
      whatsapp: profWhatsapp,
      phone: profPhone,
      email: profEmail,
      location: profLocation
    });

    setProfileSuccessMsg('Seu perfil exclusivo de luxo foi atualizado com sucesso!');
    setTimeout(() => {
      setProfileSuccessMsg('');
    }, 2500);
  };

  // Products filtering categories
  const filteredProducts = productCategory === 'Todos' 
    ? products 
    : products.filter(p => p.category === productCategory);

  const categories = ['Todos', 'Finalizadores', 'Shampoos', 'Máscaras', 'Manicure'];

  return (
    <div id="client-panel-layout" className="min-h-screen bg-obsidian text-zinc-100 flex flex-col lg:flex-row relative">
      
      {/* Sidebar Navigation */}
      <aside className="hidden lg:flex w-80 bg-zinc-950 border-r border-zinc-900 flex-col justify-between shrink-0 relative z-20">
        <div className="p-6 space-y-8">
          
          {/* Logo brand */}
          <div className="flex flex-col select-none">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-luxury-gold animate-pulse" />
              <h1 className="text-xl font-serif font-bold tracking-tight vip-gradient-text uppercase">
                NEXT LADY
              </h1>
            </div>
            <p className="text-[9px] uppercase tracking-[0.25em] text-luxury-gold/80 font-sans mt-0.5 font-semibold">
              Premium Beauty Ateliê
            </p>
          </div>

          {/* User profile brief card */}
          <div className="bg-zinc-900/40 p-4 rounded-2xl border border-zinc-800/60 flex items-center gap-3 relative overflow-hidden">
            <div className="relative">
              <img 
                src={customer.avatar} 
                alt={customer.name} 
                className="w-12 h-12 rounded-full object-cover border border-neon-pink/30"
              />
              <span className="absolute bottom-0 right-0 p-0.5 rounded-full bg-luxury-gold border border-zinc-950 shadow-[0_0_8px_rgba(212,175,55,0.4)]">
                <Crown className="w-2.5 h-2.5 text-zinc-900" />
              </span>
            </div>
            <div>
              <p className="text-[8px] text-luxury-gold uppercase tracking-wider font-semibold">Cliente VIP</p>
              <h4 className="text-sm font-semibold text-white truncate max-w-[130px]">{customer.name}</h4>
              <span className="text-[8px] text-amber-200 bg-amber-400/5 px-2 py-0.5 rounded-full font-bold border border-amber-500/10 mt-1 block w-fit">
                {customer.vipTier}
              </span>
            </div>
          </div>

          {/* Navigation Items (6 Options) */}
          <nav className="space-y-1.5 pt-4">
            <button
              id="nav-btn-explore"
              onClick={() => { setActiveTab('explore'); setSelectedSalon(salons[0]); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'explore' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <Compass className="w-4.5 h-4.5" />
              Explorar Salões
            </button>

            <button
              id="nav-btn-shop"
              onClick={() => setActiveTab('shop')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'shop' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              Boutique Cosméticos
            </button>

            <button
              id="nav-btn-feed"
              onClick={() => setActiveTab('feed')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'feed' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <Radio className="w-4.5 h-4.5" />
              Feed Social
            </button>

            <button
              id="nav-btn-appointments"
              onClick={() => setActiveTab('appointments')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'appointments' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <Calendar className="w-4.5 h-4.5" />
              Minha Agenda
            </button>

            <button
              id="nav-btn-vip"
              onClick={() => setActiveTab('vip')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'vip' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <Crown className="w-4.5 h-4.5" />
              Fidelidade VIP
            </button>

            <button
              id="nav-btn-profile"
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'profile' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <User className="w-4.5 h-4.5" />
              Editar Perfil
            </button>
          </nav>
        </div>

        {/* Bottom Actions of Sidebar */}
        <div className="p-6 border-t border-zinc-900 space-y-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              className="relative p-2 rounded-xl bg-zinc-900 hover:bg-zinc-805 text-zinc-400 hover:text-white transition-all"
              onClick={() => setShowNotifications(prev => !prev)}
            >
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-neon-pink rounded-full"></span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-red-400 transition-colors cursor-pointer select-none"
            >
              <Power className="w-4 h-4" />
              Encerrar Sessão
            </button>
          </div>

          {/* Quick Notification Box overlay inside sidebar */}
          {showNotifications && (
            <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl space-y-3 shadow-2xl relative">
              <div className="flex justify-between items-center border-b border-zinc-800 pb-2">
                <span className="text-xs text-white font-bold tracking-wider uppercase flex items-center gap-1">
                  <Bell className="w-3 h-3 text-neon-pink" /> Notificações
                </span>
                <button onClick={() => setShowNotifications(false)} className="text-[9pt] text-zinc-500 hover:text-white">
                  Fechar
                </button>
              </div>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {notifications.map((msg) => (
                  <div key={msg.id} className="p-2 bg-black/40 border border-zinc-800/80 rounded-xl space-y-1">
                    <p className="text-xs font-bold text-neon-pink">{msg.title}</p>
                    <p className="text-[9pt] text-zinc-400 leading-tight">{msg.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="px-6 py-4 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur-md flex items-center justify-between lg:hidden relative z-25 w-full shrink-0">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-luxury-gold animate-pulse" />
          <span className="text-xs font-serif font-bold tracking-tight vip-gradient-text uppercase">
            NEXT LADY
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="relative p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-all"
            onClick={() => setShowNotifications(prev => !prev)}
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-neon-pink rounded-full"></span>
          </button>
          
          <img 
            src={customer.avatar} 
            alt={customer.name} 
            className="w-7 h-7 rounded-full object-cover border border-neon-pink/40"
            onClick={() => setActiveTab('profile')}
          />
          
          <button onClick={onLogout} className="text-zinc-500 hover:text-red-400 p-1">
            <Power className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Quick Notification Toast overlay under Header */}
      {showNotifications && (
        <div className="fixed top-16 right-4 left-4 lg:hidden z-30 bg-zinc-950/95 border border-zinc-800 p-4 rounded-2xl max-w-md shadow-2xl space-y-3">
          <div className="flex justify-between items-center border-b border-[#222] pb-2">
            <span className="text-xs text-white font-bold tracking-wider uppercase flex items-center gap-1">
              <Bell className="w-3 h-3 text-neon-pink" /> Notificações
            </span>
            <button onClick={() => setShowNotifications(false)} className="text-[9pt] text-zinc-500 hover:text-white">
              Fechar
            </button>
          </div>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {notifications.map((msg) => (
              <div key={msg.id} className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl space-y-1">
                <p className="text-xs font-bold text-neon-pink">{msg.title}</p>
                <p className="text-[9pt] text-zinc-400 leading-tight">{msg.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Container Viewport */}
      <main className="flex-1 p-4 sm:p-10 pb-24 lg:pb-10 overflow-y-auto relative z-10 space-y-8">
        
        {/* TAB 1: Explore and Salons Grid */}
        {activeTab === 'explore' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif text-white tracking-wide">
                Estilo de Vida <span className="text-neon-pink">e Alta Estética</span>
              </h2>
              <p className="text-sm text-zinc-400">Escolha o salão perfeito e agende seu atendimento em instantes.</p>
            </div>

            {/* Salons list cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {salons.map((salon) => (
                <div 
                  key={salon.id}
                  className={`bg-zinc-900/40 backdrop-blur-md rounded-3xl border transition-all overflow-hidden cursor-pointer ${
                    selectedSalon?.id === salon.id 
                      ? 'border-neon-pink shadow-md shadow-pink-500/5' 
                      : 'border-zinc-800 hover:border-zinc-700/60'
                  }`}
                  onClick={() => setSelectedSalon(salon)}
                >
                  <div className="h-44 relative overflow-hidden">
                    <img 
                      src={salon.coverBanner} 
                      alt={salon.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); handleToggleFavorite(salon.id); }}
                      className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white transition-all"
                    >
                      <Heart 
                        className={`w-4 h-4 transition-transform active:scale-125 ${
                          customer.favorites.includes(salon.id) ? 'fill-neon-pink text-neon-pink' : 'text-zinc-300'
                        }`} 
                      />
                    </button>
                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                      <img 
                        src={salon.logo} 
                        alt="Logo" 
                        className="w-12 h-12 rounded-2xl object-cover border-2 border-neon-pink shadow-lg"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-white font-serif font-bold text-sm tracking-wide">{salon.name}</h4>
                        <p className="text-xs text-zinc-300 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-neon-pink" /> 
                          {salon.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{salon.description}</p>
                    
                    <div className="flex items-center justify-between text-xs pt-2 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="text-white font-bold">{salon.rating}</span>
                        <span className="text-zinc-500">({salon.reviewsCount} avaliações)</span>
                      </div>
                      <span className="text-amber-200 uppercase tracking-widest text-[8pt] border border-amber-500/20 px-2 py-0.5 rounded-full bg-amber-500/5">
                        Premium Concept
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Salon detail and scheduling services section */}
            {selectedSalon && (
              <div className="bg-zinc-900/20 border border-zinc-800/80 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="text-xs text-neon-pink uppercase tracking-widest font-semibold flex items-center gap-1">
                      <Scissors className="w-3.5 h-3.5" /> Menu de Atendimentos
                    </span>
                    <h3 className="text-xl font-serif text-white mt-1">Tratamentos de {selectedSalon.name}</h3>
                  </div>
                  <button
                    onClick={() => triggerWhatsAppChat(selectedSalon.whatsapp, 'Olá! Gostaria de tirar uma dúvida sobre seus serviços de luxo por favor.')}
                    className="flex items-center gap-1.5 text-xs font-semibold text-green-400 hover:text-green-300 bg-green-500/10 hover:bg-green-500/15 border border-green-500/20 py-2 px-4 rounded-xl transition-all"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Chamar no WhatsApp
                  </button>
                </div>

                {/* Grid of services */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {services.map((svc) => (
                    <div 
                      key={svc.id}
                      className="bg-zinc-900/60 p-5 rounded-2xl border border-zinc-800/80 hover:border-zinc-700/60 flex justify-between items-start gap-4 transition-all hover:translate-y-[-1px]"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[9pt] font-sans font-bold text-neon-pink bg-pink-500/10 border border-pink-500/20 px-2.5 py-0.5 rounded-full uppercase">
                            {svc.category}
                          </span>
                          <span className="text-xs text-zinc-500 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {svc.duration}
                          </span>
                        </div>
                        <h4 className="text-white font-bold text-sm tracking-wide">{svc.name}</h4>
                        <p className="text-[10pt] text-zinc-400 leading-normal font-light">{svc.description}</p>
                      </div>

                      <div className="text-right space-y-3 shrink-0">
                        <span className="text-base font-bold text-white block">MT {svc.price.toLocaleString('pt-MZ')} / R {Math.round(svc.price / 3.5).toLocaleString('en-ZA')}</span>
                        <button
                          id={`btn-schedule-${svc.id}`}
                          onClick={() => {
                            setSelectedService(svc);
                            setIsBookingOpen(true);
                          }}
                          className="text-xs font-semibold bg-gradient-to-r from-pink-500 to-rose-600 text-white hover:opacity-95 transition-all py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer select-none"
                        >
                          Agendar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Sub-section: Reviews list of Salon */}
                <div className="space-y-4 pt-6 border-t border-zinc-900/60">
                  <div className="flex justify-between items-center">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">Últimas Opiniões das Rainhas</h4>
                    <button
                      id="btn-open-review-form"
                      onClick={() => {
                        setReviewSalonId(selectedSalon.id);
                        setIsReviewOpen(true);
                      }}
                      className="text-xs text-amber-200 hover:text-white underline font-semibold cursor-pointer"
                    >
                      Avaliar Experiência
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {reviews.filter(r => r.salonId === selectedSalon.id).map((rev) => (
                      <div key={rev.id} className="bg-zinc-950 p-4.5 rounded-2xl border border-zinc-900 space-y-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <img src={rev.customerAvatar} alt={rev.customerName} className="w-8 h-8 rounded-full object-cover" />
                            <div>
                              <p className="text-xs font-bold text-zinc-200 leading-none">{rev.customerName}</p>
                              <p className="text-[8pt] text-zinc-500 mt-1">{new Date(rev.createdAt).toLocaleDateString('pt-BR')}</p>
                            </div>
                          </div>
                          <div className="flex items-center text-amber-400 gap-0.5">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-zinc-400 font-light leading-relaxed">“{rev.comment}”</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Cosmetic products catalog */}
        {activeTab === 'shop' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-3xl font-serif text-white tracking-wide">
                  Boutique <span className="text-neon-pink">de Alta Performance</span>
                </h2>
                <p className="text-sm text-zinc-400">Cosméticos preciosos formulados para rituais inteligentes de beleza.</p>
              </div>

              {/* Promo validation banner block */}
              <div className="bg-zinc-900 border border-zinc-800 p-3 rounded-2xl flex items-center gap-3">
                <Tag className="w-4 h-4 text-neon-pink animate-bounce" />
                <div className="text-xs">
                  <p className="text-white font-bold">Ganhe 20% OFF no Elixir!</p>
                  <p className="text-zinc-400">Aplique o cupom <span className="text-amber-200 font-mono">LUXURY20</span></p>
                </div>
              </div>
            </div>

            {/* Category filter pills */}
            <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProductCategory(cat)}
                  className={`text-xs font-bold py-2 px-4 rounded-full border transition-all ${
                    productCategory === cat 
                      ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white border-pink-500' 
                      : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Products grid */}
            <div id="products-catalog-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((p) => (
                <div key={p.id} className="bg-zinc-90 w-full rounded-2xl border border-zinc-850 overflow-hidden relative group hover:border-zinc-700/60 transition-all flex flex-col justify-between">
                  <div className="h-56 relative overflow-hidden bg-black/40">
                    <img 
                      src={p.image} 
                      alt={p.name} 
                      className="w-full h-full object-cover group-hover:scale-105 duration-300 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    {p.isPromoted && (
                      <span className="absolute top-3 left-3 bg-gradient-to-r from-amber-400 to-yellow-600 text-[8pt] text-zinc-950 font-bold tracking-widest px-2.5 py-0.5 uppercase font-sans shadow-md rounded-full">
                        PROMOÇÃO
                      </span>
                    )}
                  </div>

                  <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <span className="text-[8pt] text-zinc-500 uppercase tracking-widest font-semibold">{p.category}</span>
                      <h4 className="text-sm font-bold text-white line-clamp-1">{p.name}</h4>
                      <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{p.description}</p>
                    </div>

                    <div className="space-y-4 pt-2">
                      <div className="flex items-center justify-between">
                        <div>
                          {p.promoPrice ? (
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs text-zinc-500 line-through">MT {p.price} / R {Math.round(p.price / 3.5)}</span>
                              <span className="text-sm font-bold text-neon-pink">MT {p.promoPrice} / R {Math.round(p.promoPrice / 3.5)}</span>
                            </div>
                          ) : (
                            <span className="text-sm font-bold text-white">MT {p.price} / R {Math.round(p.price / 3.5)}</span>
                          )}
                          <span className="text-[8pt] text-zinc-500 block mt-0.5">{p.stock} unidades em estoque</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            const finalPrice = p.promoPrice || p.price;
                            alert(`Adicionado com Sucesso! Resumo: ${p.name} por MT ${finalPrice} (R ${Math.round(finalPrice / 3.5)}). Pague na entrega do salão.`);
                          }}
                          className="text-xs font-semibold bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white py-2 rounded-xl transition-all select-none cursor-pointer"
                        >
                          Comprar
                        </button>
                        <button
                          onClick={() => triggerWhatsAppChat('5511999999999', `Olá Next Lady! Tenho interesse em adquirir o produto Boutique: ${p.name}. Poderiam reservar uma unidade?`)}
                          className="text-xs font-bold bg-green-500/10 hover:bg-green-500/15 text-green-400 border border-green-500/20 py-2 rounded-xl text-center transition-all flex items-center justify-center gap-1 select-none"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          WhatsApp
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Social Feed Feed */}
        {activeTab === 'feed' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif text-white tracking-wide">
                Estilo <span className="text-neon-pink">Rede Social</span>
              </h2>
              <p className="text-sm text-zinc-400">Transformações estelares antes/depois, novidades do salão de elite.</p>
            </div>

            {/* Social Post Content Blocks */}
            <div className="max-w-xl mx-auto space-y-8">
              {feedPosts.map((post) => (
                <div key={post.id} className="bg-zinc-900/40 backdrop-blur-md rounded-3xl border border-zinc-850 overflow-hidden space-y-4">
                  {/* Header */}
                  <div className="p-4 flex items-center justify-between border-b border-zinc-900/60">
                    <div className="flex items-center gap-3">
                      <img src={post.salonLogo} alt="Salon Logo" className="w-10 h-10 rounded-full object-cover border border-neon-pink/30" />
                      <div>
                        <h4 className="text-xs font-bold text-white tracking-wide uppercase">{post.salonName}</h4>
                        <p className="text-[8pt] text-zinc-500">{new Date(post.createdAt).toLocaleDateString('pt-BR')}</p>
                      </div>
                    </div>
                    <span className="text-[8pt] bg-zinc-950 font-bold tracking-widest text-[#d4af37] border border-amber-500/15 py-1 px-3 rounded-full uppercase">
                      {post.type === 'before_after' ? 'Antes & Depois' : post.type === 'offer' ? 'Promoção' : 'Novidade'}
                    </span>
                  </div>

                  {/* Body Content Description */}
                  <div className="px-4 text-xs tracking-wide">
                    <h3 className="text-sm font-bold text-white mb-1.5">{post.title}</h3>
                    <p className="text-zinc-300 leading-relaxed font-light">{post.content}</p>
                  </div>

                  {/* Media Content (Check if before_after compared) */}
                  {post.type === 'before_after' && post.beforeUrl && post.afterUrl ? (
                    <div className="p-1">
                      <BeforeAfterSlider beforeUrl={post.beforeUrl} afterUrl={post.afterUrl} />
                    </div>
                  ) : (
                    <div className="h-80 overflow-hidden w-full bg-black">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  {/* Actions buttons like, comment */}
                  <div className="px-4 py-2 flex items-center gap-6 text-xs font-semibold text-zinc-400 border-t border-zinc-900/60 select-none">
                    <button
                      onClick={() => handleToggleLike(post.id)}
                      className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors ${
                        post.isLikedByMe ? 'text-neon-pink bg-pink-500/10' : 'hover:text-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${post.isLikedByMe ? 'fill-neon-pink' : ''}`} />
                      {post.likes} Curtidas
                    </button>
                    <span className="flex items-center gap-1 px-2 py-1">
                      <MessageCircle className="w-4 h-4" />
                      {post.comments.length} Comentários
                    </span>
                  </div>

                  {/* Comments thread block */}
                  <div className="px-4 pb-4 space-y-3 bg-black/10 border-t border-zinc-900/40 pt-4">
                    <div className="space-y-2.5 max-h-40 overflow-y-auto">
                      {post.comments.map((comment) => (
                        <div key={comment.id} className="text-xs bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-850/60">
                          <p className="font-bold text-zinc-200 capitalize tracking-wide">{comment.userName}</p>
                          <p className="text-zinc-400 mt-0.5 tracking-normal leading-relaxed">{comment.text}</p>
                        </div>
                      ))}
                    </div>

                    {/* Add comment form input */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Escreva um comentário de elogio..."
                        value={newCommentInputs[post.id] || ''}
                        onChange={(e) => setNewCommentInputs({ ...newCommentInputs, [post.id]: e.target.value })}
                        className="flex-1 bg-zinc-95 py-2 px-3 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="bg-zinc-800 hover:bg-neon-pink hover:text-white text-zinc-300 p-2 rounded-xl transition-all cursor-pointer shrink-0"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Appointments List summary */}
        {activeTab === 'appointments' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif text-white tracking-wide">
                Minha <span className="text-neon-pink">Agenda de Beleza</span>
              </h2>
              <p className="text-sm text-zinc-400">Controle seus atendimentos marcados e veja seu histórico estético.</p>
            </div>

            {/* List active/confirmed appointments */}
            <div className="space-y-4">
              <h3 className="text-xs text-zinc-500 uppercase font-semibold tracking-wider">Tratamentos Agendados</h3>
              {bookings.filter(b => b.customerId === customer.id).length === 0 ? (
                <div className="bg-zinc-900/20 border border-zinc-800 p-8 rounded-2xl text-center">
                  <p className="text-sm text-zinc-400">Nenhum agendamento realizado. Agende um serviço na aba "Explorar Salões"!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bookings.filter(b => b.customerId === customer.id).map((b) => (
                    <div key={b.id} className="bg-zinc-900/40 backdrop-blur-md p-5 rounded-2xl border border-zinc-800 flex justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className={`text-[8pt] font-semibold px-2 py-0.5 rounded-full capitalize ${
                            b.status === 'confirmed' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                          }`}>
                            {b.status === 'confirmed' ? 'Confirmado' : 'Cancelado'}
                          </span>
                          <span className="text-[8pt] text-[#d4af37] bg-amber-400/10 border border-amber-500/20 px-2 rounded-full font-mono font-medium">
                            {b.couponUsed ? `Cupom: ${b.couponUsed}` : 'Preço Padrão'}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-white">{b.service.name}</h4>
                        <p className="text-xs text-zinc-400">Profissional selecionado: <span className="text-white font-medium">{b.professional.name}</span></p>
                        <p className="text-xs text-zinc-400">Local: <span className="text-[#ff2e93] font-medium">{b.salonName}</span></p>
                        
                        <div className="flex items-center gap-3 text-xs pt-1">
                          <span className="text-white font-bold flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-neon-pink" /> 
                            {new Date(b.date).toLocaleDateString('pt-BR')}
                          </span>
                          <span className="text-white font-bold flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-neon-pink" /> 
                            {b.time}
                          </span>
                        </div>
                      </div>

                      <div className="text-right flex flex-col justify-between items-end">
                        <span className="text-base font-bold text-white">MT {b.price.toLocaleString('pt-MZ')} / R {Math.round(b.price / 3.5).toLocaleString('en-ZA')}</span>
                        {b.status === 'confirmed' && (
                          <button
                            onClick={() => handleCancelBooking(b.id)}
                            className="bg-red-500/10 text-red-400 hover:bg-red-500/25 text-xs py-1.5 px-3 rounded-lg flex items-center gap-1 font-semibold transition-all select-none cursor-pointer border border-red-500/20"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Cancelar
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: VIP Status center */}
        {activeTab === 'vip' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif text-white tracking-wide">
                Clube <span className="text-neon-pink">Fidelidade VIP</span>
              </h2>
              <p className="text-sm text-zinc-400">Ganhe pontos transformando sua beleza e resgate recompensas de alta costura.</p>
            </div>

            {/* VIP Card Status display */}
            <div className="bg-gradient-to-tr from-zinc-900 to-black border-2 border-amber-400/30 p-6 sm:p-8 rounded-3xl relative overflow-hidden box-glow-gold">
              <div className="absolute top-[-20%] right-[-10%] w-60 h-60 bg-amber-400/5 rounded-full blur-[70px] pointer-events-none" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="space-y-4">
                  <div className="inline-flex py-1.5 px-3 rounded-full bg-amber-400/10 border border-amber-500/30 text-amber-200 text-xs font-bold uppercase tracking-wider gap-1.5 items-center">
                    <Award className="w-4 h-4 text-amber-400" />
                    STATUS: {customer.vipTier.toUpperCase()}
                  </div>
                  <h3 className="text-3xl font-serif text-white font-bold leading-tight">Membro Premium Next Lady</h3>
                  <p className="text-xs text-zinc-400 leading-normal font-light max-w-sm">Você acumula 10% do valor gasto em qualquer serviço de luxo como pontuação em sua conta. Continue agendando para atingir o nível Platinum Elite!</p>
                  
                  {/* Progress bar to Platinum Elite */}
                  <div className="space-y-1 pt-1">
                    <div className="flex justify-between text-xs text-zinc-400 font-semibold">
                      <span>Pontuação Acumulada</span>
                      <span className="text-white font-bold">{customer.vipPoints} pts / 500 pts</span>
                    </div>
                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-amber-400 to-yellow-600 shadow-glow-gold" style={{ width: `${Math.min(100, (customer.vipPoints / 500) * 100)}%` }} />
                    </div>
                  </div>
                </div>

                <div className="bg-zinc-900/60 border border-zinc-800/80 p-5 rounded-2xl space-y-4">
                  <h4 className="text-xs font-bold text-white tracking-widest uppercase">Mimos & Benefícios Desbloqueados</h4>
                  <ul className="space-y-2.5 text-xs text-zinc-300">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-amber-400" /> Taça de Espumante cortesia na chegada</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-amber-400" /> Prioridade na lista de espera</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-amber-400" /> Brinde de cosmético miniatura no mês de aniversário</li>
                    <li className="flex items-center gap-1.5 text-zinc-500"><X className="w-3.5 h-3.5" /> Lavagem molecular grátis (Platinum Elite somente)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: Edit Profile Form */}
        {activeTab === 'profile' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-3xl font-serif text-white tracking-wide">
                Configurações <span className="text-neon-pink">de Perfil VIP</span>
              </h2>
              <p className="text-sm text-zinc-400">Edite suas informações cadastrais e atualize sua senha.</p>
            </div>

            <div className="max-w-2xl bg-zinc-90 w-full rounded-3xl border border-zinc-850 p-6 sm:p-8 space-y-6">
              
              {profileSuccessMsg && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 text-green-400 text-xs rounded-2xl flex items-center gap-2.5 font-bold">
                  <Check className="w-4 h-4 text-green-400" />
                  {profileSuccessMsg}
                </div>
              )}

              <form onSubmit={handleUpdateProfileSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Nome Completo</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-sans"
                      value={profName}
                      onChange={(e) => setProfName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold font-sans">E-mail Cadastrado</label>
                    <input
                      type="email"
                      readOnly
                      disabled
                      className="w-full bg-zinc-95 p-2.5 text-xs text-zinc-500 rounded-xl border border-zinc-800 focus:outline-none"
                      value={profEmail}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">WhatsApp de Contato</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      value={profWhatsapp}
                      onChange={(e) => setProfWhatsapp(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Telefone Auxiliar</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      value={profPhone}
                      onChange={(e) => setProfPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Moradia / Localização Completa</label>
                  <input
                    type="text"
                    className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                    value={profLocation}
                    onChange={(e) => setProfLocation(e.target.value)}
                  />
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-semibold text-xs py-2.5 px-6 rounded-xl transition-all select-none cursor-pointer"
                  >
                    Salvar Alterações
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>

      {/* Modal: Appointment booking wizard */}
      {isBookingOpen && selectedService && selectedSalon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-zinc-95 w-full max-w-lg border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
            <div className="p-6 bg-gradient-to-r from-pink-500/10 to-transparent border-b border-zinc-900 flex justify-between items-center">
              <div>
                <span className="text-[8pt] text-neon-pink uppercase tracking-widest font-semibold flex items-center gap-1">
                  <Scissors className="w-3 h-3" /> Agenda Exclusiva de Luxo
                </span>
                <h4 className="text-base font-serif text-white font-bold">Solicitar Atendimento</h4>
              </div>
              <button 
                onClick={() => {
                  setIsBookingOpen(false);
                  setSelectedService(null);
                  setAppliedCoupon(null);
                }} 
                className="text-zinc-500 hover:text-white font-semibold text-sm"
              >
                Voltar
              </button>
            </div>

            <form onSubmit={handleConfirmSchedule} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {bookingSuccessMsg && (
                <p className="text-xs text-green-400 bg-green-500/10 py-2.5 px-4 rounded-xl border border-green-500/20 text-center font-bold">
                  {bookingSuccessMsg}
                </p>
              )}

              {/* Step 1: Summary Chosen Service */}
              <div className="bg-zinc-900/60 p-4 rounded-2xl border border-zinc-800 space-y-2">
                <span className="text-[8pt] text-zinc-500 uppercase tracking-widest">Tratamento Selecionado</span>
                <h5 className="text-sm font-bold text-white">{selectedService.name}</h5>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Duração estimada</span>
                  <span className="text-white text-[10pt] font-semibold">{selectedService.duration}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400">Preço Regular</span>
                  <span className="text-white text-[10pt] font-bold">MT {selectedService.price} / R {Math.round(selectedService.price / 3.5)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between items-center text-xs border-t border-zinc-800/80 pt-2 mt-2 text-green-400">
                    <span className="font-bold uppercase tracking-wider text-[8pt]">Desconto {appliedCoupon.code}</span>
                    <span className="font-bold">-{appliedCoupon.discountPercentage}% (MT {(selectedService.price * (appliedCoupon.discountPercentage / 100)).toFixed(2)} / R {(selectedService.price * (appliedCoupon.discountPercentage / 100) / 3.5).toFixed(2)})</span>
                  </div>
                )}
              </div>

              {/* Step 2: Choose Stylist */}
              <div className="space-y-2">
                <label className="text-xs text-zinc-400 font-semibold block">Selecione o Profissional de Elite:</label>
                <div className="grid grid-cols-2 gap-3">
                  {professionals.map((prof) => (
                    <button
                      key={prof.id}
                      type="button"
                      onClick={() => setSelectedProf(prof)}
                      className={`p-3 rounded-2xl border text-left flex items-center gap-2.5 transition-all ${
                        selectedProf?.id === prof.id 
                          ? 'border-neon-pink bg-pink-500/5' 
                          : 'border-zinc-800 hover:border-zinc-700 bg-black/30'
                      }`}
                    >
                      <img src={prof.avatar} alt={prof.name} className="w-8 h-8 rounded-full object-cover shrink-0" />
                      <div className="truncate">
                        <p className="text-xs font-bold text-white truncate">{prof.name.split(' ')[0]}</p>
                        <p className="text-[8pt] text-zinc-500 truncate">{prof.role.split(' ')[0]}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Date and Times */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Escolher Data:</label>
                  <input
                    type="date"
                    required
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full bg-zinc-90 text-white rounded-xl border border-zinc-800 p-2.5 text-xs focus:outline-none focus:border-neon-pink"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Escolher Horário Disponível:</label>
                  <select
                    required
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full bg-zinc-90 text-white rounded-xl border border-zinc-800 p-2.5 text-xs focus:outline-none focus:border-neon-pink"
                  >
                    <option value="09:00">09:00</option>
                    <option value="11:00">11:00</option>
                    <option value="14:00">14:00</option>
                    <option value="16:30">16:30</option>
                    <option value="18:00">18:00</option>
                  </select>
                </div>
              </div>

              {/* Promo Coupon Check Form */}
              <div className="border-t border-zinc-900 pt-3 flex gap-2 items-end">
                <div className="flex-1 space-y-1">
                  <label className="text-xs text-zinc-500 font-semibold">Cupom Desconto VIP:</label>
                  <input
                    type="text"
                    placeholder="Ex: NEXTLADY10"
                    value={promoCodeInput}
                    onChange={(e) => setPromoCodeInput(e.target.value)}
                    className="w-full bg-zinc-90 text-white rounded-xl border border-zinc-800 py-2 px-3 text-xs focus:outline-none focus:border-neon-pink uppercase font-mono"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="bg-zinc-850 hover:bg-zinc-800 text-xs px-4 py-2.5 rounded-xl transition-colors font-semibold select-none cursor-pointer"
                >
                  Filtrar
                </button>
              </div>

              {/* Confirm submit buttons */}
              <button
                type="submit"
                disabled={!selectedProf}
                className="w-full mt-4 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-semibold py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-pink-500/10 border border-pink-400/20 disabled:opacity-50"
              >
                Confirmar Agendamento VIP
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Submit review form */}
      {isReviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="bg-zinc-95 border border-zinc-800 rounded-3xl w-full max-w-md overflow-hidden relative shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-zinc-900 flex justify-between items-center">
              <h4 className="text-sm font-serif text-white font-bold">Escrever Opinião Secreta</h4>
              <button onClick={() => setIsReviewOpen(false)} className="text-zinc-500 text-xs">Fechar</button>
            </div>

            <form onSubmit={handleAddReview} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold">Classificação Estelar:</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="p-1 text-amber-400"
                    >
                      <Star className={`w-6 h-6 ${reviewRating >= star ? 'fill-amber-400' : 'text-zinc-700'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold">Sua Experiência:</label>
                <textarea
                  required
                  rows={4}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Relate em detalhes a qualidade das mechas, cutilagem, massagem ou cortesia..."
                  className="w-full bg-zinc-90 p-3 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink focus:ring-1 focus:ring-neon-pink"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-rose-600 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                Enviar Avaliação
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar */}
      <nav id="mobile-tab-nav" className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900 px-2 py-1.5 flex justify-around items-center lg:hidden shadow-2xl safe-bottom">
        <button 
          onClick={() => { setActiveTab('explore'); setSelectedSalon(salons[0]); }}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'explore' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Explorar</span>
        </button>
        <button 
          onClick={() => setActiveTab('shop')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'shop' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Shops</span>
        </button>
        <button 
          onClick={() => setActiveTab('feed')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'feed' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Radio className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Feed</span>
        </button>
        <button 
          onClick={() => setActiveTab('appointments')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'appointments' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Agenda</span>
        </button>
        <button 
          onClick={() => setActiveTab('vip')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'vip' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Crown className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">VIP</span>
        </button>
        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'profile' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <User className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Perfil</span>
        </button>
      </nav>

    </div>
  );
}
