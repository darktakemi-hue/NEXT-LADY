/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Salon, Product, GalleryItem, FeedPost, Booking, ReportData } from '../types';
import { 
  Building, Settings, ShoppingBag, Grid, Calendar, Plus, 
  Trash2, Edit3, Image as ImageIcon, Sparkles, LogOut, Check, 
  Power, Heart, Star, Phone, DollarSign, Crown 
} from 'lucide-react';
import Dashboard from './Dashboard';

interface SalonPanelProps {
  salon: Salon;
  onUpdateSalon: (updated: Salon) => void;
  products: Product[];
  onUpdateProducts: (updated: Product[]) => void;
  feedPosts: FeedPost[];
  onUpdateFeed: (updated: FeedPost[]) => void;
  bookings: Booking[];
  onUpdateBookings: (updated: Booking[]) => void;
  onLogout: () => void;
}

export default function SalonPanel({
  salon,
  onUpdateSalon,
  products,
  onUpdateProducts,
  feedPosts,
  onUpdateFeed,
  bookings,
  onUpdateBookings,
  onLogout
}: SalonPanelProps) {
  
  const [activeTab, setActiveTab] = useState<'dashboard' | 'profile' | 'products' | 'portfolio' | 'bookings'>('dashboard');

  // Salon info edit states
  const [salonName, setSalonName] = useState(salon.name);
  const [salonDesc, setSalonDesc] = useState(salon.description);
  const [salonWhatsapp, setSalonWhatsapp] = useState(salon.whatsapp);
  const [salonPhone, setSalonPhone] = useState(salon.phone);
  const [salonEmail, setSalonEmail] = useState(salon.email);
  const [salonAddress, setSalonAddress] = useState(salon.address);
  const [salonLoc, setSalonLoc] = useState(salon.location);
  const [salonHours, setSalonHours] = useState(salon.workingHours);
  const [salonLogo, setSalonLogo] = useState(salon.logo);
  const [salonBanner, setSalonBanner] = useState(salon.coverBanner);
  const [profileSuccessMsg, setProfileSuccessMsg] = useState('');

  // New products states
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState(0);
  const [prodDesc, setProdDesc] = useState('');
  const [prodCat, setProdCat] = useState('Finalizadores');
  const [prodStock, setProdStock] = useState(10);
  const [prodImage, setProdImage] = useState('https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&q=80&w=400');
  const [prodIsPromoted, setProdIsPromoted] = useState(false);
  const [prodPromoPrice, setProdPromoPrice] = useState(0);

  // Gallery items states
  const [gallery, setGallery] = useState<GalleryItem[]>([
    { id: 'gal-1', salonId: salon.id, url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400', title: 'Loiro Platinado', type: 'general', createdAt: '2026-05-26T15:00:00Z' },
    { id: 'gal-2', salonId: salon.id, url: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=400', title: 'Penteado Clássico', type: 'general', createdAt: '2026-05-25T12:00:00Z' }
  ]);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [newGalleryTitle, setNewGalleryTitle] = useState('');

  // Before & After feed post creator states
  const [isNewPostOpen, setIsNewPostOpen] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postBeforeUrl, setPostBeforeUrl] = useState('https://images.unsplash.com/photo-1516914949461-8e54fad936c1?auto=format&fit=crop&q=80&w=400');
  const [postAfterUrl, setPostAfterUrl] = useState('https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400');

  // Business intelligence metrics report data provider
  const salonBookings = bookings.filter(b => b.salonId === salon.id && b.status === 'confirmed');
  const cancelledCount = bookings.filter(b => b.salonId === salon.id && b.status === 'cancelled').length;
  
  const estimatedRevenue = salonBookings.reduce((sum, b) => sum + b.price, 0) + 750; // booking prices + simulated store orders
  
  // High-fidelity Analytics structures
  const reportData: ReportData = {
    customerCount: salonBookings.length + 3,
    productsSold: Math.max(8, products.filter(p => p.salonId === salon.id).reduce((sum, p) => sum + (30 - p.stock), 0)),
    bookingsCount: salonBookings.length,
    totalRevenue: estimatedRevenue,
    topServices: [
      { name: 'Mechas Luxe Champagne', count: 4, revenue: 1920.00 },
      { name: 'Corte Design', count: 3, revenue: 450.00 },
      { name: 'Drenagem Facial Spa', count: 2, revenue: 360.00 }
    ],
    dailyFaturamento: [
      { date: '25/Mai', value: 820 },
      { date: '26/Mai', value: 1250 },
      { date: '27/Mai', value: estimatedRevenue }
    ],
    weeklyFaturamento: [
      { week: 'Semana 1', value: 3400 },
      { week: 'Semana 2', value: 4500 },
      { week: 'Semana 3', value: estimatedRevenue }
    ],
    monthlyFaturamento: [
      { month: 'Março', value: 11200 },
      { month: 'Abril', value: 16800 },
      { month: 'Maio', value: estimatedRevenue + 12000 }
    ]
  };

  // Submit Salon info update
  const handleUpdateSalon = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSalon({
      ...salon,
      name: salonName,
      description: salonDesc,
      whatsapp: salonWhatsapp,
      phone: salonPhone,
      email: salonEmail,
      address: salonAddress,
      location: salonLoc,
      workingHours: salonHours,
      logo: salonLogo,
      coverBanner: salonBanner
    });

    setProfileSuccessMsg('As informações do salão de elite foram salvas com sucesso!');
    setTimeout(() => {
      setProfileSuccessMsg('');
    }, 2500);
  };

  // Add Product Submit
  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName) return;

    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      salonId: salon.id,
      name: prodName,
      price: prodPrice,
      description: prodDesc || 'Tratamento de alto padrão refinador capilar.',
      category: prodCat,
      stock: prodStock,
      image: prodImage,
      isPromoted: prodIsPromoted,
      promoPrice: prodIsPromoted ? prodPromoPrice : undefined
    };

    onUpdateProducts([newProduct, ...products]);
    setIsAddProductOpen(false);

    // reset fields
    setProdName('');
    setProdPrice(0);
    setProdDesc('');
    setProdStock(10);
    setProdIsPromoted(false);
    alert('Novo produto refinado cadastrado com sucesso!');
  };

  // Remove Product
  const handleRemoveProduct = (productId: string) => {
    const confirmation = window.confirm('Deseja realmente remover este cosmético do catálogo?');
    if (confirmation) {
      onUpdateProducts(products.filter(p => p.id !== productId));
    }
  };

  // Add Portfolio Image
  const handleAddGalleryImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryUrl) return;

    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      salonId: salon.id,
      url: newGalleryUrl,
      title: newGalleryTitle || 'Nova Transformação',
      type: 'general',
      createdAt: new Date().toISOString()
    };

    setGallery([newItem, ...gallery]);
    setNewGalleryUrl('');
    setNewGalleryTitle('');
    alert('Fotografia inserida no portfólio executivo!');
  };

  // Remove Portfolio image
  const handleRemoveGalleryImage = (imgId: string) => {
    setGallery(gallery.filter(g => g.id !== imgId));
  };

  // Create Before & After Feed Post
  const handleCreateBeforeAfterPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle || !postContent) return;

    const newPost: FeedPost = {
      id: `feed-${Date.now()}`,
      salonId: salon.id,
      salonName: salon.name,
      salonLogo: salon.logo,
      image: postAfterUrl,
      title: postTitle,
      content: postContent,
      type: 'before_after',
      beforeUrl: postBeforeUrl,
      afterUrl: postAfterUrl,
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString()
    };

    onUpdateFeed([newPost, ...feedPosts]);
    setIsNewPostOpen(false);
    
    // Reset forms
    setPostTitle('');
    setPostContent('');
    alert('História de transformação Antes & Depois publicada com sucesso nas redes!');
  };

  const mySalonProducts = products.filter(p => p.salonId === salon.id);

  return (
    <div id="salon-panel-layout" className="min-h-screen bg-obsidian text-zinc-100 flex flex-col lg:flex-row relative">
      
      {/* Sidebar navigation */}
      <aside className="hidden lg:flex w-80 bg-zinc-950 border-r border-zinc-900 flex-col justify-between shrink-0 relative z-20">
        <div className="p-6 space-y-8">
          
          <div className="flex flex-col select-none">
            <div className="flex items-center gap-2">
              <Crown className="w-4 h-4 text-luxury-gold animate-pulse" />
              <h1 className="text-xl font-serif font-bold tracking-tight vip-gradient-text uppercase">
                NEXT LADY
              </h1>
            </div>
            <p className="text-[9px] uppercase tracking-[0.25em] text-luxury-gold/80 font-sans mt-0.5 font-semibold">
              Portal do Salão Admin
            </p>
          </div>

          {/* Quick display card of salon logo */}
          <div className="p-4 bg-zinc-900/40 border border-zinc-800/60 rounded-2xl flex items-center gap-3">
            <img src={salon.logo} alt="Logo" className="w-12 h-12 rounded-xl object-cover border border-amber-500/20" referrerPolicy="no-referrer" />
            <div>
              <p className="text-[8px] text-luxury-gold font-bold uppercase tracking-wider">SALÃO PARCEIRO</p>
              <h4 className="text-sm font-bold text-white truncate max-w-[140px]">{salon.name}</h4>
              <p className="text-[9px] text-zinc-400 font-mono">ID: {salon.id}</p>
            </div>
          </div>

          {/* Admin Navigation */}
          <nav className="space-y-1.5 pt-4">
            <button
              id="admin-nav-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'dashboard' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <Grid className="w-4.5 h-4.5" />
              Gestão Geral
            </button>

            <button
              id="admin-nav-profile"
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'profile' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <Building className="w-4.5 h-4.5" />
              Ateliê & Identidade
            </button>

            <button
              id="admin-nav-products"
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'products' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              Besta do Catálogo
            </button>

            <button
              id="admin-nav-portfolio"
              onClick={() => setActiveTab('portfolio')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'portfolio' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <ImageIcon className="w-4.5 h-4.5" />
              Estúdio de Novidades
            </button>

            <button
              id="admin-nav-bookings"
              onClick={() => setActiveTab('bookings')}
              className={`w-full flex items-center gap-3 px-4 py-2.5 transition-all text-sm font-semibold rounded-lg ${
                activeTab === 'bookings' 
                  ? 'bg-gradient-to-r from-neon-pink/12 to-transparent border-l-[3px] border-neon-pink text-white shadow-[inset_4px_0_10px_rgba(255,0,127,0.05)] font-bold' 
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/30 border-l-[3px] border-transparent'
              }`}
            >
              <Calendar className="w-4.5 h-4.5" />
              Agenda Reservas
              {salonBookings.length > 0 && (
                <span className="ml-auto w-5 h-5 flex items-center justify-center rounded-full bg-neon-pink text-[9px] text-white font-bold animate-pulse">
                  {salonBookings.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Bottom sign out button */}
        <div className="p-6 border-t border-zinc-900">
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2 bg-zinc-900 hover:bg-red-500/10 hover:text-red-400 border border-zinc-800 text-zinc-400 text-xs font-semibold py-2.5 rounded-xl justify-center transition-all cursor-pointer"
          >
            <Power className="w-4 h-4" />
            Sair do Painel Admin
          </button>
        </div>
      </aside>

      {/* Mobile Top Header for Salon Admin */}
      <header className="px-6 py-4 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur-md flex items-center justify-between lg:hidden relative z-25 w-full shrink-0">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4 text-luxury-gold animate-pulse" />
          <span className="text-xs font-serif font-bold tracking-tight vip-gradient-text uppercase">
            {salon.name}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <img src={salon.logo} alt="Logo" className="w-7 h-7 rounded-lg object-cover border border-amber-500/20" referrerPolicy="no-referrer" />
          <button onClick={onLogout} className="text-zinc-500 hover:text-red-400 p-1">
            <Power className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Viewport panel */}
      <main className="flex-1 p-4 sm:p-10 pb-24 lg:pb-10 overflow-y-auto relative z-10 space-y-8">
        
        {/* TAB 1: MODULAR RECHARTS FINANCIAL DASHBOARD */}
        {activeTab === 'dashboard' && (
          <Dashboard reportData={reportData} />
        )}

        {/* TAB 2: EDIT SALON BRANDING INFO */}
        {activeTab === 'profile' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-2xl font-serif text-white tracking-wide">Editar Identidade do Ateliê</h2>
              <p className="text-sm text-zinc-400">Personalize seu logotipo, banner, informações de WhatsApp e maps.</p>
            </div>

            <div className="max-w-3xl bg-zinc-90 w-full rounded-3xl border border-zinc-850 p-6 sm:p-8 space-y-6">
              {profileSuccessMsg && (
                <div className="p-4 bg-green-500/10 border border-green-500/30 text-green-400 text-xs rounded-2xl flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  {profileSuccessMsg}
                </div>
              )}

              <form onSubmit={handleUpdateSalon} className="space-y-5">
                
                {/* Banner coverage & logo live visualizer */}
                <div className="space-y-2">
                  <label className="text-xs text-zinc-400 font-semibold block">Visualização Identidade da Marca</label>
                  <div className="h-44 relative bg-black/40 rounded-2xl overflow-hidden border border-zinc-850">
                    <img src={salonBanner} alt="Banner" className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                      <img src={salonLogo} alt="Logo" className="w-14 h-14 rounded-xl object-cover border-2 border-neon-pink" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="text-white font-bold font-serif text-sm">{salonName}</h4>
                        <p className="text-xs text-zinc-400">{salonHours}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold font-sans">Nome Fantasia do Salão</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      value={salonName}
                      onChange={(e) => setSalonName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Horas de Funcionamento</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      value={salonHours}
                      onChange={(e) => setSalonHours(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Descrição do Ateliê</label>
                  <textarea
                    rows={3}
                    className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-light"
                    value={salonDesc}
                    onChange={(e) => setSalonDesc(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Canal WhatsApp Link</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white text-green-400 rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-mono"
                      value={salonWhatsapp}
                      onChange={(e) => setSalonWhatsapp(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Telefone Central</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      value={salonPhone}
                      onChange={(e) => setSalonPhone(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold font-sans">E-mail Corporativo</label>
                    <input
                      type="email"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      value={salonEmail}
                      onChange={(e) => setSalonEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Logotipo (URL)</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2 px-3 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-mono"
                      value={salonLogo}
                      onChange={(e) => setSalonLogo(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Capa Banner (URL)</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2 px-3 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-mono"
                      value={salonBanner}
                      onChange={(e) => setSalonBanner(e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Endereço Físico</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      value={salonAddress}
                      onChange={(e) => setSalonAddress(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Bairro e Cidade</label>
                    <input
                      type="text"
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                      value={salonLoc}
                      onChange={(e) => setSalonLoc(e.target.value)}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-900">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-semibold text-xs py-2.5 px-6 rounded-xl transition-all cursor-pointer box-glow-pink"
                  >
                    Salvar Mudanças de Identidade
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS STOCK CATALOG MANAGER */}
        {activeTab === 'products' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-serif text-white tracking-wide">Gerenciamento de Produtos</h2>
                <p className="text-sm text-zinc-400">Adicione preços, fotos de cosméticos, estoque e publique promoções.</p>
              </div>

              <button
                id="btn-add-product-open"
                onClick={() => setIsAddProductOpen(true)}
                className="flex items-center gap-1 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all select-none cursor-pointer box-glow-pink"
              >
                <Plus className="w-4 h-4" />
                Adicionar Produto
              </button>
            </div>

            {/* Products catalog list table */}
            <div className="bg-zinc-900/30 rounded-3xl border border-zinc-800/80 overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-950 border-b border-zinc-850 p-4 text-zinc-400 font-bold uppercase tracking-widest text-[9pt]">
                    <th className="p-4">Capa</th>
                    <th className="p-4">Nome do Cosmético</th>
                    <th className="p-4">Categoria</th>
                    <th className="p-4">Preço Regular</th>
                    <th className="p-4 font-sans">Estoque</th>
                    <th className="p-4">Promovido</th>
                    <th className="p-4 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {mySalonProducts.map((p) => (
                    <tr key={p.id} className="border-b border-zinc-900/60 hover:bg-zinc-900/20 text-zinc-300">
                      <td className="p-4">
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" referrerPolicy="no-referrer" />
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-white text-sm">{p.name}</p>
                        <p className="text-zinc-500 line-clamp-1">{p.description}</p>
                      </td>
                      <td className="p-4">{p.category}</td>
                      <td className="p-4 font-bold text-white">MT {p.price} / R {Math.round(p.price / 3.5)}</td>
                      <td className="p-4 font-bold">{p.stock} un.</td>
                      <td className="p-4">
                        {p.isPromoted ? (
                          <span className="text-[8pt] text-amber-200 bg-amber-400/10 px-2.5 py-0.5 border border-amber-500/20 rounded-full font-bold">
                            Sim (MT {p.promoPrice} / R {Math.round(p.promoPrice / 3.5)})
                          </span>
                        ) : (
                          <span className="text-zinc-500">Não</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleRemoveProduct(p.id)}
                          className="p-2 bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 text-red-400 rounded-xl transition-all cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {mySalonProducts.length === 0 && (
                <div className="p-12 text-center text-zinc-500">
                  Nenhum produto cadastrado por este salão no estoque.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: PORTFOLIO & SOCIAL NEWS BUILDER */}
        {activeTab === 'portfolio' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-2xl font-serif text-white tracking-wide">Estúdio de Portfólio & Novidades</h2>
                <p className="text-sm text-zinc-400">Poste transformações estéticas em tempo real e de fotos para galeria do salão.</p>
              </div>

              <button
                id="btn-add-post-open"
                onClick={() => setIsNewPostOpen(true)}
                className="flex items-center gap-1.5 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all select-none cursor-pointer box-glow-pink"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                Criar Publicação Antes/Depois
              </button>
            </div>

            {/* Grid structure for gallery portfolio images */}
            <div className="bg-zinc-90 w-full rounded-3xl border border-zinc-850 p-6 space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Adicionar Foto à Galeria Portfólio</h3>
              <form onSubmit={handleAddGalleryImage} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Título do Trabalho (Ex: Morena Iluminada)"
                  value={newGalleryTitle}
                  onChange={(e) => setNewGalleryTitle(e.target.value)}
                  className="bg-zinc-95 p-2 px-3 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none"
                />
                <input
                  type="text"
                  required
                  placeholder="URL Direto da Imagem"
                  value={newGalleryUrl}
                  onChange={(e) => setNewGalleryUrl(e.target.value)}
                  className="bg-zinc-95 p-2 px-3 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none font-mono"
                />
                <button
                  type="submit"
                  className="bg-zinc-850 hover:bg-zinc-800 text-xs px-4 py-2 rounded-xl transition-all font-semibold cursor-pointer"
                >
                  Postar Foto Galeria
                </button>
              </form>

              {/* Displaying elegant grid of portfolio images */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {gallery.map((img) => (
                  <div key={img.id} className="group relative h-48 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
                    <img src={img.url} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 duration-300 transition-transform" />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <p className="text-xs font-bold text-white truncate">{img.title}</p>
                      <button
                        onClick={() => handleRemoveGalleryImage(img.id)}
                        className="mt-2 text-[9pt] text-red-400 hover:text-red-300 flex items-center gap-1 font-semibold"
                      >
                        <Trash2 className="w-3 h-3" /> Excluir
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: APPOINTMENTS LEDGER LEDGER */}
        {activeTab === 'bookings' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h2 className="text-2xl font-serif text-white tracking-wide font-medium">Agenda Geral de Atendimentos</h2>
              <p className="text-sm text-zinc-400">Consulte sua agenda e confirme os horários executados pelas clientes.</p>
            </div>

            {/* Bookings table */}
            <div className="bg-zinc-900/30 rounded-3xl border border-zinc-800/80 overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-zinc-950 border-b border-zinc-850 p-4 text-zinc-400 font-bold uppercase tracking-widest text-[9pt]">
                    <th className="p-4">Cliente VIP</th>
                    <th className="p-4">Serviço Solicitado</th>
                    <th className="p-4">Eles Escolheram</th>
                    <th className="p-4">Data e Hora</th>
                    <th className="p-4">Faturamento Bruto</th>
                    <th className="p-4">WhatsApp Link</th>
                  </tr>
                </thead>
                <tbody>
                  {salonBookings.map((b) => (
                    <tr key={b.id} className="border-b border-zinc-900/60 hover:bg-zinc-900/20 text-zinc-300">
                      <td className="p-4">
                        <p className="font-bold text-white text-sm capitalize">{b.customerName}</p>
                        <p className="text-zinc-500 font-mono text-[9pt]">{b.customerPhone}</p>
                      </td>
                      <td className="p-4 font-semibold text-zinc-200">{b.service.name}</td>
                      <td className="p-4 font-medium">{b.professional.name}</td>
                      <td className="p-4 font-bold text-white">
                        {new Date(b.date).toLocaleDateString('pt-BR')} às {b.time}
                      </td>
                      <td className="p-4 font-bold text-neon-pink">MT {b.price} / R {Math.round(b.price / 3.5)}</td>
                      <td className="p-4">
                        <button
                          onClick={() => {
                            const cleanNum = b.customerPhone.replace(/[^\d]/g, '');
                            window.open(`https://wa.me/55${cleanNum}?text=Olá ${b.customerName}! Confirmamos o seu horário para ${b.service.name} aqui no Next Lady.`, '_blank');
                          }}
                          className="text-xs text-green-400 hover:text-white bg-green-500/10 hover:bg-green-500/15 border border-green-500/20 py-1.5 px-3 rounded-lg flex items-center gap-1 font-semibold transition-all"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          Enviar Alerta
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {salonBookings.length === 0 && (
                <div className="p-12 text-center text-zinc-500">
                  Nenhum atendimento confirmado agendado para os próximos dias.
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Model: Add Product Form Modal */}
      {isAddProductOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="bg-zinc-95 border border-zinc-805 rounded-3xl w-full max-w-lg overflow-hidden relative shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-zinc-900 flex justify-between items-center">
              <h4 className="text-sm font-serif text-white font-bold uppercase tracking-wider">Adicionar Novo Produto</h4>
              <button onClick={() => setIsAddProductOpen(false)} className="text-zinc-500 text-xs">Fechar</button>
            </div>

            <form onSubmit={handleAddProductSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold">Nome do Cosmético</label>
                <input
                  type="text"
                  required
                  placeholder="Óleo de Nutrição Reparador"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Preço Regular (MT)</label>
                  <input
                    type="number"
                    required
                    value={prodPrice}
                    onChange={(e) => setProdPrice(parseFloat(e.target.value) || 0)}
                    className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Quantidade Inicial Estoque</label>
                  <input
                    type="number"
                    required
                    value={prodStock}
                    onChange={(e) => setProdStock(parseInt(e.target.value) || 0)}
                    className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Categoria</label>
                  <select
                    value={prodCat}
                    onChange={(e) => setProdCat(e.target.value)}
                    className="w-full bg-zinc-90 text-white rounded-xl border border-zinc-800 p-2.5 text-xs focus:outline-none focus:border-neon-pink"
                  >
                    <option value="Finalizadores">Finalizadores</option>
                    <option value="Shampoos">Shampoos</option>
                    <option value="Máscaras">Máscaras</option>
                    <option value="Manicure">Manicure</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Imagem Ilustrativa (URL)</label>
                  <input
                    type="text"
                    value={prodImage}
                    onChange={(e) => setProdImage(e.target.value)}
                    className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-mono text-[10pt]"
                  />
                </div>
              </div>

              {/* Promoted / Off discounts inputs */}
              <div className="p-3.5 bg-zinc-900 border border-zinc-850 rounded-xl space-y-2">
                <label className="flex items-center gap-2 text-xs text-zinc-300 font-bold tracking-wide select-none">
                  <input
                    type="checkbox"
                    checked={prodIsPromoted}
                    onChange={(e) => setProdIsPromoted(e.target.checked)}
                    className="w-4 h-4 bg-zinc-95 border-zinc-800 rounded checked:bg-neon-pink"
                  />
                  Ativar Promoção com Preço Especial?
                </label>

                {prodIsPromoted && (
                  <div className="space-y-1">
                    <label className="text-xs text-neon-pink font-bold block">Preço de Venda com Desconto (MT)</label>
                    <input
                      type="number"
                      value={prodPromoPrice}
                      onChange={(e) => setProdPromoPrice(parseFloat(e.target.value) || 0)}
                      className="w-full bg-zinc-95 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-bold"
                    />
                  </div>
                )}
              </div>

              <div className="space-y-1 pt-2">
                <label className="text-xs text-zinc-400 font-semibold">Breve Descrição do Cosmético</label>
                <textarea
                  rows={3}
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-light"
                  placeholder="Enriquecido com queratina refinada ou óleos essenciais nutritivos..."
                />
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-gradient-to-r from-pink-500 to-rose-600 text-white font-semibold py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-pink-500/10 border border-pink-400/20"
              >
                Cadastrar na Boutique
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Model: Publish news transformation Before/After */}
      {isNewPostOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <div className="bg-zinc-95 border border-zinc-808 rounded-3xl w-full max-w-lg overflow-hidden relative shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-zinc-900 flex justify-between items-center">
              <h4 className="text-sm font-serif text-white font-bold uppercase tracking-wider">Criar História Antes e Depois</h4>
              <button onClick={() => setIsNewPostOpen(false)} className="text-zinc-500 text-xs">Fechar</button>
            </div>

            <form onSubmit={handleCreateBeforeAfterPost} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold">Título de Destaque da Transformação</label>
                <input
                  type="text"
                  required
                  placeholder="Luzes Platinadas Espetaculares"
                  value={postTitle}
                  onChange={(e) => setPostTitle(e.target.value)}
                  className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold">Explicação do Procedimento Estético</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Hoje trabalhamos um designer de mechas com proteção molecular reconstrutora..."
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-light"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Cabelo Original (Antes) - URL Imagem</label>
                  <input
                    type="text"
                    value={postBeforeUrl}
                    onChange={(e) => setPostBeforeUrl(e.target.value)}
                    className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-mono text-[10pt]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold font-sans">Visual Finalizado (Depois) - URL Imagem</label>
                  <input
                    type="text"
                    value={postAfterUrl}
                    onChange={(e) => setPostAfterUrl(e.target.value)}
                    className="w-full bg-zinc-90 p-2.5 text-xs text-white rounded-xl border border-zinc-800 focus:outline-none focus:border-neon-pink font-mono text-[10pt]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-semibold py-3 rounded-xl transition-all cursor-pointer box-glow-pink"
              >
                Publicar no Feed Social das Clientes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar for Salon Admin */}
      <nav id="mobile-salon-nav" className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900 px-2 py-1.5 flex justify-around items-center lg:hidden shadow-2xl safe-bottom">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'dashboard' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Grid className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Gestão</span>
        </button>
        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'profile' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Building className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Perfil</span>
        </button>
        <button 
          onClick={() => setActiveTab('products')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'products' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Estoque</span>
        </button>
        <button 
          onClick={() => setActiveTab('portfolio')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'portfolio' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <ImageIcon className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Portfólio</span>
        </button>
        <button 
          onClick={() => setActiveTab('bookings')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'bookings' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Agenda</span>
        </button>
      </nav>

    </div>
  );
}
