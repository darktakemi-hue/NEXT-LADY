/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Inteligência Artificial Sophia Chatbot Concierge
app.post('/api/gemini/chat', async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: 'O prompt é obrigatário.' });
  }

  // Verificação de chave API
  const apiKey = process.env.GEMINI_API_KEY;
  const isKeyUnset = !apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '';

  if (isKeyUnset) {
    // Elegante Fallback Simulado para garantir usabilidade imediata impecável
    const lower = prompt.toLowerCase();
    let reply = 'Olá, querida! Eu sou Sophia, sua concierge virtual dâ Next Lady ✨. Estou refinando meus algoritmos estéticos no momento, mas já posso auxiliá-la com o melhor do nosso salão de luxo: \n\n';
    
    if (lower.includes('loiro') || lower.includes('cabelo') || lower.includes('mechas') || lower.includes('corte') || lower.includes('luxo')) {
      reply += 'Para coroar sua beleza, recomendo nossa marca registrada: o procedimento **Mechas Luxe Champagne** (MT 480,00 / R 140) com a mestre colorista Helena Montenegro, ou nosso **Corte Design Futurista** (MT 150,00 / R 45) com Raphael Rossi. Deseja realizar um agendamento premium agora no calendário lateral?';
    } else if (lower.includes('produto') || lower.includes('creme') || lower.includes('óleo') || lower.includes('elixir') || lower.includes('comprar')) {
      reply += 'Em nossa boutique real, as clientes estão obcecadas pelo **Óleo Reparador Elixir de Ouro** (MT 159,00 / R 45 em promoção) e pela **Máscara Ultra Gold Glow**. Ambos nutrem com micropartículas refletoras e deixam uma fragrância floral inesquecível. Você pode adquiri-los na aba de produtos com entrega expressa!';
    } else if (lower.includes('agendar') || lower.includes('horário') || lower.includes('calendário') || lower.includes('reserva') || lower.includes('marcar')) {
      reply += 'Para reservar sua experiência de alta costura, use nossa moderna ferramenta de agendamentos rápido. Escolha seu serviço, o profissional preferido (Helena, Clara, Raphael ou Evelyn) e a data no calendário interativo. Você pode aplicar o cupom **NEXTLADY10** para garantir 10% OFF!';
    } else if (lower.includes('vip') || lower.includes('pontos') || lower.includes('fidelidade') || lower.includes('clube')) {
      reply += 'Nosso programa **Next Lady VIP** eleva sua experiência ao nível da realeza! Ao acumular pontos por agendamentos e compras, você sobe para as categorias *Silver VIP*, *Gold VIP* e *Platinum Elite*, liberando taças de espumante gratuitas, prioridade na agenda, frete grátis e mimos de luxo.';
    } else if (lower.includes('cupom') || lower.includes('desconto')) {
      reply += 'Temos três cupons ativos na alta temporada:\n- **NEXTLADY10** (10% OFF em qualquer serviço para novas clientes)\n- **LUXURY20** (20% OFF nos requintados produtos de finalização)\n- **VIPVIP** (15% de desconto especial para clientes assíduas). Digite o código na sacola ou agendamento para aplicar!';
    } else {
      reply += 'Diga-me, queridíssima, como posso embelezar seu dia hoje? Posso ajudá-la a selecionar o melhor profissional de cabelo, sugerir cosméticos para o seu cronograma capilar ou orientá-la a usar o painel administrativo do salão!';
    }
    
    return res.json({ text: reply, simulated: true });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        systemInstruction: `Você é a Sophia, a concierge de inteligência artificial e assistente inteligente de alta costura da plataforma Next Lady, o salão feminino digital premium e luxuoso do Brasil. 
Seu tom de voz deve ser extremamente requintado, educado, caloroso, feminino e altamente profissional. Trate as usuárias com carinho e reverência, utilizando jargões de luxo (ex: "Sua beleza de alta costura", "Tratamento estelar", "Querida rainha").
Recomende nossos serviços estelares:
- Mechas Luxe Champagne (MT 480,00 / R 140,00) de Helena Montenegro
- Corte Design Futurista (MT 150,00 / R 45,00) de Raphael Rossi
- Hidratação de Caviar Deep Care (MT 220,00 / R 65,00)
- Alongamento em Fibra de Vidro Premium (MT 250,00 / R 70,00) de Clara Vasconcellos
- Maquiagem Red Carpet Luxe (MT 320,00 / R 90,00) de Evelyn Taylor

Sugira nossos produtos boutique:
- Óleo Reparador Elixir de Ouro (De MT 189,00 / R 55,00 por MT 159,00 / R 45,00)
- Shampoo Next Lady Caviar Therapy (MT 135,00 / R 40,00)
- Máscara Ultra Gold Glow (De MT 240,00 / R 70,00 por MT 199,00 / R 55,00)

Promoções e Cupons ativos:
- Cupom "NEXTLADY10" (10% OFF em serviços)
- Cupom "LUXURY20" (20% OFF em finalizadores)
- Cupom "VIPVIP" (15% OFF VIP)

Oriente que elas podem agendar usando a nossa interface interativa com calendário e profissionais reais, salvar favoritos e monitorar seu histórico na plataforma. Dê respostas elegantes, organizadas com listas bonitas se necessário, e em português.`
      }
    });

    return res.json({ text: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    return res.status(500).json({ error: 'Erro ao processar consulta de IA.', details: error.message });
  }
});

// Integração com o Servidor de Desenvolvimento Vite ou Arquivos Estáticos de Produção
const startServer = async () => {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Next Lady Server] Servidor executando com sucesso em http://localhost:${PORT}`);
  });
};

startServer();
