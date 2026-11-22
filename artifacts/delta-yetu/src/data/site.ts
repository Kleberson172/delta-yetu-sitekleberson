import type { ProjectCategorySlug } from './services';

export const phone = '+244 912 405 507';
export const phoneLink = '+244912405507';
export const whatsappLink = 'https://wa.me/244912405507';
export const email = 'geral@deltayetu.com';
export const consultationMessage = encodeURIComponent(
  'Olá, gostaria de marcar uma consulta com a Delta Yetu.',
);
export const consultationLink = `${whatsappLink}?text=${consultationMessage}`;

export interface ProjectGalleryItem {
  kind: 'image' | 'planta';
  src?: string;
  thumbnail?: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  type: string;
  category: ProjectCategorySlug;
  place: string;
  img: string;
  alt: string;
  summary: string;
  description?: string;
  area?: string;
  year?: number;
  featured?: boolean;
  gallery: ProjectGalleryItem[];
  wide?: boolean;
}

export const projects: Project[] = [
  {
    // TESTE — nome, categoria, localização e conteúdo demonstrativo.
    slug: 'casa-mare',
    name: 'Casa Maré',
    type: 'Residencial',
    category: 'residenciais',
    place: 'Maputo, Moçambique',
    img: '/images/portfolio/moradia-com-piscina-01.webp',
    alt: 'Moradia contemporânea com piscina lateral, relvado e jardim tropical.',
    summary: 'Moradia contemporânea com piscina lateral, relvado e jardim tropical.',
    area: '1.000 m²',
    featured: true,
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/moradia-com-piscina-01.webp',
        thumbnail: '/images/portfolio/moradia-com-piscina-01-800.webp',
        alt: 'Fachada principal da Casa Maré, com piscina lateral e jardim.',
        caption: 'Fachada principal',
      },
      {
        kind: 'image',
        src: '/images/portfolio/patio-piscina-jardim-01.webp',
        thumbnail: '/images/portfolio/patio-piscina-jardim-01-800.webp',
        alt: 'Pátio da Casa Maré com piscina e jardim tropical.',
        caption: 'Pátio e piscina',
      },
      {
        kind: 'image',
        src: '/images/portfolio/moradia-piscina-varanda-ensolarada.webp',
        thumbnail: '/images/portfolio/moradia-piscina-varanda-ensolarada-800.webp',
        alt: 'Vista lateral de uma moradia contemporânea junto à piscina.',
        caption: 'Vista lateral da moradia',
      },
      {
        kind: 'planta',
        alt: 'Planta baixa esquemática da Casa Maré.',
        caption: 'Planta baixa — piso térreo',
      },
    ],
    wide: true,
  },
  {
    // TESTE — nome, categoria, localização e conteúdo demonstrativo.
    slug: 'villa-sereno',
    name: 'Villa Sereno',
    type: 'Residencial',
    category: 'residenciais',
    place: 'Luanda, Angola',
    img: '/images/portfolio/moradia-piscina-varanda-ensolarada.webp',
    alt: 'Fachada de dois pisos com varanda envidraçada, detalhe em tijolo e pátio com piscina.',
    summary: 'Fachada de dois pisos com varanda envidraçada, detalhe em tijolo e pátio com piscina.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/moradia-piscina-varanda-ensolarada.webp',
        thumbnail: '/images/portfolio/moradia-piscina-varanda-ensolarada-800.webp',
        alt: 'Fachada de dois pisos com varanda envidraçada e pátio com piscina.',
        caption: 'Fachada principal',
      },
    ],
  },
  {
    // TESTE — nome, categoria, localização e conteúdo demonstrativo.
    slug: 'casa-baia',
    name: 'Casa Baía',
    type: 'Residencial',
    category: 'residenciais',
    place: 'Maputo, Moçambique',
    img: '/images/portfolio/moradia-madeira-palmeiras-01.webp',
    alt: 'Moradia de dois pisos com painéis de madeira, varandas e palmeiras.',
    summary: 'Moradia de dois pisos com painéis de madeira, varandas e palmeiras.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/moradia-madeira-palmeiras-01.webp',
        thumbnail: '/images/portfolio/moradia-madeira-palmeiras-01-800.webp',
        alt: 'Moradia de dois pisos com painéis de madeira, varandas e palmeiras.',
        caption: 'Fachada com madeira e palmeiras',
      },
    ],
  },
  {
    // TESTE — nome, categoria, localização e conteúdo demonstrativo.
    slug: 'casa-kiela',
    name: 'Casa Kiela',
    type: 'Residencial',
    category: 'residenciais',
    place: 'Luanda, Angola',
    img: '/images/portfolio/moradia-rooftop-carros-01.webp',
    alt: 'Moradia contemporânea com terraço pergolado, revestimento em madeira e carros à entrada.',
    summary: 'Moradia contemporânea com terraço pergolado, revestimento em madeira e carros à entrada.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/moradia-rooftop-carros-01.webp',
        thumbnail: '/images/portfolio/moradia-rooftop-carros-01-800.webp',
        alt: 'Moradia contemporânea com terraço pergolado e carros à entrada.',
        caption: 'Fachada e terraço',
      },
    ],
  },
  {
    // TESTE — nome, categoria, localização e conteúdo demonstrativo.
    slug: 'residencia-nsombo',
    name: 'Residência N’sombo',
    type: 'Residencial',
    category: 'residenciais',
    place: 'Luanda, Angola',
    img: '/images/portfolio/fachada-varanda-jardim.webp',
    alt: 'Fachada residencial com varanda envidraçada, tijolo aparente e jardim frontal.',
    summary: 'Fachada residencial com varanda envidraçada, tijolo aparente e jardim frontal.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/fachada-varanda-jardim.webp',
        thumbnail: '/images/portfolio/fachada-varanda-jardim-800.webp',
        alt: 'Fachada residencial com varanda envidraçada e jardim frontal.',
        caption: 'Fachada com jardim',
      },
    ],
  },
  {
    // TESTE — nome, categoria, localização e conteúdo demonstrativo.
    slug: 'edificio-horizonte',
    name: 'Edifício Horizonte',
    type: 'Residencial',
    category: 'residenciais',
    place: 'Maputo, Moçambique',
    img: '/images/portfolio/fachada-casa-branca-tijolo.webp',
    alt: 'Moradia de linhas brancas, detalhes em tijolo e jardim frontal.',
    summary: 'Moradia de linhas brancas, detalhes em tijolo e jardim frontal.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/fachada-casa-branca-tijolo.webp',
        thumbnail: '/images/portfolio/fachada-casa-branca-tijolo-800.webp',
        alt: 'Moradia de linhas brancas, detalhes em tijolo e jardim frontal.',
        caption: 'Fachada principal',
      },
    ],
  },
  {
    // TESTE — nome, descrição e localização demonstrativos; imagem de interiores do ZIP.
    slug: 'sala-luz-natural',
    name: 'Sala Luz Natural',
    type: 'Interiores',
    category: 'interiores',
    place: 'Luanda, Angola',
    img: '/images/portfolio/interior-sala-luz-natural-01.webp',
    alt: 'Sala de estar com tons neutros, luz natural e mobiliário contemporâneo.',
    summary: 'Sala de estar serena, com luz natural, materiais suaves e mobiliário contemporâneo.',
    description: 'Uma sala de estar concebida para combinar conforto, luz natural e materiais de tons suaves.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/interior-sala-luz-natural-01.webp',
        thumbnail: '/images/portfolio/interior-sala-luz-natural-01-800.webp',
        alt: 'Sala de estar com tons neutros e luz natural.',
        caption: 'Sala de estar',
      },
    ],
  },
  {
    // TESTE — nome, descrição e localização demonstrativos; imagem de interiores do ZIP.
    slug: 'cozinha-rattan',
    name: 'Cozinha Rattan',
    type: 'Interiores',
    category: 'interiores',
    place: 'Luanda, Angola',
    img: '/images/portfolio/interior-cozinha-madeira-rattan.webp',
    alt: 'Cozinha contemporânea com madeira, rattan e bancada clara.',
    summary: 'Cozinha acolhedora que combina madeira, texturas naturais e uma organização funcional.',
    description: 'Uma cozinha contemporânea com madeira e materiais naturais, pensada para o uso diário.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/interior-cozinha-madeira-rattan.webp',
        thumbnail: '/images/portfolio/interior-cozinha-madeira-rattan-800.webp',
        alt: 'Cozinha contemporânea com madeira e detalhes em rattan.',
        caption: 'Cozinha e materiais naturais',
      },
    ],
  },
  {
    // TESTE — nome, descrição e localização demonstrativos; imagem comercial do ZIP.
    slug: 'cafe-madeira',
    name: 'Café Madeira',
    type: 'Comercial',
    category: 'comerciais',
    place: 'Luanda, Angola',
    img: '/images/portfolio/comercial-cafe-tijolo-madeira.webp',
    alt: 'Café acolhedor com paredes de tijolo e mobiliário de madeira.',
    summary: 'Espaço de café com tijolo aparente, madeira e uma atmosfera acolhedora.',
    description: 'Um espaço comercial desenhado para criar uma experiência confortável e convidativa.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/comercial-cafe-tijolo-madeira.webp',
        thumbnail: '/images/portfolio/comercial-cafe-tijolo-madeira-800.webp',
        alt: 'Interior de café com tijolo aparente e mobiliário de madeira.',
        caption: 'Interior do café',
      },
    ],
  },
  {
    // TESTE — nome, descrição e localização demonstrativos; imagem comercial do ZIP.
    slug: 'bar-z',
    name: 'Bar Z',
    type: 'Comercial',
    category: 'comerciais',
    place: 'Luanda, Angola',
    img: '/images/portfolio/comercial-bar-z-entardecer.webp',
    alt: 'Fachada de um bar contemporâneo ao entardecer.',
    summary: 'Fachada comercial iluminada, concebida para se destacar no ambiente urbano.',
    description: 'Um projecto comercial com presença urbana e iluminação pensada para o período nocturno.',
    gallery: [
      {
        kind: 'image',
        src: '/images/portfolio/comercial-bar-z-entardecer.webp',
        thumbnail: '/images/portfolio/comercial-bar-z-entardecer-800.webp',
        alt: 'Fachada iluminada do Bar Z ao entardecer.',
        caption: 'Fachada ao entardecer',
      },
    ],
  },
];
