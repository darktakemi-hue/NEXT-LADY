/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, HelpCircle } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'sophia';
  text: string;
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      sender: 'sophia',
      text: 'Olá, querida rainha! Bem-vinda ao **Next Lady**. Eu sou Sophia, sua concierge virtual de inteligência artificial estética. \n\nEstou aqui para ajudá-la a escolher nossos melhores tratamentos capilares como o *Mechas Luxe Champagne*, indicar produtos boutique ou auxiliar com seu agendamento no salão conceito. Como posso mimar você hoje? ✨',
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const SUGGESTIONS = [
    '✨ Recomendação de Mechas',
    '🧴 Óleo Elixir de Ouro',
    '📅 Como agendar horário?',
    '🎟️ Cupons de desconto ativos',
    '👑 Programa Next Lady VIP'
  ];

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsgId = `usr-${Date.now()}`;
    const newMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMsg]);
    setInputVal('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ prompt: textToSend })
      });

      if (!response.ok) {
        throw new Error('Falha ao comunicar com a concierge');
      }

      const data = await response.json();
      const sophiaMsgId = `sophia-${Date.now()}`;
      const sophiaMsg: ChatMessage = {
        id: sophiaMsgId,
        sender: 'sophia',
        text: data.text || 'Desculpe-me, rainha. Tive uma leve distração em meu camarim. Poderia repetir a pergunta?',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, sophiaMsg]);
    } catch (e) {
      console.error(e);
      // Safe fallback response
      const sophiaMsgId = `sophia-err-${Date.now()}`;
      const sophiaMsg: ChatMessage = {
        id: sophiaMsgId,
        sender: 'sophia',
        text: 'Queridíssima, ocorreu um pequeno desajuste em meu sinal de luxo! Mas adianto que você pode utilizar o cupom **NEXTLADY10** para obter 10% de desconto no agendamento das incríveis *Mechas Luxe Champagne* com Helena Montenegro. O que acha de agendar agora?',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, sophiaMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Utility to format bold text and icons in strings
  const renderFormattedText = (text: string) => {
    return text.split('\n').map((paragraph, index) => {
      // Basic bold formatting replacements
      const parts = paragraph.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={index} className="mb-2 leading-relaxed text-sm">
          {parts.map((p, i) => {
            if (i % 2 === 1) {
              return <strong key={i} className="text-neon-pink font-semibold">{p}</strong>;
            }
            // Secondary light formatting for *italics*
            const subParts = p.split(/\*(.*?)\*/g);
            return subParts.map((sp, si) => {
              if (si % 2 === 1) {
                return <em key={si} className="text-amber-200 font-medium">{sp}</em>;
              }
              return sp;
            });
          })}
        </p>
      );
    });
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        id="chatbot-trigger-btn"
        onClick={() => setIsOpen(prev => !prev)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 text-white font-medium shadow-2xl flex items-center justify-center gap-2 border border-pink-400/30 transition-all duration-300 scale-100 hover:scale-105 active:scale-95 box-glow-pink"
      >
        <Sparkles className="w-5 h-5 animate-pulse text-amber-200" />
        <span className="text-xs font-semibold tracking-wider hidden sm:inline">Sophia Concierge AI</span>
        <MessageSquare className="w-5 h-5" />
      </button>

      {/* Chat Windows Container */}
      {isOpen && (
        <div
          id="chatbot-window"
          className="fixed bottom-24 right-4 sm:right-6 w-[92vw] sm:w-[420px] h-[520px] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-300"
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-zinc-900 to-black border-b border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-amber-400 flex items-center justify-center font-bold text-white tracking-widest text-lg shadow-inner">
                  S
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-zinc-950 rounded-full"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-bold text-white tracking-wide">Sophia</h4>
                  <span className="bg-gradient-to-r from-amber-400 to-yellow-600 text-[9px] text-zinc-950 font-bold px-1.5 py-0.5 rounded uppercase font-sans">
                    CONCIERGE
                  </span>
                </div>
                <p className="text-[10pt] text-zinc-400">Atendimento de Especialista</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Suggestions Banner */}
          <div className="px-4 py-2.5 bg-black/40 border-b border-zinc-800/60 overflow-x-auto flex gap-2 scrollbar-none">
            {SUGGESTIONS.map((sug, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendMessage(sug.replace(/[^\w\s\?íéóã]/gi, '').trim())}
                className="whitespace-nowrap text-[10pt] bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-neon-pink border border-zinc-800 hover:border-neon-pink/40 px-2.5 py-1 rounded-full transition-all duration-200"
              >
                {sug}
              </button>
            ))}
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-black/20">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-4.5 ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-br from-pink-500 to-rose-600 text-white rounded-br-none shadow-md shadow-pink-500/10'
                      : 'bg-zinc-900/90 text-zinc-200 rounded-bl-none border border-zinc-800'
                  }`}
                >
                  <div className="whitespace-pre-line text-sm">
                    {msg.sender === 'sophia' ? (
                      renderFormattedText(msg.text)
                    ) : (
                      <p>{msg.text}</p>
                    )}
                  </div>
                  <div
                    className={`text-[8pt] mt-1.5 opacity-60 text-right ${
                      msg.sender === 'user' ? 'text-zinc-100' : 'text-zinc-500'
                    }`}
                  >
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            ))}

            {/* AI Typing Loader Indicator */}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-900 border border-zinc-800 text-zinc-400 rounded-2xl rounded-bl-none p-4 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-neon-pink animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-2 h-2 rounded-full bg-neon-pink animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-2 h-2 rounded-full bg-neon-pink animate-bounce"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputVal);
            }}
            className="p-3 bg-zinc-950 border-t border-zinc-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Pergunte à Sophia sobre tratamentos capilares..."
              className="flex-1 bg-zinc-90 w-full rounded-xl border border-zinc-800 focus:border-neon-pink/50 focus:outline-none focus:ring-1 focus:ring-neon-pink/40 text-sm py-2 px-3 text-white placeholder-zinc-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!inputVal.trim() || isLoading}
              className="p-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-600 hover:from-pink-600 hover:to-rose-700 disabled:from-zinc-900 disabled:to-zinc-900 text-white disabled:text-zinc-600 transition-all font-semibold cursor-pointer shrink-0 border border-pink-400/20 disabled:border-transparent cursor-glow"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="bg-zinc-950 text-center pb-2 text-[8pt] text-zinc-600 font-medium">
            Next Lady Intelligent Concierge • Sophia AI
          </div>
        </div>
      )}
    </>
  );
}
