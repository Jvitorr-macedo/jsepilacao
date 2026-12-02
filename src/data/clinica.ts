export interface Protocolo {
  id: string;
  nome: string;
  categoria: 'facial' | 'epilacao' | 'corporal';
  categoriaLabel: string;
  duracao: string;
  descricao: string;
  beneficios: string[];
  imagem: string;
}

export interface ItemGaleria {
  titulo: string;
  categoria: string;
  imagem: string;
}

export interface Depoimento {
  nome: string;
  procedimento: string;
  texto: string;
}

export const CLINICA = {
  nome: 'Jaqueline Sabino',
  subtitulo: 'Epilação e Estética',
  monograma: 'JS',
  instagram: '@jsepilacao_estetica',
  instagramUrl: 'https://www.instagram.com/jsepilacao_estetica/',
  whatsappNumero: '5583988975012',
  whatsappFormatado: '(83) 98897-5012',
  cidade: 'Imaculada - PB',
  endereco: 'Atendimento personalizado em Imaculada - PB (envio da localização exata via WhatsApp)',
  horario: 'Segunda a Sábado • Atendimento com hora marcada',
  descricaoSeo:
    'Jaqueline Sabino Epilação e Estética em Imaculada-PB. Protocolos personalizados em epilação, estética facial, radiofrequência, microagulhamento, limpeza de pele e terapias corporais.',
};

export function linkWhatsApp(mensagem: string): string {
  return `https://wa.me/${CLINICA.whatsappNumero}?text=${encodeURIComponent(mensagem)}`;
}

export const PROTOCOLOS: Protocolo[] = [
  {
    id: 'epilacao-conforto',
    nome: 'Epilação de Alta Precisão',
    categoria: 'epilacao',
    categoriaLabel: 'Epilação & Olhar',
    duracao: '30 a 60 min',
    descricao:
      'Técnica cuidadosa com preparo pré e pós-epilatório calmante, garantindo pele lisa, uniforme e livre de irritações.',
    beneficios: ['Cera de baixa fusão e toque suave', 'Hidratação calmante pós-sessão', 'Biossegurança rigorosa'],
    imagem:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'radiofrequencia',
    nome: 'Radiofrequência Facial & Corporal',
    categoria: 'corporal',
    categoriaLabel: 'Corporal & Terapias',
    duracao: '50 min',
    descricao:
      'Estímulo térmico controlado que ativa a produção natural de colágeno e elastina, devolvendo firmeza e contorno.',
    beneficios: ['Combate à flacidez tissular', 'Melhora do contorno facial e corporal', 'Efeito lifting progressivo'],
    imagem:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'microagulhamento',
    nome: 'Microagulhamento com Dermapen',
    categoria: 'facial',
    categoriaLabel: 'Estética Facial',
    duracao: '60 min',
    descricao:
      'Indução percutânea de colágeno associada a ativos estéreis para renovação profunda da textura e uniformidade da pele.',
    beneficios: ['Suaviza marcas de acne e poros', 'Uniformiza o tom da pele', 'Rejuvenescimento celular'],
    imagem:
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'limpeza-alta-frequencia',
    nome: 'Limpeza de Pele & Alta Frequência',
    categoria: 'facial',
    categoriaLabel: 'Estética Facial',
    duracao: '75 min',
    descricao:
      'Higienização profunda com extração delicada, ozonioterapia por alta frequência bactericida e máscara descongestiva.',
    beneficios: ['Controle da oleosidade', 'Ação cicatrizante e bactericida', 'Viço imediato sem vermelhidão excessiva'],
    imagem:
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'argiloterapia-mascaras',
    nome: 'Argiloterapia & Máscaras Bioativas',
    categoria: 'facial',
    categoriaLabel: 'Estética Facial',
    duracao: '50 min',
    descricao:
      'Protocolo revitalizante com argilas minerais puras e séruns antioxidantes selecionados conforme o biotipo cutâneo.',
    beneficios: ['Detoxificação e equilíbrio mineral', 'Luminosidade e maciez', 'Nutrição profunda'],
    imagem:
      'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'design-sobrancelhas',
    nome: 'Design de Sobrancelhas Personalizado',
    categoria: 'epilacao',
    categoriaLabel: 'Epilação & Olhar',
    duracao: '40 min',
    descricao:
      'Mapeamento geométrico respeitando a simetria natural do rosto para valorizar a expressão com leveza e naturalidade.',
    beneficios: ['Visagismo facial individual', 'Acabamento limpo e simétrico', 'Opção com henna ou nutrição'],
    imagem:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ventosaterapia',
    nome: 'Ventosaterapia & Alívio Miofascial',
    categoria: 'corporal',
    categoriaLabel: 'Corporal & Terapias',
    duracao: '45 min',
    descricao:
      'Terapia por sucção controlada que ativa a microcirculação sanguínea, oxigena os tecidos e dissolve tensões musculares.',
    beneficios: ['Alívio de dores e tensões', 'Estímulo circulatório e linfático', 'Sensação profunda de leveza'],
    imagem:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'estetica-corporal',
    nome: 'Protocolos de Estética Corporal',
    categoria: 'corporal',
    categoriaLabel: 'Corporal & Terapias',
    duracao: '60 min',
    descricao:
      'Combinação estratégica de manobras modeladoras, drenagem linfática e ativos termoativos para definição e bem-estar.',
    beneficios: ['Redução de retenção hídrica', 'Melhora do aspecto da celulite', 'Avaliação corporal individual'],
    imagem:
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80',
  },
];

export const GALERIA: ItemGaleria[] = [
  {
    titulo: 'Revitalização Facial & Máscara Dourada',
    categoria: 'Estética Facial',
    imagem: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Indução de Colágeno com Dermapen',
    categoria: 'Microagulhamento',
    imagem: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Cauterização & Alta Frequência Facial',
    categoria: 'Limpeza de Pele',
    imagem: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Argiloterapia Mineral Personalizada',
    categoria: 'Terapia Facial',
    imagem: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Simetria e Naturalidade no Olhar',
    categoria: 'Design de Sobrancelhas',
    imagem: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=900&q=80',
  },
  {
    titulo: 'Ventosaterapia & Recuperação Muscular',
    categoria: 'Terapias Corporais',
    imagem: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
  },
];

export const DEPOIMENTOS: Depoimento[] = [
  {
    nome: 'Mariana L.',
    procedimento: 'Limpeza de Pele & Alta Frequência',
    texto:
      'Atendimento impecável do início ao fim. A Jaqueline explica cada etapa do protocolo e minha pele saiu extremamente limpa, calma e luminosa.',
  },
  {
    nome: 'Camila R.',
    procedimento: 'Epilação & Design de Sobrancelhas',
    texto:
      'Mão super leve e cuidado extremo com a higiene e o conforto. Hoje não troco o espaço por nenhum outro em Imaculada.',
  },
  {
    nome: 'Fernanda S.',
    procedimento: 'Radiofrequência & Ventosaterapia',
    texto:
      'Ambiente acolhedor e resultados visíveis já nas primeiras sessões. Dá para sentir o carinho e o profissionalismo em cada detalhe.',
  },
];
