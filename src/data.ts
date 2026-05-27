/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Salon, Service, Professional, Product, FeedPost, Review, Coupon } from './types';
import landingCover from './assets/images/landing_cover_1779893695659.png';

export const INITIAL_SALONS: Salon[] = [
  {
    id: 'salon-1',
    name: 'Next Lady Premium Concept',
    description: 'O salão conceito do futuro. Aliamos as últimas tecnologias de tratamento capilar com o luxo e o glamour que você merece. Especialistas em loiro platinado, morena iluminada, mega hair invisible e tratamentos de alta regeneração.',
    whatsapp: '5511999999999',
    phone: '(11) 99999-9999',
    email: 'contato@nextladyconcept.com',
    address: 'Alameda Lorena, 1420 - Jardins',
    location: 'São Paulo - SP',
    workingHours: 'Terça a Sábado - 09:00 às 20:00',
    logo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200',
    coverBanner: landingCover,
    rating: 4.9,
    reviewsCount: 148,
  },
  {
    id: 'salon-2',
    name: 'Atelier de Beauté Paris',
    description: 'Sinta-se em Paris com um atendimento exclusivo e personalizado. Oferecemos design de unhas artísticas, maquiagem profissional para grandes eventos, penteados autorais e spa completo das mãos e dos pés.',
    whatsapp: '5511988888888',
    phone: '(11) 98888-8888',
    email: 'paris@atelierbeaute.com',
    address: 'Avenida Brigadeiro Faria Lima, 2800 - Pinheiros',
    location: 'São Paulo - SP',
    workingHours: 'Segunda a Sábado - 08:00 às 19:00',
    logo: 'https://images.unsplash.com/photo-1521590832167-7bcbfea48334?auto=format&fit=crop&q=80&w=200',
    coverBanner: landingCover,
    rating: 4.8,
    reviewsCount: 82,
  }
];

export const SERVICES: Service[] = [
  {
    id: 'svc-1',
    name: 'Mechas Luxe Champagne',
    price: 480.00,
    duration: '240 min',
    category: 'Cabelo',
    description: 'Técnica exclusiva de iluminação capilar com proteção molecular. Inclui tonalização premium e máscara reconstrutora.'
  },
  {
    id: 'svc-2',
    name: 'Corte Design Futurista',
    price: 150.00,
    duration: '60 min',
    category: 'Cabelo',
    description: 'Corte personalizado desenhado para desenhar traços faciais e conceder balanço natural extremo.'
  },
  {
    id: 'svc-3',
    name: 'Hidratação de Caviar Deep Care',
    price: 220.00,
    duration: '90 min',
    category: 'Cabelo',
    description: 'Ritual de nutrição profunda com partículas preciosas de caviar que combatem os sinais de envelhecimento capilar.'
  },
  {
    id: 'svc-4',
    name: 'Alongamento em Fibra de Vidro Premium',
    price: 250.00,
    duration: '150 min',
    category: 'Unhas',
    description: 'Extensão de unhas ultra-resistentes, de aspecto naturalíssimo, com cutilagem russa inclusa.'
  },
  {
    id: 'svc-5',
    name: 'Maquiagem Red Carpet Luxe',
    price: 320.00,
    duration: '90 min',
    category: 'Maquiagem',
    description: 'Maquiagem de alta definição resistente à água, utilizando produtos luxuosos importados com técnica de contorno HD.'
  },
  {
    id: 'svc-6',
    name: 'Penteado Editorial Moderno',
    price: 180.00,
    duration: '60 min',
    category: 'Maquiagem',
    description: 'De coques estruturados despojados ao rabo de cavalo luxo fashionista, ideal para formaturas, casamentos ou fotos.'
  }
];

