import React, { useState, useEffect } from 'react';
import { Download, X, Share, Smartphone, Sparkles, Crown, ArrowUp, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [showIOSInstructions, setShowIOSInstructions] = useState(false);
  const [isAlreadyInstalled, setIsAlreadyInstalled] = useState(false);

  // Check user environment
  useEffect(() => {
    // 1. Detect if already running in standalone mode (installed)
    const isStandalone = 
      window.matchMedia('(display-mode: standalone)').matches || 
      (navigator as any).standalone === true;
    
    if (isStandalone) {
      setIsAlreadyInstalled(true);
      return;
    }

    // 2. Listen for native Android/Chrome installer prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Delay prompt appearance slightly for premium user experience
      const dismissed = localStorage.getItem('nl_pwa_dismissed');
      if (dismissed !== 'true') {
        setTimeout(() => {
          setIsVisible(true);
        }, 3000);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // 3. Simulated/iOS elegant prompt trigger
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    const dismissed = localStorage.getItem('nl_pwa_dismissed');
    
    if (isIOSDevice && !isStandalone && dismissed !== 'true') {
      setTimeout(() => {
        setIsVisible(true);
      }, 4000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      // Trigger native Chrome/Android install dialog
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`[PWA] Install prompt outcome: ${outcome}`);
      setDeferredPrompt(null);
      setIsVisible(false);
    } else {
      // Fallback or iOS: Show gorgeous step-by-step guide
      const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
      if (isIOSDevice) {
        setShowIOSInstructions(true);
      } else {
        // Universal fallback instructions for other browsers
        alert('Para instalar o Next Lady, acesse as opções do seu navegador (três pontinhos no canto superior/inferior) e selecione "Instalar aplicativo" ou "Instalar na tela de início".');
        setIsVisible(false);
      }
    }
  };

  const handleDismiss = () => {
    setIsVisible(false);
    setShowIOSInstructions(false);
    // Remember dismissal for 1 day to respect user choice without being intrusive
    localStorage.setItem('nl_pwa_dismissed', 'true');
  };

  const handleForceShow = () => {
    // Hidden mechanism/manual launcher support if required
    setIsVisible(true);
  };

  if (isAlreadyInstalled) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <div id="pwa-installer-container" className="fixed inset-x-0 bottom-0 z-[10000] p-4 sm:p-6 flex justify-center items-end pointer-events-none">
          <motion.div
            id="pwa-installer-card"
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="w-full max-w-md bg-zinc-950/95 border border-zinc-800/85 rounded-3xl p-5 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(255,0,127,0.15)] backdrop-blur-xl pointer-events-auto overflow-hidden relative"
          >
            {/* Glowing premium border light on top */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-neon-pink to-transparent" />
            
            {/* Floating delicate background mesh */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-neon-pink/10 rounded-full blur-2xl pointer-events-none" />

            {!showIOSInstructions ? (
              // Main Invitation Layout
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-luxury-gold/20 flex items-center justify-center relative overflow-hidden shrink-0 shadow-[0_0_12px_rgba(255,0,127,0.2)]">
                      <img 
                        src="/icon.svg" 
                        alt="Next Lady Logo" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to inline SVG representation if file not ready
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      <Crown className="w-6 h-6 text-luxury-gold absolute animate-pulse" />
                    </div>
                    <div>
                      <span className="text-[9px] uppercase tracking-[0.2em] text-luxury-gold font-bold flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-neon-pink" /> 
                        Aplicativo Instalável
                      </span>
                      <h3 className="text-sm font-serif font-bold text-white tracking-wide mt-0.5">
                        Adicionar Next Lady à tela inicial?
                      </h3>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        Acesse instantaneamente sem barra de navegador, com abertura ultra veloz.
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={handleDismiss}
                    className="p-1 rounded-full text-zinc-500 hover:text-white hover:bg-zinc-900/60 transition-all ml-2"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={handleDismiss}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold text-zinc-400 hover:text-white bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800/40 transition-all select-none cursor-pointer"
                  >
                    Agora Não
                  </button>
                  <button
                    onClick={handleInstallClick}
                    className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-neon-pink to-rose-600 hover:opacity-95 text-white shadow-lg shadow-neon-pink/10 transition-all flex items-center justify-center gap-1.5 box-glow-pink select-none cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Instalar App
                  </button>
                </div>
              </div>
            ) : (
              // Apple iOS Specific Guideline Layout
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-neon-pink" />
                    <h3 className="text-sm font-serif font-bold text-white">
                      Instalar no iPhone / iPad
                    </h3>
                  </div>
                  <button 
                    onClick={handleDismiss}
                    className="p-1 rounded-full text-zinc-500 hover:text-white hover:bg-zinc-900/60 transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed">
                  O Safari no iOS não permite instalação automática de aplicativos de forma nativa. Siga estes simples passos:
                </p>

                <div className="bg-zinc-900/40 border border-zinc-800/40 rounded-2xl p-4.5 space-y-3.5">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-neon-pink/15 text-neon-pink flex items-center justify-center text-xs font-bold">1</span>
                    <p className="text-xs text-zinc-300">
                      Toque no botão de <strong className="text-white">Compartilhar</strong> <Share className="w-4 h-4 text-sky-400 inline mx-0.5 pb-0.5" /> na barra de navegação inferior do Safari.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-neon-pink/15 text-neon-pink flex items-center justify-center text-xs font-bold">2</span>
                    <p className="text-xs text-zinc-300">
                      Desça o menu e toque em <strong className="text-white">Adicionar à Tela de Início</strong> <Plus className="w-3.5 h-3.5 text-zinc-200 bg-zinc-800 rounded p-0.5 inline mx-0.5" />.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-neon-pink/15 text-neon-pink flex items-center justify-center text-xs font-bold">3</span>
                    <p className="text-xs text-zinc-300">
                      Selecione <strong className="text-white">Adicionar</strong> no canto superior direito do seu smartphone.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-zinc-400 font-mono tracking-tighter flex items-center gap-1 animate-pulse">
                    <ArrowUp className="w-3.5 h-3.5 text-luxury-gold" /> Toque no Safari e adicione
                  </span>
                  <button
                    onClick={handleDismiss}
                    className="py-1.5 px-4 rounded-lg text-xs font-bold bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/50 text-zinc-200 transition-all cursor-pointer"
                  >
                    Entendido
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
