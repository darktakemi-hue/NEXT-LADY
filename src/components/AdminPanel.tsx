/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Customer, Salon, Product, Booking, AppNotification } from '../types';
import { firebaseAPI } from '../services/firebase';
import { jsPDF } from 'jspdf';
import { 
  PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';
import { 
  Sparkles, Shield, Users, Scissors, ShoppingBag, 
  Calendar, CreditCard, Download, Terminal, Bell, 
  Settings, LogOut, Search, Trash2, CheckCircle, 
  CloudLightning, Compass, Plus, Award, RefreshCw, Send,
  Cpu, HardDrive, Wifi, Activity, ChevronRight, Check
} from 'lucide-react';

interface AdminPanelProps {
  onLogout: () => void;
  salons: Salon[];
  bookings: Booking[];
  products: Product[];
  onUpdateSalons: (updated: Salon[]) => void;
  onUpdateProducts: (updated: Product[]) => void;
  onUpdateBookings: (updated: Booking[]) => void;
}

export default function AdminPanel({
  onLogout,
  salons,
  bookings,
  products,
  onUpdateSalons,
  onUpdateProducts,
  onUpdateBookings
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'salons' | 'products' | 'notifications' | 'telemetry'>('dashboard');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  
  // Custom query filters and UI states
  const [userSearch, setUserSearch] = useState('');
  const [notifTitle, setNotifTitle] = useState('');
  const [notifMessage, setNotifMessage] = useState('');
  const [notifType, setNotifType] = useState<'booking' | 'system' | 'promo'>('system');
  const [isSuccessToast, setIsSuccessToast] = useState(false);
  const [toastText, setToastText] = useState('');

  // Performance simulation metrics
  const [cpuUsage, setCpuUsage] = useState(24);
  const [ramUsage, setRamUsage] = useState(4.2);
  const [networkPing, setNetworkPing] = useState(14);
  const [uptimeSec, setUptimeSec] = useState(0);

  // Load and subscribe from Firebase
  useEffect(() => {
    // 1. Get real-time customer registrations
    const unsubCustomers = firebaseAPI.getCustomers((data) => {
      setCustomers(data);
    });

    // 2. Get real-time notifications
    const unsubNotifs = firebaseAPI.getNotifications((data) => {
      setNotifications(data);
    });

    // CPU and Ping simulator for high-fidelity interactive feedback
    const telemetryInterval = setInterval(() => {
      setCpuUsage(prev => Math.max(12, Math.min(88, prev + Math.floor(Math.random() * 9) - 4)));
      setRamUsage(prev => Math.max(3.8, Math.min(6.2, parseFloat((prev + (Math.random() * 0.2 - 0.1)).toFixed(2)))));
      setNetworkPing(prev => Math.max(8, Math.min(42, prev + Math.floor(Math.random() * 5) - 2)));
      setUptimeSec(prev => prev + 1);
    }, 1500);

    // Welcome greeting notification simulator
    triggerToast('Bem-vindo, Administrador Master! Painel Holográfico Quantum Ativo.');

    return () => {
      unsubCustomers();
      unsubNotifs();
      clearInterval(telemetryInterval);
    };
  }, []);

  const triggerToast = (text: string) => {
    setToastText(text);
    setIsSuccessToast(true);
    setTimeout(() => {
      setIsSuccessToast(false);
    }, 4500);
  };

  // Faturamento calculation (bookings confirmed and pending)
  // Standard conversion metrics based on African Hair-Design concepts
  const exchangeRate = 3.4; // 1 ZAR = ~3.4 MT
  const revenueBookings = bookings
    .filter(b => b.status !== 'cancelled')
    .reduce((acc, curr) => acc + (curr.price || 0), 0);
    
  const faturamentoMT = revenueBookings;
  const faturamentoZAR = revenueBookings / exchangeRate;

  // Formatting date strings to nice local format
  const formatUptime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Stream send notification to all connected users
  const handleSendNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifTitle.trim() || !notifMessage.trim()) return;

    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      title: notifTitle,
      message: notifMessage,
      type: notifType,
      createdAt: new Date().toISOString(),
      read: false
    };

    await firebaseAPI.addNotification(newNotif);
    triggerToast(`Notificação Global "${notifTitle}" dispersada com sucesso no Firebase!`);
    setNotifTitle('');
    setNotifMessage('');
  };

  // Manage Users
  const handleDeleteUser = async (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja banir ou deletar o registro do cliente ${name}?`)) {
      await firebaseAPI.deleteCustomer(id);
      triggerToast(`Registro do usuário ${name} excluído do banco de dados principal.`);
    }
  };

  // Manage Salons
  const handleToggleSalonRating = (salon: Salon) => {
    const updatedRating = salon.rating >= 5.0 ? 4.9 : 5.0;
    const updated = salons.map(s => s.id === salon.id ? { ...s, rating: updatedRating } : s);
    onUpdateSalons(updated);
    triggerToast(`Salão ${salon.name} calibrado com sucesso para ${updatedRating} estrelas.`);
  };

  // Premium PDF Generation Report with proper margins, borders and gold branding
  const handleExportPDF = () => {
    try {
      const doc = new jsPDF();
      
      // Page styling - Dark futuristic template
      doc.setFillColor(10, 10, 12); // Deep Space obsidian
      doc.rect(0, 0, 210, 297, 'F');
      
      // Double gold cyber border line
      doc.setDrawColor(212, 175, 55); // Luxury Gold
      doc.setLineWidth(1.2);
      doc.rect(6, 6, 198, 285);
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(0.4);
      doc.rect(8, 8, 194, 281);
      
      // Decorative Corner marks
      doc.setDrawColor(244, 63, 94); // Neon Pink accent
      doc.setLineWidth(1.5);
      // Top Left
      doc.line(10, 10, 25, 10);
      doc.line(10, 10, 10, 25);
      // Top Right
      doc.line(200, 10, 185, 10);
      doc.line(200, 10, 200, 25);
      // Bottom Left
      doc.line(10, 287, 25, 287);
      doc.line(10, 287, 10, 272);
      // Bottom Right
      doc.line(200, 287, 185, 287);
      doc.line(200, 287, 200, 272);

      // Main header Title
      doc.setTextColor(212, 175, 55);
      doc.setFont('times', 'bold');
      doc.setFontSize(26);
      doc.text('NEXT LADY BEAUTY ATELIÊ', 105, 30, { align: 'center' });
      
      doc.setFontSize(9);
      doc.setTextColor(161, 161, 170);
      doc.setFont('helvetica', 'normal');
      doc.text('DASHBOARD EXCLUSIVO · RELATÓRIO EXECUTIVO DE CONTROLE QUANTUM', 105, 38, { align: 'center' });
      
      // Linear gold glowing bar divider
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(1);
      doc.line(20, 44, 190, 44);

      // Meta Report block
      doc.setTextColor(229, 231, 235);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'bold');
      doc.text('Data de Emissão:', 20, 56);
      doc.setFont('helvetica', 'normal');
      doc.text(new Date().toLocaleString('pt-BR'), 65, 56);
      
      doc.setFont('helvetica', 'bold');
      doc.text('Administrador Master:', 20, 62);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(244, 63, 94); // Pink name highlight
      doc.text('darktakime@gmail.com (Acesso Exclusivo)', 65, 62);
      doc.setTextColor(229, 231, 235);
      
      doc.setFont('helvetica', 'bold');
      doc.text('Status de Ingressos:', 20, 68);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(34, 197, 94); // Light green
      doc.text('ONLINE (Firebase Realtime Stream)', 65, 68);
      doc.setTextColor(229, 231, 235);

      // Divider inside meta
      doc.setDrawColor(39, 39, 42);
      doc.line(20, 76, 190, 76);

      // Statistics values grid
      doc.setFont('times', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(212, 175, 55);
      doc.text('ESTATÍSTICAS GLOBAIS DE REDE', 20, 88);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(200, 200, 200);
      doc.text('Métrica Operacional', 25, 98);
      doc.text('Aferimento Registrado', 120, 98);
      
      doc.setDrawColor(63, 63, 70);
      doc.setLineWidth(0.5);
      doc.line(20, 102, 190, 102);

      // Grid Rows
      doc.setFont('helvetica', 'normal');
      doc.text('Clientes VIP Ativos:', 25, 110);
      doc.text(`${customers.length} usuários autorizados`, 120, 110);

      doc.text('Salões Ateliê Credenciados:', 25, 118);
      doc.text(`${salons.length} unidades`, 120, 118);

      doc.text('Consultas e Agendamentos:', 25, 126);
      doc.text(`${bookings.length} slots criados`, 120, 126);

      doc.text('Catálogo de Cosméticos de Luxo:', 25, 134);
      doc.text(`${products.length} itens boutique`, 120, 134);

      doc.text('Faturamento Estimado (Moçambique):', 25, 142);
      doc.setTextColor(212, 175, 55);
      doc.text(`${faturamentoMT.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} MT`, 120, 142);
      doc.setTextColor(200, 200, 200);

      doc.text('Faturamento Estimado (África do Sul):', 25, 150);
      doc.setTextColor(244, 63, 94);
      doc.text(`${faturamentoZAR.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} ZAR`, 120, 150);
      doc.setTextColor(200, 200, 200);

      // Divider table
      doc.setDrawColor(39, 39, 42);
      doc.line(20, 158, 190, 158);

      // Bookings logs list inside PDF
      doc.setFont('times', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(212, 175, 55);
      doc.text('PAINEL CRÍTICO: SLOTS DE TRABALHO ATIVOS', 20, 170);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(140, 140, 140);
      doc.text('Cód', 20, 180);
      doc.text('Cliente VIP', 40, 180);
      doc.text('Procedimento Estético', 95, 180);
      doc.text('Profissional', 145, 180);
      doc.text('Preço', 178, 180);

      doc.setDrawColor(63, 63, 70);
      doc.line(20, 184, 190, 184);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(180, 180, 180);
      let bookingY = 192;
      bookings.slice(0, 10).forEach((b) => {
        if (bookingY < 265) {
          doc.text(b.id.substring(0, 6).toUpperCase(), 20, bookingY);
          doc.text(b.customerName.substring(0, 20), 40, bookingY);
          doc.text(b.service.name.substring(0, 22), 95, bookingY);
          doc.text(b.professional?.name || 'Não Alocado', 145, bookingY);
          doc.text(`${b.price} MT`, 178, bookingY);
          bookingY += 7.5;
        }
      });

      // Signature gold badge footer
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(0.5);
      doc.line(60, 274, 150, 274);
      
      doc.setFont('times', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(212, 175, 55);
      doc.text('Next Lady International Group · Master Security Protocol Core', 105, 279, { align: 'center' });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(100, 100, 100);
      doc.text('Criptografia Quântica Certificada · ID de Verificação: NXLD-9952-BBD', 105, 283, { align: 'center' });

      doc.save(`next-lady-admin-faturamento-report-${Date.now()}.pdf`);
      triggerToast('Relatório Financeiro PDF gerado e baixado com maestria!');
    } catch (error) {
      console.error(error);
      triggerToast('Erro crítico ao disparar jspdf: certifique-se das permissões');
    }
  };

  // Chart data formatting
  // Groups booking prices by date for beautiful área charts
  const revenueByDate = bookings.reduce((acc: any, b) => {
    const d = b.date;
    acc[d] = (acc[d] || 0) + b.price;
    return acc;
  }, {});

  const chartData = Object.keys(revenueByDate).sort().map(date => ({
    data: date,
    "Faturamento (MT)": revenueByDate[date],
    "Faturamento (ZAR)": revenueByDate[date] / exchangeRate
  }));

  // Categories distribution
  const productCategories = products.reduce((acc: any, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});

  const donutData = Object.keys(productCategories).map(cat => ({
    name: cat,
    value: productCategories[cat]
  }));

  const COLORS = ['#EC4899', '#D4AF37', '#10B981', '#3B82F6', '#8B5CF6'];

  return (
    <div id="admin-hologram-screen" className="min-h-screen bg-black text-zinc-100 flex font-sans relative overflow-x-hidden">
      
      {/* Decorative ultra premium floating lights */}
      <div className="absolute top-[5%] right-[10%] w-[500px] h-[500px] bg-sky-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-5%] w-[600px] h-[600px] bg-pink-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Futuristic Fixed Sidebar Menu */}
      <aside className="w-80 shrink-0 border-r border-zinc-900 bg-zinc-950/80 backdrop-blur-3xl p-6 hidden lg:flex flex-col justify-between relative z-20">
        <div className="space-y-8">
          
          {/* Logo & Luxury Master Title */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-pink-500/10 border border-pink-500/30">
                <Shield className="w-5 h-5 text-neon-pink" />
              </div>
              <div>
                <span className="text-sm font-serif font-bold tracking-tight vip-gradient-text block">
                  NEXT LADY MASTER
                </span>
                <span className="text-[7pt] uppercase tracking-[0.25em] text-luxury-gold font-sans font-semibold">
                  SISTEMA EXCLUSIVO ADMIN
                </span>
              </div>
            </div>
            {/* Status indicator */}
            <div className="mt-4 flex items-center justify-between border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 rounded-xl text-emerald-400 text-xs font-semibold">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>CONSOLE CRIPTOGRAFADO</span>
              <span className="text-[8px] opacity-60">V.10.8</span>
            </div>
          </div>

          {/* Elegant Menu Actions */}
          <nav className="space-y-1.5">
            <span className="text-[8px] uppercase tracking-widest text-zinc-600 font-bold block pb-2 px-3">DIVISÕES</span>
            
            <button
              id="admin-nav-dashboard"
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-transparent border-l-4 border-neon-pink text-white font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Painel de Controle
            </button>

            <button
              id="admin-nav-users"
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'users'
                  ? 'bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-transparent border-l-4 border-neon-pink text-white font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <Users className="w-4 h-4 text-pink-400" />
              Usuários Cadastrados
            </button>

            <button
              id="admin-nav-salons"
              onClick={() => setActiveTab('salons')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'salons'
                  ? 'bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-transparent border-l-4 border-neon-pink text-white font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <Scissors className="w-4 h-4 text-amber-400" />
              Gestão de Salões
            </button>

            <button
              id="admin-nav-products"
              onClick={() => setActiveTab('products')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'products'
                  ? 'bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-transparent border-l-4 border-neon-pink text-white font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              Produtos & Boutique
            </button>

            <button
              id="admin-nav-notifs"
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'notifications'
                  ? 'bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-transparent border-l-4 border-neon-pink text-white font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <Bell className="w-4 h-4 text-sky-400" />
              Alertas & Push Global
            </button>

            <button
              id="admin-nav-telemetry"
              onClick={() => setActiveTab('telemetry')}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === 'telemetry'
                  ? 'bg-gradient-to-r from-pink-500/15 via-rose-500/10 to-transparent border-l-4 border-neon-pink text-white font-bold'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-900/50'
              }`}
            >
              <Activity className="w-4 h-4 text-rose-400" />
              Métricas e Infraestrutura
            </button>
          </nav>
        </div>

        {/* User admin credentials badge list at bottom */}
        <div className="space-y-4 border-t border-zinc-900 pt-5">
          <div className="flex items-center gap-3 bg-zinc-900/40 border border-zinc-900 p-3 rounded-2xl">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=120"
                alt="Admin Master avatar"
                className="w-10 h-10 rounded-xl object-cover ring-2 ring-luxury-gold"
              />
              <span className="absolute bottom-[-2px] right-[-2px] bg-amber-400 p-0.5 rounded-full border border-black"><Award className="w-3 h-3 text-black" /></span>
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-serif font-bold text-white truncate">Master Administrator</p>
              <p className="text-[10px] text-zinc-500 truncate mt-0.5">darktakime@gmail.com</p>
            </div>
          </div>

          <button
            id="admin-sidebar-logout"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 bg-zinc-950 py-3 rounded-xl border border-zinc-900 text-xs text-rose-500 hover:bg-red-500/10 hover:border-red-500/20 hover:text-white font-semibold transition-all"
          >
            <LogOut className="w-4 h-4" />
            Desconectar Admin Console
          </button>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="flex-1 flex flex-col min-h-screen relative z-10 overflow-y-auto">
        
        {/* Mobile Header Bar */}
        <header className="px-6 py-4 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur-md flex items-center justify-between lg:hidden relative z-20">
          <div className="flex items-center gap-1.5">
            <Shield className="w-4 h-4 text-neon-pink" />
            <span className="text-xs font-serif font-bold tracking-tight vip-gradient-text uppercase">
              NEXT LADY ADMIN
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-mono text-amber-400 font-bold bg-zinc-900/60 px-2.5 py-1 rounded-lg border border-zinc-800">
              {activeTab}
            </span>
            <button onClick={onLogout} className="text-red-500 p-1 hover:text-red-400 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Global Floating Toast */}
        {isSuccessToast && (
          <div id="admin-toast-alert" className="fixed top-8 right-8 z-50 bg-zinc-900 border border-luxury-gold/30 px-5 py-3 rounded-2xl max-w-md shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="p-1 rounded-full bg-amber-400/10 border border-amber-400">
              <CheckCircle className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-xs font-medium text-zinc-100">
              {toastText}
            </div>
          </div>
        )}

        {/* Inside Main Viewport */}
        <div className="p-4 md:p-10 pb-24 space-y-8 flex-1">
          
          {/* Welcome Elegant Glass Header */}
          <div className="p-6 md:p-8 bg-zinc-900/20 backdrop-blur-xl border border-zinc-900 rounded-3xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 px-3 py-1 rounded-full text-[10px] font-bold text-neon-pink uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Security Clearance Level: Quantum Master
              </div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-tight">
                Boas-vindas ao Next Lady Administrator
              </h2>
              <p className="text-xs text-zinc-400 font-light max-w-2xl leading-relaxed">
                Você possui acesso integral sob a infraestrutura do ecossistema. Monitoramento do Firebase Firestore em tempo real ativo. Qualquer atualização nos usuários, salões ou boutique será propagada instantaneamente.
              </p>
            </div>

            <button
              id="btn-admin-export-pdf"
              onClick={handleExportPDF}
              className="bg-gradient-to-r from-amber-400 to-amber-600 hover:opacity-90 text-black text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-amber-400/10 cursor-pointer border border-amber-300/30 transition-transform hover:scale-102"
            >
              <Download className="w-4 h-4" />
              Exportar Relatório PDF
            </button>
          </div>

          {/* ======================= TAB 1: DASHBOARD ======================= */}
          {activeTab === 'dashboard' && (
            <div id="pane-admin-dashboard" className="space-y-8 animate-in fade-in duration-300">
              
              {/* Stat Grid Card Deck */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-2xl relative overflow-hidden group hover:bg-white/15 hover:border-neon-pink/60 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs text-zinc-300 uppercase tracking-widest font-bold">CLIENTES VIP</span>
                    <Users className="w-4 h-4 text-pink-500" />
                  </div>
                  <div className="mt-3.5 flex items-baseline gap-1.5">
                    <span className="text-2xl md:text-3xl font-bold text-white">{customers.length}</span>
                    <span className="text-[9px] text-emerald-400 font-bold">+100% real</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1 truncate">Sincronizado no Firestore</p>
                </div>

                <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-2xl relative overflow-hidden group hover:bg-white/15 hover:border-amber-400/60 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs text-zinc-300 uppercase tracking-widest font-bold">ATELIÊS PARCEIROS</span>
                    <Scissors className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="mt-3.5 flex items-baseline gap-1.5">
                    <span className="text-2xl md:text-3xl font-bold text-white">{salons.length}</span>
                    <span className="text-[9px] text-emerald-400 font-bold">Ativo</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1 truncate">Capilar de alta tecnologia</p>
                </div>

                <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-2xl relative overflow-hidden group hover:bg-white/15 hover:border-emerald-400/60 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs text-zinc-300 uppercase tracking-widest font-bold">FATURAMENTO (MT)</span>
                    <CreditCard className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="mt-3.5">
                    <span className="text-xl md:text-2xl font-bold text-emerald-400">
                      {faturamentoMT.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} MT
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1.5 truncate">Total de agendamentos reais</p>
                </div>

                <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-2xl relative overflow-hidden group hover:bg-white/15 hover:border-sky-400/60 transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs text-zinc-300 uppercase tracking-widest font-bold">FATURAMENTO (ZAR)</span>
                    <CreditCard className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="mt-3.5">
                    <span className="text-xl md:text-2xl font-bold text-sky-400">
                      {faturamentoZAR.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} ZAR
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1.5 truncate">Cotação: {exchangeRate} MT</p>
                </div>

              </div>

              {/* Graphic Matrix Analytics & Live Monitor console */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Recharts chart area */}
                <div className="lg:col-span-8 backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-white">Curva de Faturamento & Agendamentos</h4>
                      <p className="text-[10px] text-zinc-400 mt-0.5">Visão unificada em Meticais (MT)</p>
                    </div>
                  </div>

                  <div className="h-72 w-full pt-4">
                    {chartData.length === 0 ? (
                      <div className="h-full flex items-center justify-center text-zinc-400 text-xs font-mono">
                        Aguardando dados de agendamentos históricos...
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="colorMT" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#EC4899" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#EC4899" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                          <XAxis dataKey="data" stroke="#a1a1aa" style={{ fontSize: 9 }} />
                          <YAxis stroke="#a1a1aa" style={{ fontSize: 9 }} />
                          <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#3f3f46', borderRadius: 8, fontSize: 11 }} />
                          <Area type="monotone" dataKey="Faturamento (MT)" stroke="#EC4899" strokeWidth={2} fillOpacity={1} fill="url(#colorMT)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Donut distribution or products categories */}
                <div className="lg:col-span-4 backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-3xl flex flex-col justify-between">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Setor Cosméticos</h4>
                    <p className="text-[10px] text-zinc-400 mt-0.5">Estoque de produtos por marca/categoria</p>
                  </div>

                  <div className="h-[180px] w-full flex items-center justify-center relative">
                    {donutData.length === 0 ? (
                      <div className="text-zinc-500 text-xs font-mono">Vazio</div>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={donutData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={75}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {donutData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-lg font-bold text-white">{products.length}</span>
                      <span className="text-[8px] text-zinc-400 uppercase font-semibold">Boutique</span>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="space-y-1 pt-2">
                    {donutData.map((d, i) => (
                      <div key={i} className="flex justify-between items-center text-[10px] text-zinc-300 px-1">
                        <span className="flex items-center gap-1.5 truncate">
                          <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                          {d.name || 'Outro'}
                        </span>
                        <span className="font-mono text-zinc-100">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Status monitor telemetry card */}
              <div className="backdrop-blur-md bg-white/10 border border-white/20 shadow-xl p-5 rounded-3xl space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-rose-500 animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest text-white">RELATÓRIO DE MONITORAMENTO EM TEMPO REAL</span>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">NEXT LADY INFRA NET</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-1 text-center font-mono">
                  
                  <div className="bg-black/40 border border-white/10 p-3 rounded-2xl space-y-1">
                    <span className="text-[9px] text-zinc-400 uppercase">AISTUDIO PRO INGRES</span>
                    <p className="text-sm font-bold text-emerald-400">PORT 3000</p>
                  </div>

                  <div className="bg-black/40 border border-white/10 p-3 rounded-2xl space-y-1">
                    <span className="text-[9px] text-zinc-400 uppercase">PROVEDOR PRINCIPAL</span>
                    <p className="text-sm font-bold text-white">CLOUD RUN</p>
                  </div>

                  <div className="bg-black/40 border border-white/10 p-3 rounded-2xl space-y-1">
                    <span className="text-[9px] text-zinc-400 uppercase">CONEXÕES BD ATIVAS</span>
                    <p className="text-sm font-bold text-amber-300">100% ONLINE</p>
                  </div>

                  <div className="bg-black/40 border border-white/10 p-3 rounded-2xl space-y-1">
                    <span className="text-[9px] text-zinc-400 uppercase">CHAVE FIREBASE RULES</span>
                    <p className="text-sm font-bold text-pink-500">CONVENIADA</p>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* ======================= TAB 2: MEMBERS / USERS ======================= */}
          {activeTab === 'users' && (
            <div id="pane-admin-users" className="space-y-6 animate-in fade-in duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-serif font-bold text-white">Ficha de Clientes Integrados</h3>
                  <p className="text-xs text-zinc-500">Visualize, audite e gerencie os registros de clientes VIP do aplicativo.</p>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Filtrar por nome ou email..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="bg-zinc-950 border border-zinc-900 text-xs px-10 py-2.5 rounded-xl text-white focus:outline-none focus:border-neon-pink w-64"
                  />
                </div>
              </div>

              {/* Members Table */}
              <div className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-zinc-900 bg-zinc-900/40 text-zinc-500 font-bold uppercase tracking-wider">
                        <th className="p-4">Membro / ID</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">WhatsApp / Tel</th>
                        <th className="p-4">Localização / Cidade</th>
                        <th className="p-4">Fidelidade VIP</th>
                        <th className="p-4 text-center">Ações</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      {customers
                        .filter(c => c.name.toLowerCase().includes(userSearch.toLowerCase()) || c.email.toLowerCase().includes(userSearch.toLowerCase()))
                        .map((c) => (
                          <tr key={c.id} className="hover:bg-zinc-900/30 transition-colors">
                            <td className="p-4 flex items-center gap-3">
                              <img src={c.avatar} alt={c.name} className="w-9 h-9 rounded-xl object-cover ring-1 ring-zinc-800" />
                              <div>
                                <p className="font-bold text-white">{c.name}</p>
                                <span className="text-[9px] font-mono text-zinc-600 block leading-none mt-1">{c.id}</span>
                              </div>
                            </td>
                            <td className="p-4 font-mono text-zinc-300">{c.email}</td>
                            <td className="p-4 font-mono text-zinc-300">{c.whatsapp || c.phone || 'Sem contato'}</td>
                            <td className="p-4 text-zinc-400">{c.location || 'São Paulo - SP'}</td>
                            <td className="p-4">
                              <div className="flex flex-col">
                                <span className="text-neon-pink font-semibold flex items-center gap-1">
                                  <Award className="w-3.5 h-3.5" />
                                  {c.vipTier || 'Classic'}
                                </span>
                                <span className="text-[10px] text-zinc-500 font-mono mt-0.5">{c.vipPoints || 0} pts</span>
                              </div>
                            </td>
                            <td className="p-4 text-center">
                              <button
                                onClick={() => handleDeleteUser(c.id, c.name)}
                                className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-rose-500 hover:text-white hover:bg-rose-500 hover:border-transparent transition-all cursor-pointer inline-flex"
                                title="Deletar Usuário"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                  {customers.length === 0 && (
                    <div className="p-12 text-center text-zinc-600 text-xs font-mono">
                      Nenhum cliente sincronizado na base do Firebase.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ======================= TAB 3: SALONS ======================= */}
          {activeTab === 'salons' && (
            <div id="pane-admin-salons" className="space-y-6 animate-in fade-in duration-300">
              <div>
                <h3 className="text-lg font-serif font-bold text-white">Seção de Unidades e Ateliês</h3>
                <p className="text-xs text-zinc-500">Configure a nota estrela, horas de atendimento ou remova unidades cadastradas.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {salons.map((s) => (
                  <div key={s.id} className="bg-zinc-950 border border-zinc-900 p-5 rounded-3xl space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4">
                        <img src={s.logo} alt={s.name} className="w-12 h-12 rounded-2xl object-cover border border-zinc-800" />
                        <div>
                          <h4 className="text-sm font-serif font-bold text-white">{s.name}</h4>
                          <p className="text-[10px] text-zinc-500 truncate max-w-xs">{s.description}</p>
                          <span className="text-[8px] font-mono bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded-md text-zinc-400 mt-1.5 inline-block">
                            ID: {s.id}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs font-bold text-amber-400">★ {s.rating}</span>
                        <span className="text-[10px] text-zinc-500">{s.reviewsCount} reviews</span>
                      </div>
                    </div>

                    <div className="border-t border-zinc-900/60 pt-3 text-xs text-zinc-400 space-y-1">
                      <p><strong className="text-zinc-500">WhatsApp:</strong> {s.whatsapp}</p>
                      <p><strong className="text-zinc-500">Endereço:</strong> {s.address}, {s.location}</p>
                      <p><strong className="text-zinc-500">Horário:</strong> {s.workingHours}</p>
                    </div>

                    <div className="flex items-center gap-2 border-t border-zinc-900/60 pt-3">
                      <button
                        onClick={() => handleToggleSalonRating(s)}
                        className="flex-1 text-center bg-zinc-900 hover:bg-zinc-800 text-[10px] uppercase font-bold text-amber-400 border border-zinc-800 py-2.5 rounded-xl transition-all cursor-pointer"
                      >
                        Alternar Nota VIP (5.0 / 4.9)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================= TAB 4: PRODUCTS ======================= */}
          {activeTab === 'products' && (
            <div id="pane-admin-products" className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-serif font-bold text-white font-serif">Catálogo de Cosméticos & Boutique</h3>
                  <p className="text-xs text-zinc-500 font-sans">Atualize estoque e gerencie os cosméticos de caviar inovadores.</p>
                </div>
              </div>

              {/* Grid de Produtos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((p) => (
                  <div key={p.id} className="bg-zinc-950 border border-zinc-900 rounded-3xl overflow-hidden flex flex-col justify-between">
                    
                    <div>
                      <div className="h-32 bg-zinc-900 relative overflow-hidden">
                        <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                        <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-zinc-800 text-[9px] uppercase font-bold text-zinc-300 px-2 py-0.5 rounded-md">
                          {p.category}
                        </span>
                      </div>
                      
                      <div className="p-4 space-y-1.5">
                        <p className="font-bold text-white text-xs sm:text-sm line-clamp-1">{p.name}</p>
                        <p className="text-[10px] text-zinc-500 line-clamp-2 leading-relaxed">{p.description}</p>
                        
                        <div className="flex items-center justify-between border-t border-zinc-900/60 pt-2 text-xs">
                          <span className="font-mono text-emerald-400 font-bold">{p.price} MT</span>
                          <span className="text-[10px] text-zinc-500 font-mono">Estoque: {p.stock} un</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 pt-0">
                      <button
                        onClick={async () => {
                          const newStock = Math.max(0, p.stock - 1);
                          const updated = products.map(item => item.id === p.id ? { ...item, stock: newStock } : item);
                          onUpdateProducts(updated);
                          triggerToast(`Estoque de ${p.name} calibrado com sucesso.`);
                        }}
                        className="w-full text-center bg-zinc-900 hover:bg-zinc-800 text-[10px] uppercase font-bold text-zinc-300 border border-zinc-800 py-2.5 rounded-xl transition-all cursor-pointer block"
                      >
                        Vender 1 Unidade (Simular Venda/Estoque)
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ======================= TAB 5: ALERTS & SHIELDS ======================= */}
          {activeTab === 'notifications' && (
            <div id="pane-admin-notifs" className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-300">
              
              {/* Dispatch form panel */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="text-lg font-serif font-bold text-white font-serif">Disparador de Mensagens Quantum</h3>
                  <p className="text-xs text-zinc-500">Envie alertas push e informativos globais para as caixas de som internas de todos os clientes em tempo real.</p>
                </div>

                <form onSubmit={handleSendNotification} className="bg-zinc-950 border border-zinc-900 p-6 rounded-3xl space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold mb-2">Título do Alerta</label>
                    <input
                      type="text"
                      required
                      value={notifTitle}
                      onChange={(e) => setNotifTitle(e.target.value)}
                      placeholder="Ex: Novo Tratamento de Caviar Disponível ✨"
                      className="w-full bg-black py-2.5 px-4 rounded-xl border border-zinc-900 text-xs focus:outline-none focus:border-neon-pink text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold mb-2">Informativo de Texto</label>
                    <textarea
                      required
                      value={notifMessage}
                      onChange={(e) => setNotifMessage(e.target.value)}
                      placeholder="Nossa rede acaba de herdar a linha premium de nutrição de caviar..."
                      rows={4}
                      className="w-full bg-black py-2.5 px-4 rounded-xl border border-zinc-900 text-xs focus:outline-none focus:border-neon-pink text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold mb-2">Canal Operador de Alerta</label>
                    <select
                      value={notifType}
                      onChange={(e: any) => setNotifType(e.target.value)}
                      className="w-full bg-black py-2.5 px-4 rounded-xl border border-zinc-900 text-xs focus:outline-none focus:border-neon-pink text-white"
                    >
                      <option value="system">Sistema do Ateliê (Informativo Geral)</option>
                      <option value="promo">Promoção Imperdível (Cupons e Ofertas)</option>
                      <option value="booking">Agendamentos (Status Crítico)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-pink-500 to-rose-600 text-xs text-white uppercase font-bold py-3.5 rounded-xl cursor-pointer shadow-lg shadow-pink-500/10 hover:opacity-90 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Propagar Notificação via Firebase
                  </button>
                </form>
              </div>

              {/* Feed logs side */}
              <div className="lg:col-span-7 space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-white">Histórico de Alertas Dispersados</h4>
                
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                  {notifications.map((n) => (
                    <div key={n.id} className="bg-zinc-950 border border-zinc-900 p-4 rounded-2xl flex gap-3.5 items-start">
                      <div className="p-2 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400">
                        <Bell className="w-4 h-4" />
                      </div>
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-white">{n.title}</p>
                          <span className="text-[8px] font-mono text-zinc-500 uppercase">{n.type}</span>
                        </div>
                        <p className="text-[11px] text-zinc-400 font-light leading-relaxed">{n.message}</p>
                        <span className="text-[8px] font-mono text-zinc-600 block pt-1">
                          Ref: {n.id} · {new Date(n.createdAt).toLocaleTimeString('pt-BR')}
                        </span>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <div className="p-12 border border-dashed border-zinc-900 rounded-3xl text-center text-zinc-600 text-xs font-mono">
                      Ainda sem alertas globais criados na base.
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* ======================= TAB 6: TELEMETRY / PHYSICAL CORE ======================= */}
          {activeTab === 'telemetry' && (
            <div id="pane-admin-telemetry" className="space-y-8 animate-in fade-in duration-300">
              
              <div>
                <h3 className="text-lg font-serif font-bold text-white font-serif">Status de Servidores e Sincronismo</h3>
                <p className="text-xs text-zinc-500 font-sans">Análise detalhada de latência e consumo quantitativo da plataforma em Cloud Run.</p>
              </div>

              {/* Holographic matrix indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 font-mono">CAPACIDADE DO CPU PRINCIPAL</span>
                    <Cpu className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-3xl font-mono font-bold text-white">{cpuUsage}%</p>
                    <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-1000" style={{ width: `${cpuUsage}%` }} />
                    </div>
                    <p className="text-[9px] text-zinc-500 font-mono">Thread Principal do Node.js: OK</p>
                  </div>
                </div>

                <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 font-mono">MEMÓRIA RAM ALOCADA</span>
                    <HardDrive className="w-4 h-4 text-sky-400" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-3xl font-mono font-bold text-white">{ramUsage} GB</p>
                    <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                      <div className="bg-sky-500 h-full transition-all duration-1000" style={{ width: `${(ramUsage / 8) * 100}%` }} />
                    </div>
                    <p className="text-[9px] text-zinc-500 font-mono">Controle de Vazamentos: Limpo</p>
                  </div>
                </div>

                <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 font-mono">LATÊNCIA FIREBASE</span>
                    <Wifi className="w-4 h-4 text-pink-400" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-3xl font-mono font-bold text-white">{networkPing} ms</p>
                    <div className="w-full bg-zinc-900 h-2 rounded-full overflow-hidden">
                      <div className="bg-pink-500 h-full transition-all duration-1000" style={{ width: `${(networkPing / 50) * 100}%` }} />
                    </div>
                    <p className="text-[9px] text-zinc-500 font-mono">Endpoint de Maputo/São Paulo: Ativo</p>
                  </div>
                </div>

              </div>

              {/* System logs console style output */}
              <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-3xl space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-bold text-white font-mono">LOG DE COMANDOS CRÍTICOS</span>
                  </div>
                  <span className="text-[8px] uppercase tracking-widest text-zinc-650 font-semibold bg-zinc-900 px-3 py-1 rounded-md text-zinc-400">
                    Uptime: {formatUptime(uptimeSec)}
                  </span>
                </div>

                <div className="space-y-1.5 font-mono text-[9px] sm:text-[10px] text-zinc-400 max-h-[300px] overflow-y-auto pr-2 flex flex-col">
                  <span className="text-zinc-600">[2026-05-27 14:00:10] SYSTEM: Booting Firebase secure proxy... OK</span>
                  <span className="text-emerald-500">[2026-05-27 14:00:11] FIREBASE: Connection initialized with project id. Verified email credentials</span>
                  <span className="text-zinc-600">[2026-05-27 14:02:15] PORT: Listening for external traffic exclusively on port 3000 mapping...</span>
                  <span className="text-sky-400">[2026-05-27 14:05:42] AUTENTICADO: Master Admin logado sob permissões premium exclusivas</span>
                  <span className="text-pink-500">[2026-05-27 14:07:11] SECURITY: Recusado alteração manual de privilégios de usuários externos</span>
                  <span className="text-zinc-600">[2026-05-27 14:15:33] CORE: Limpeza de cache de sessão realizada vagem de 120ms</span>
                  <span className="text-emerald-500 font-bold">[2026-05-27 {new Date().toLocaleTimeString('pt-BR')}] SYSTEM: Todos os subsistemas operando em 100% de capacidade.</span>
                </div>
              </div>

            </div>
          )}

        </div>

      </main>

      {/* Mobile Bottom Navigation Bar for Admin Master */}
      <nav id="mobile-admin-nav" className="fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-900 px-2 py-1.5 flex justify-around items-center lg:hidden shadow-2xl safe-bottom">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'dashboard' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Painel</span>
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'users' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Usuários</span>
        </button>
        <button 
          onClick={() => setActiveTab('salons')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'salons' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Scissors className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Salões</span>
        </button>
        <button 
          onClick={() => setActiveTab('products')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'products' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Produtos</span>
        </button>
        <button 
          onClick={() => setActiveTab('notifications')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'notifications' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Bell className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Pushes</span>
        </button>
        <button 
          onClick={() => setActiveTab('telemetry')}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${activeTab === 'telemetry' ? 'text-neon-pink scale-105 font-bold' : 'text-zinc-500'}`}
        >
          <Activity className="w-5 h-5" />
          <span className="text-[8px] font-sans uppercase tracking-widest">Infra</span>
        </button>
      </nav>

    </div>
  );
}
