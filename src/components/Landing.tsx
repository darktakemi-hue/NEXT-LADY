/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Customer, Salon } from '../types';
import { Sparkles, Heart, Crown, ChevronRight, Lock, Mail, Phone, MapPin, Scissors, Info, Shield } from 'lucide-react';
import landingCover from '../assets/images/landing_cover_1779893695659.png';

interface LandingProps {
  onLoginCustomer: (customer: Customer) => void;
  onLoginSalon: (salon: Salon) => void;
  onLoginAdmin: (email: string) => void;
  salons: Salon[];
}

export default function Landing({ onLoginCustomer, onLoginSalon, onLoginAdmin, salons }: LandingProps) {
  const [activeTab, setActiveTab] = useState<'client' | 'salon'>('client');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  // Forms states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [location, setLocation] = useState('');
  const [avatar, setAvatar] = useState('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200');

  // Salon specific fields
  const [salonDesc, setSalonDesc] = useState('');
  const [salonHours, setSalonHours] = useState('');
  const [salonAddress, setSalonAddress] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const handleDemoClientLogin = () => {
    // Logging in as a predefined high-society client
    const demoUser: Customer = {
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
    };
    onLoginCustomer(demoUser);
  };

  const handleDemoSalonLogin = () => {
    onLoginSalon(salons[0]); // Logs in as Next Lady Concept
  };

  const handleSubmitLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMessage('Por favor, preencha todos os campos!');
      return;
    }

    const lowerEmail = email.trim().toLowerCase();
    if (lowerEmail === 'darktakime@gmail.com' || lowerEmail === 'darktakemi@gmail.com') {
      onLoginAdmin(lowerEmail);
      setIsLoginModalOpen(false);
      return;
    }

    if (activeTab === 'client') {
      const newCustomer: Customer = {
        id: `cust-${Date.now()}`,
        name: email.split('@')[0].toUpperCase(),
        whatsapp: '5511988887777',
        phone: '(11) 98888-7777',
        email: email,
        location: 'São Paulo - SP',
        avatar: avatar,
        vipPoints: 100,
        vipTier: 'Classic',
        favorites: []
      };
      onLoginCustomer(newCustomer);
    } else {
      const newSalon: Salon = {
        id: `salon-${Date.now()}`,
        name: email.split('@')[0] + ' Concept',
        description: 'Um novo espaço premium associado à rede Next Lady.',
        whatsapp: '5511977776666',
        phone: '(11) 97777-6666',
        email: email,
        address: 'Bairro Nobre, 100',
        location: 'São Paulo - SP',
        workingHours: 'Terça a Sábado - 10:00 às 19:00',
        logo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200',
        coverBanner: landingCover,
        rating: 5.0,
        reviewsCount: 1
      };
      onLoginSalon(newSalon);
    }
    setIsLoginModalOpen(false);
  };

  const handleSubmitRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setErrorMessage('Nome, Email e Senha são obrigatórios!');
      return;
    }

    const lowerEmail = email.trim().toLowerCase();
    if (lowerEmail === 'darktakime@gmail.com' || lowerEmail === 'darktakemi@gmail.com') {
      onLoginAdmin(lowerEmail);
      setIsRegisterModalOpen(false);
      return;
    }

    if (activeTab === 'client') {
      const newCustomer: Customer = {
        id: `cust-${Date.now()}`,
        name,
        whatsapp: whatsapp || '55' + phone.replace(/[^\d]/g, ''),
        phone,
        email,
        location: location || 'São Paulo - SP',
        avatar,
        vipPoints: 100,
        vipTier: 'Classic',
        favorites: []
      };
      onLoginCustomer(newCustomer);
    } else {
      const newSalon: Salon = {
        id: `salon-${Date.now()}`,
        name,
        description: salonDesc || 'Salão elegante focado em elevar o brilho feminino de cada rainha.',
        whatsapp: whatsapp || '55' + phone.replace(/[^\d]/g, ''),
        phone,
        email,
        address: salonAddress || 'Endereço Premium',
        location: location || 'São Paulo - SP',
        workingHours: salonHours || 'Terça a Sábado - 09:00 às 19:00',
        logo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200',
        coverBanner: landingCover,
        rating: 5.0,
        reviewsCount: 0
      };
      onLoginSalon(newSalon);
    }
    setIsRegisterModalOpen(false);
  };

  const AVATAR_OPTIONS = [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200',
    'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200',
  ];

  return (
    <div id="landing-screen" className="min-h-screen bg-obsidian text-zinc-100 flex flex-col relative overflow-hidden font-sans">
      
      {/* Decorative neon gradient bubbles */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Premium Ambient App Cover Background */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <img 
          src={landingCover} 
          alt="App Cover" 
          className="w-full h-full object-cover opacity-[0.25] filter brightness-75 contrast-110 select-none scale-102 transition-opacity duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/50" />
      </div>

      {/* Header Bar */}
      <header className="px-6 py-6 sm:px-12 flex justify-between items-center border-b border-zinc-900/50 relative z-10 bg-black/30 backdrop-blur-md">
        <div className="flex flex-col select-none">
          <div className="flex items-center gap-1.5">
            <Crown className="w-4 h-4 text-luxury-gold animate-pulse" />
            <span className="text-lg font-serif font-bold tracking-tight vip-gradient-text uppercase">
              NEXT LADY
            </span>
          </div>
          <span className="text-[8px] uppercase tracking-[0.25em] text-luxury-gold/80 font-sans mt-0.5 font-semibold">
            Premium Beauty Ateliê
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            id="header-btn-login"
            onClick={() => {
              setErrorMessage('');
              setIsLoginModalOpen(true);
            }}
            className="text-xs sm:text-sm font-semibold text-zinc-300 hover:text-neon-pink bg-zinc-900 hover:bg-zinc-800 transition-all border border-zinc-800 px-4 py-2 rounded-xl"
          >
            Acessar Conta
          </button>
          <button
            id="header-btn-register"
            onClick={() => {
              setErrorMessage('');
              setIsRegisterModalOpen(true);
            }}
            className="text-xs sm:text-sm font-semibold bg-gradient-to-r from-pink-500 to-rose-600 text-white px-4 py-2 rounded-xl hover:opacity-90 transition-all box-glow-pink"
          >
            Cadastrar-se
          </button>
        </div>
      </header>

      {/* Main Hero & Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left side: Branding text */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-pink-500/10 border border-pink-500/20 px-4 py-1.5 rounded-full">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="text-xs text-neon-pink font-semibold tracking-wider font-sans uppercase">
              O Futuro da Estética Feminina Premium
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight leading-tight">
            Seu salão particular de <br />
            <span className="gold-gradient-text glow-gold">Alta Costura & Luxo</span> <br />
            na palma da sua mão.
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
            Conecte-se aos salões femininos mais renomados, agende tratamentos capilares luxuosos com especialistas estelares, adquira cosméticos de caviar inovadores e controle tudo em um painel executivo incomparável.
          </p>

          {/* Luxury badges */}
          <div className="grid grid-cols-3 gap-4 border-t border-zinc-900 pt-8 max-w-2xl mx-auto lg:mx-0">
            <div className="space-y-1.5">
              <span className="text-[9pt] sm:text-xs text-zinc-500 uppercase tracking-widest font-semibold block">Loiro Perfeito</span>
              <p className="text-xs sm:text-sm text-zinc-300 font-medium">Tecnologia Molecular</p>
            </div>
            <div className="space-y-1.5 border-l border-zinc-900 pl-4">
              <span className="text-[9pt] sm:text-xs text-zinc-500 uppercase tracking-widest font-semibold block">Atendimento</span>
              <p className="text-xs sm:text-sm text-zinc-300 font-medium">VIP Exclusive Care</p>
            </div>
            <div className="space-y-1.5 border-l border-zinc-900 pl-4">
              <span className="text-[9pt] sm:text-xs text-zinc-500 uppercase tracking-widest font-semibold block">Concierge IA</span>
              <p className="text-xs sm:text-sm text-zinc-300 font-medium">Sophia 24h Disponível</p>
            </div>
          </div>
        </div>

        {/* Right side: Modern interactive card selector (MILIONARIO APP VIBES) */}
        <div className="lg:col-span-5">
          <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/80 p-6 sm:p-8 rounded-3xl shadow-2xl relative overflow-hidden box-glow-pink">
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-tr from-pink-500/10 to-transparent blur-2xl pointer-events-none" />

            <div className="space-y-6 text-center">
              <div className="inline-flex p-3 rounded-2xl bg-zinc-950 border border-zinc-800">
                <Crown className="w-8 h-8 text-amber-400" />
              </div>
              <div>
                <h3 className="text-xl font-serif text-white font-bold tracking-wide">Bem-vinda ao Next Lady</h3>
                <p className="text-xs text-zinc-400 mt-1">Selecione seu perfil de entrada para iniciar a experiência.</p>
              </div>

              {/* Enter Actions Grid */}
              <div className="space-y-4 pt-4">
                <button
                  id="btn-login-demo-client"
                  onClick={handleDemoClientLogin}
                  className="w-full bg-gradient-to-r from-neon-pink to-rose-600 hover:opacity-95 text-white font-semibold text-sm py-3 px-5 rounded-2xl transition-all duration-300 flex items-center justify-between group overflow-hidden shadow-lg shadow-neon-pink/20 box-glow-pink"
                >
                  <span className="flex items-center gap-2">
                    <Heart className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                    Entrar como Cliente
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>

                <button
                  id="btn-login-demo-salon"
                  onClick={handleDemoSalonLogin}
                  className="w-full bg-zinc-950 hover:bg-zinc-900 text-luxury-gold/90 hover:text-luxury-gold font-semibold text-sm py-3 px-5 rounded-2xl border border-luxury-gold/20 hover:border-luxury-gold/50 transition-all flex items-center justify-between group box-glow-gold"
                >
                  <span className="flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-luxury-gold" />
                    Entrar como Salão (Admin)
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </button>

                <button
                  id="btn-login-admin-master"
                  onClick={() => onLoginAdmin('darktakime@gmail.com')}
                  className="w-full bg-zinc-950 hover:bg-zinc-900 text-amber-300 font-bold text-sm py-3 px-5 rounded-2xl border border-dashed border-amber-500/40 hover:border-amber-500/90 transition-all flex items-center justify-between group box-glow-gold"
                >
                  <span className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-amber-400 animate-pulse" />
                    Acesso Exclusivo Master Admin
                  </span>
                  <ChevronRight className="w-4 h-4 text-amber-400 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-1 text-[10pt] text-zinc-500 border-t border-zinc-800/80 pt-5">
                <Info className="w-3.5 h-3.5" />
                <span>Os botões acima usam perfis simulados VIP completos.</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal: Login */}
      {isLoginModalOpen && (
        <div id="login-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-md overflow-hidden relative shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 bg-gradient-to-r from-pink-500/10 to-transparent border-b border-zinc-900 flex justify-between items-center">
              <div>
                <span className="text-[8pt] text-neon-pink uppercase tracking-widest font-semibold">Credenciais de Luxo</span>
                <h4 className="text-lg font-serif text-white font-bold">Acessar Plataforma</h4>
              </div>
              <button onClick={() => setIsLoginModalOpen(false)} className="text-zinc-500 hover:text-white font-semibold">
                Fechar
              </button>
            </div>

            {/* Profile Tab selectors inside Login */}
            <div className="flex border-b border-zinc-900 bg-zinc-900/20">
              <button
                type="button"
                onClick={() => setActiveTab('client')}
                className={`flex-1 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all ${
                  activeTab === 'client' ? 'border-neon-pink text-white bg-zinc-950' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Sou Cliente VIP
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('salon')}
                className={`flex-1 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all ${
                  activeTab === 'salon' ? 'border-amber-400 text-white bg-zinc-950' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Sou Salão Administrativo
              </button>
            </div>

            <form onSubmit={handleSubmitLogin} className="p-6 space-y-4">
              {errorMessage && <p className="text-xs text-red-500 text-center font-semibold bg-red-500/10 py-2 rounded-xl border border-red-500/20">{errorMessage}</p>}

              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold">E-mail</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-zinc-600"><Mail className="w-4 h-4Code" /></span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemplo@nextlady.com.br"
                    className="w-full bg-zinc-90 py-2.5 pl-10 pr-4 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none focus:ring-1 focus:ring-neon-pink text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs text-zinc-400 font-semibold font-sans">Senha Secreta</label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-zinc-600"><Lock className="w-4 h-4Code" /></span>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-zinc-90 py-2.5 pl-10 pr-4 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none focus:ring-1 focus:ring-neon-pink text-white"
                  />
                </div>
              </div>

              {activeTab === 'client' && (
                <div className="space-y-1 border-t border-zinc-900/60 pt-3">
                  <label className="text-xs text-zinc-400 font-semibold block mb-2">Selecione uma Foto de Perfil:</label>
                  <div className="flex gap-2">
                    {AVATAR_OPTIONS.map((av, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAvatar(av)}
                        className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${avatar === av ? 'border-neon-pink scale-110 shadow' : 'border-zinc-800 hover:border-zinc-500'}`}
                      >
                        <img src={av} alt="Avatar option" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full mt-4 bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-semibold py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-pink-500/10 border border-pink-400/20"
              >
                Acessar {activeTab === 'client' ? 'Painel Cliente' : 'Painel Salão'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Register */}
      {isRegisterModalOpen && (
        <div id="register-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-lg overflow-hidden relative shadow-2xl animate-in zoom-in-95 duration-200 my-8">
            <div className="p-6 bg-gradient-to-r from-pink-500/10 to-transparent border-b border-zinc-900 flex justify-between items-center">
              <div>
                <span className="text-[8pt] text-neon-pink uppercase tracking-widest font-semibold">Novo Registro de Ouro</span>
                <h4 className="text-lg font-serif text-white font-bold">Criar Conta na Rede</h4>
              </div>
              <button onClick={() => setIsRegisterModalOpen(false)} className="text-zinc-500 hover:text-white font-semibold">
                Fechar
              </button>
            </div>

            {/* Profile Tab selectors inside Register */}
            <div className="flex border-b border-zinc-900 bg-zinc-900/20">
              <button
                type="button"
                onClick={() => setActiveTab('client')}
                className={`flex-1 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all ${
                  activeTab === 'client' ? 'border-neon-pink text-white bg-zinc-950' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Cadastrar como Cliente
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('salon')}
                className={`flex-1 py-3 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all ${
                  activeTab === 'salon' ? 'border-amber-400 text-white bg-zinc-950' : 'border-transparent text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Cadastrar meu Salão
              </button>
            </div>

            <form onSubmit={handleSubmitRegister} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              {errorMessage && <p className="text-xs text-red-500 text-center font-semibold bg-red-500/10 py-2 rounded-xl border border-red-500/20">{errorMessage}</p>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">{activeTab === 'client' ? 'Nome Completo' : 'Nome do Salão'}</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={activeTab === 'client' ? 'Aline de Albuquerque' : 'Salão Golden Glow'}
                    className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold block">WhatsApp de Contato</label>
                  <input
                    type="text"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="Ex: 5511999999999"
                    className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Telefone Residencial</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(11) 99999-9999"
                    className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Localização / Moradia</label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="São Paulo, Jardins - SP"
                    className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">E-mail para Login</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="exemplo@servicoluxo.com"
                    className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-zinc-400 font-semibold">Senha Master</label>
                  <input
                    type="password"
                    required
                    value={password}
                    placeholder="Mínimo 6 caracteres"
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                  />
                </div>
              </div>

              {activeTab === 'salon' && (
                <div className="space-y-3.5 border-t border-zinc-900 pt-3">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-400 font-semibold">Endereço do Estabelecimento</label>
                    <input
                      type="text"
                      value={salonAddress}
                      onChange={(e) => setSalonAddress(e.target.value)}
                      placeholder="Ex: Av. Europa, 120 - Europa"
                      className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-semibold">Horário de Funcionamento</label>
                      <input
                        type="text"
                        value={salonHours}
                        onChange={(e) => setSalonHours(e.target.value)}
                        placeholder="Terça a Sábado - 09:00 às 20:00"
                        className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs text-zinc-400 font-semibold">Breve Descrição do Salão</label>
                      <input
                        type="text"
                        value={salonDesc}
                        onChange={(e) => setSalonDesc(e.target.value)}
                        placeholder="Nossa especialidade em loiros de alta costura..."
                        className="w-full bg-zinc-90 py-2 px-3 rounded-xl border border-zinc-800 text-sm focus:border-neon-pink/50 focus:outline-none text-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'client' && (
                <div className="space-y-2 border-t border-zinc-900 pt-3">
                  <label className="text-xs text-zinc-400 font-semibold block">Selecione sua Foto de Perfil VIP:</label>
                  <div className="flex gap-2">
                    {AVATAR_OPTIONS.map((av, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setAvatar(av)}
                        className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${avatar === av ? 'border-neon-pink scale-110 shadow' : 'border-zinc-800 hover:border-zinc-500'}`}
                      >
                        <img src={av} alt="Avatar selection" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-semibold py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-pink-500/10 border border-pink-400/20"
              >
                Concluir Cadastro & Acessar
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Footer copyright */}
      <footer className="py-8 text-center text-xs text-zinc-600 border-t border-zinc-950 mt-12">
        <p>© 2026 Next Lady Redes S/A. O luxo e a excelência que sua beleza merece de forma digital.</p>
        <p className="mt-1 font-mono text-[8pt]">AISTUDIO PREMIUM EXECUTED LAYER</p>
      </footer>
    </div>
  );
}