export const PROFESSIONALS: Professional[] = [
  {
    id: 'prof-1',
    name: 'Helena Montenegro',
    role: 'Master Hair Stylist & Colorista',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 4.9
  },
  {
    id: 'prof-2',
    name: 'Clara Vasconcellos',
    role: 'Nail Designer Specialist',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    rating: 4.8
  },
  {
    id: 'prof-3',
    name: 'Raphael Rossi',
    role: 'Visagista e Especialista de Corte',
    avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200',
    rating: 5.0
  },
  {
    id: 'prof-4',
    name: 'Evelyn Taylor',
    role: 'Make-up Artist & Penteados',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    rating: 4.7
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    salonId: 'salon-1',
    name: 'Óleo Reparador Elixir de Ouro',
    price: 189.00,
    description: 'Infusionado com óleo de argan puro e micro-partículas douradas refletoras. Nutre instantaneamente, sela pontas duplas e deixa perfume floral marcante por 24 horas.',
    category: 'Finalizadores',
    stock: 24,
    image: 'https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&q=80&w=400',
    isPromoted: true,
    promoPrice: 159.00
  },
  {
    id: 'prod-2',
    salonId: 'salon-1',
    name: 'Shampoo Next Lady Caviar Therapy',
    price: 135.00,
    description: 'Shampoo reconstrutor livre de sulfatos e parabenos. Higieniza de forma ultra delicada enquanto reconstrói a cutícula dos cabelos danificados.',
    category: 'Shampoos',
    stock: 15,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=400',
    isPromoted: false
  },
  {
    id: 'prod-3',
    salonId: 'salon-1',
    name: 'Máscara Ultra Gold Glow',
    price: 240.00,
    description: 'Tratamento de salão ultra nutritivo com aminoácidos da seda e queratina vegetal. Restaura cabelos severamente fragilizados em apenas 3 minutos.',
    category: 'Máscaras',
    stock: 8,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=400',
    isPromoted: true,
    promoPrice: 199.00
  },
  {
    id: 'prod-4',
    salonId: 'salon-2',
    name: 'Kit Parisian Nail Care',
    price: 95.00,
    description: 'Tratamento fortificante para unhas com complexo de cálcio e queratina francesa. Auxilia no crescimento saudável e acelera a secagem do esmalte.',
    category: 'Manicure',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?auto=format&fit=crop&q=80&w=400',
    isPromoted: false
  }
];

export const INITIAL_FEED: FeedPost[] = [
  {
    id: 'feed-1',
    salonId: 'salon-1',
    salonName: 'Next Lady Concept',
    salonLogo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200',
    image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400',
    title: 'Transformação Loiro Champagne Realizado!',
    content: 'Hoje tivemos a honra de receber nossa querida cliente para uma transformação completa de cor e corte. Helena Montenegro esculpiu esse loiro platinado incrível sem danificar 1 único fio! Gostou? Agende já seu horário ✨',
    type: 'before_after',
    beforeUrl: 'https://images.unsplash.com/photo-1516914949461-8e54fad936c1?auto=format&fit=crop&q=80&w=400',
    afterUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=400',
    likes: 124,
    comments: [
      { id: 'fc-1', userName: 'Mariana Silva', text: 'Meu Deus que loiro perfeito! Já quero agendar!', createdAt: '2026-05-27T10:00:00Z' },
      { id: 'fc-2', userName: 'Juliana Paiva', text: 'Um sonho de cabelo! Helena arrasa demais.', createdAt: '2026-05-27T11:30:00Z' }
    ],
    createdAt: '2026-05-26T18:00:00Z'
  },
  {
    id: 'feed-2',
    salonId: 'salon-1',
    salonName: 'Next Lady Concept',
    salonLogo: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=200',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600',
    title: 'Novidade: Ritual Crise Capilar Caviar',
    content: 'Seus cabelos estão quebradiços ou sem vida? Acabamos de inaugurar com exclusividade nosso novo protocolo inteligente que reconstrói a membrana de queratina do cabelo na primeira sessão. Use o cupom NEXTLADY10 e ganhe 10% OFF no agendamento!',
    type: 'news',
    likes: 98,
    comments: [],
    createdAt: '2026-05-27T08:30:00Z'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    salonId: 'salon-1',
    customerId: 'cust-1',
    customerName: 'Aline de Albuquerque',
    customerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    comment: 'Melhor salão de São Paulo! Helena Montenegro faz mágicas nas madeixas. O ambiente escuro luxuoso com detalhes dourados é incrível e aconchegante, me sinto uma VIP real!',
    createdAt: '2026-05-25T14:30:00Z'
  },
  {
    id: 'rev-2',
    salonId: 'salon-1',
    customerId: 'cust-2',
    customerName: 'Vanessa Souza',
    customerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    comment: 'Atendimento mil estrelas. Raphael Rossi cortou minha franja exatamente como eu imaginava. O agendamento digital pelo WhatsApp foi super prático.',
    createdAt: '2026-05-26T16:15:00Z'
  },
  {
    id: 'rev-3',
    salonId: 'salon-2',
    customerId: 'cust-3',
    customerName: 'Bruna Marquez',
    customerAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
    rating: 4,
    comment: 'Fiz alongamento em fibra de vidro com a Clara e ficou maravilhoso. A durabilidade é surpreendente e o local é lindíssimo.',
    createdAt: '2026-05-24T09:00:00Z'
  }
];

export const COUPONS: Coupon[] = [
  { code: 'NEXTLADY10', discountPercentage: 10, description: '10% de desconto em qualquer serviço capilar' },
  { code: 'LUXURY20', discountPercentage: 20, description: '20% OFF na compra de qualquer produto finalizador' },
  { code: 'VIPVIP', discountPercentage: 15, description: 'Cupom especial exclusivo para membros VIP' }
];
