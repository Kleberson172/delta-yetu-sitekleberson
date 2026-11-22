export const phone = '+244 912 405 507';
export const phoneLink = '+244912405507';
export const whatsappLink = 'https://wa.me/244912405507';
export const email = 'geral@deltayetu.com';
export const consultationMessage = encodeURIComponent(
  'Olá, gostaria de marcar uma consulta com a Delta Yetu.',
);
export const consultationLink = `${whatsappLink}?text=${consultationMessage}`;

export interface Project {
  name: string;
  type: string;
  place: string;
  img: string;
  alt: string;
  summary: string;
  wide?: boolean;
}

export const projects: Project[] = [
  {
    name: 'Casa Maré',
    type: 'Arquitectura',
    place: 'Maputo, Moçambique',
    img: '/images/portfolio/moradia-com-piscina-01.webp',
    alt: 'Moradia contemporânea com piscina lateral, relvado e jardim tropical.',
    summary: 'Moradia contemporânea com piscina lateral, relvado e jardim tropical.',
    wide: true,
  },
  {
    name: 'Villa Sereno',
    type: 'Residencial',
    place: 'Luanda, Angola',
    img: '/images/portfolio/moradia-piscina-varanda-ensolarada.webp',
    alt: 'Fachada de dois pisos com varanda envidraçada, detalhe em tijolo e pátio com piscina.',
    summary: 'Fachada de dois pisos com varanda envidraçada, detalhe em tijolo e pátio com piscina.',
  },
  {
    name: 'Casa Baía',
    type: 'Residencial',
    place: 'Maputo, Moçambique',
    img: '/images/portfolio/moradia-madeira-palmeiras-01.webp',
    alt: 'Moradia de dois pisos com painéis de madeira, varandas e palmeiras.',
    summary: 'Moradia de dois pisos com painéis de madeira, varandas e palmeiras.',
  },
  {
    name: 'Casa Kiela',
    type: 'Residencial',
    place: 'Luanda, Angola',
    img: '/images/portfolio/moradia-rooftop-carros-01.webp',
    alt: 'Moradia contemporânea com terraço pergolado, revestimento em madeira e carros à entrada.',
    summary: 'Moradia contemporânea com terraço pergolado, revestimento em madeira e carros à entrada.',
  },
  {
    name: 'Residência N’sombo',
    type: 'Residencial',
    place: 'Luanda, Angola',
    img: '/images/portfolio/fachada-varanda-jardim.webp',
    alt: 'Fachada residencial com varanda envidraçada, tijolo aparente e jardim frontal.',
    summary: 'Fachada residencial com varanda envidraçada, tijolo aparente e jardim frontal.',
  },
  {
    name: 'Edifício Horizonte',
    type: 'Residencial',
    place: 'Maputo, Moçambique',
    img: '/images/portfolio/fachada-casa-branca-tijolo.webp',
    alt: 'Moradia de linhas brancas, detalhes em tijolo e jardim frontal.',
    summary: 'Moradia de linhas brancas, detalhes em tijolo e jardim frontal.',
  },
];
