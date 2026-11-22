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
    type: 'Arquitectura',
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
];
