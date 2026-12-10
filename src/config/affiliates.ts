import meliSetupImg from '../assets/images/meli_setup_developer_1795615441120.jpg';
import meliHeadphonesImg from '../assets/images/meli_anc_headphones_1795615441920.jpg';
import meliGamerKeyboardImg from '../assets/images/meli_gamer_keyboard_1796922798146.jpg';
import meliBooksImg from '../assets/images/meli_tech_books_1795615441976.jpg';

export type AffiliateCategory = 'todos' | 'setup' | 'foco' | 'livros';

export interface MercadoLivrePublicationSlot {
  id: string;
  slotCode: string;
  category: Exclude<AffiliateCategory, 'todos'>;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  highlights: string[];
  ctaLabel: string;
  shortCtaLabel: string;
  url: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  directOffer?: boolean;
}

export const MERCADO_LIVRE_AFFILIATE = {
  id: '7G6VVK-AQ9D',
  url: 'https://meli.la/2J9BVcf',
  partnerName: 'Mercado Livre',
  programLabel: 'Programa de Afiliados Mercado Livre',
  disclosureText:
    'Espaço publicitário reservado para publicações e ofertas do Programa de Afiliados Mercado Livre. Compras realizadas por este espaço apoiam a manutenção gratuita do Flash Concurso TI sem custo adicional no preço final.',
} as const;

export const MERCADO_LIVRE_SLOTS: MercadoLivrePublicationSlot[] = [
  {
    id: 'ml-slot-destaque-setup',
    slotCode: 'Oferta Parceira',
    category: 'setup',
    categoryLabel: 'Setup & Ergonomia',
    title: 'Estação de Estudos & Periféricos para Concurseiros de TI',
    shortTitle: 'Setup & Periféricos TI',
    subtitle: 'Seleção recomendada no Mercado Livre',
    description:
      'Equipamentos selecionados para longas rotinas de revisão SRS, leitura de editais e simulados com mais ergonomia e conforto visual.',
    shortDescription:
      'Equipamento selecionado para turbinar sua rotina de estudos e revisões diárias.',
    highlights: [
      'Entrega rápida via Mercado Envios Full',
      'Parcelamento facilitado direto no Mercado Livre',
      'Curadoria pensada para produtividade e ergonomia em TI',
    ],
    ctaLabel: 'Ver Oferta no Mercado Livre',
    shortCtaLabel: 'Ver Oferta no ML',
    url: MERCADO_LIVRE_AFFILIATE.url,
    image: meliSetupImg,
    imageAlt: 'Estação de estudos minimalista para profissionais de TI com monitor ultrawide e teclado mecânico',
    featured: true,
    directOffer: true,
  },
  {
    id: 'ml-slot-foco-audio',
    slotCode: 'Oferta Áudio',
    category: 'foco',
    categoryLabel: 'Foco & Áudio',
    title: 'Headphone para Concentração Total em Estudos & Videoaulas',
    shortTitle: 'Headphone para Foco',
    subtitle: 'Isolamento acústico para revisões diárias',
    description:
      'Isole ruídos externos durante sessões de flashcards, videoaulas técnicas e simulados cronometrados com conforto prolongado.',
    shortDescription:
      'Conforto prolongado e áudio limpo para flashcards, videoaulas e revisões.',
    highlights: [
      'Isolamento de ruído para máxima retenção',
      'Conforto estendido em ciclos Pomodoro',
    ],
    ctaLabel: 'Ver Headphone no Mercado Livre',
    shortCtaLabel: 'Ver Headphone',
    url: 'https://meli.la/1ix4gnC',
    image: meliHeadphonesImg,
    imageAlt: 'Headphone sem fio preto sobre mesa escura de estudos',
    directOffer: true,
  },
  {
    id: 'ml-slot-teclado-gamer',
    slotCode: 'Oferta Periférico',
    category: 'setup',
    categoryLabel: 'Setup & Digitação',
    title: 'Teclado Gamer de Alta Precisão para Digitação & Código',
    shortTitle: 'Teclado Gamer',
    subtitle: 'Resposta rápida para treinos de código e digitação',
    description:
      'Teclas responsivas e ergonomia pensada para sessões intensas de prática de digitação, codificação em Python/Java/SQL e provas discursivas.',
    shortDescription:
      'Resposta tátil precisa e conforto nas maratonas de digitação e código.',
    highlights: [
      'Precisão e durabilidade para digitação intensiva',
      'Iluminação ideal para estudos noturnos',
    ],
    ctaLabel: 'Ver Teclado Gamer no Mercado Livre',
    shortCtaLabel: 'Ver Teclado Gamer',
    url: 'https://meli.la/1kVqBhg',
    image: meliGamerKeyboardImg,
    imageAlt: 'Teclado gamer mecânico preto iluminado sobre mesa escura de estudos de TI',
    directOffer: true,
  },
  {
    id: 'ml-slot-livros-ti',
    slotCode: 'Publicação 04',
    category: 'livros',
    categoryLabel: 'Bibliografia & Notas',
    title: 'Livros Clássicos de TI & Tablets de Estudo',
    shortTitle: 'Livros & Tablets TI',
    subtitle: 'Obras cobradas por Cebraspe, FGV e Cesgranrio',
    description:
      'Edições atualizadas de Redes (Tanenbaum e Kurose), Engenharia de Software (Sommerville e Pressman), Banco de Dados (Navathe) e tablets com caneta para mapas mentais.',
    shortDescription:
      'Bibliografia clássica de TI e acessórios para resumos e mapas mentais.',
    highlights: [
      'Bibliografia oficial adotada pelas bancas federais',
      'Tablets e cadernos inteligentes para anotações ativas',
    ],
    ctaLabel: 'Conferir Seleção',
    shortCtaLabel: 'Conferir Seleção',
    url: MERCADO_LIVRE_AFFILIATE.url,
    image: meliBooksImg,
    imageAlt: 'Livros técnicos de computação, tablet com caneta digital e caderno minimalista sobre mesa de estudos',
  },
];

