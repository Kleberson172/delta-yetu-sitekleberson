export type ProjectCategorySlug =
  | 'residenciais'
  | 'comerciais'
  | 'interiores'
  | 'industriais';

export type ServiceIconKey =
  | 'residential'
  | 'commercial'
  | 'interiors'
  | 'industrial'
  | 'consulting';

export interface Service {
  slug: string;
  name: string;
  filterLabel: string;
  contactLabel: string;
  shortDescription: string;
  description: string;
  image: string;
  alt: string;
  icon: ServiceIconKey;
  projectCategory: ProjectCategorySlug | null;
}

export const services: Service[] = [
  {
    // TESTE — serviço e texto demonstrativos.
    slug: 'residenciais',
    name: 'Projectos Residenciais',
    filterLabel: 'Residenciais',
    contactLabel: 'Projecto Residencial',
    shortDescription: 'Casas pensadas para o bem-estar da família.',
    description: 'Projectamos casas funcionais e acolhedoras, adaptadas ao estilo de vida e às necessidades de cada família.',
    image: '/images/portfolio/patio-pergola-jardim-01.webp',
    alt: 'Pátio contemporâneo com jardim e pérgola.',
    icon: 'residential',
    projectCategory: 'residenciais',
  },
  {
    // TESTE — serviço e texto demonstrativos.
    slug: 'comerciais',
    name: 'Projectos Comerciais',
    filterLabel: 'Comerciais',
    contactLabel: 'Projecto Comercial',
    shortDescription: 'Espaços funcionais para negócios e marcas.',
    description: 'Criamos ambientes comerciais com identidade, funcionalidade e uma experiência consistente para clientes e equipas.',
    image: '/images/portfolio/comercial-bar-z-entardecer.webp',
    alt: 'Fachada iluminada de um espaço comercial ao entardecer.',
    icon: 'commercial',
    projectCategory: 'comerciais',
  },
  {
    // TESTE — serviço e texto demonstrativos.
    slug: 'interiores',
    name: 'Design de Interiores',
    filterLabel: 'Interiores',
    contactLabel: 'Design de Interiores',
    shortDescription: 'Beleza e conforto em harmonia.',
    description: 'Transformamos ambientes com escolhas de materiais, iluminação e mobiliário que equilibram conforto, carácter e funcionalidade.',
    image: '/images/portfolio/interior-cozinha-madeira-rattan.webp',
    alt: 'Cozinha contemporânea com madeira e detalhes em rattan.',
    icon: 'interiors',
    projectCategory: 'interiores',
  },
  {
    // TESTE — serviço e texto demonstrativos.
    slug: 'industriais',
    name: 'Projectos Industriais',
    filterLabel: 'Industriais',
    contactLabel: 'Projecto Industrial',
    shortDescription: 'Soluções robustas, seguras e eficientes.',
    description: 'Desenvolvemos soluções para ambientes industriais com atenção ao desempenho, à segurança e à escala de cada operação.',
    image: '/images/portfolio/fachada-casa-seamless.webp',
    alt: 'Fachada moderna com volumes claros e linhas simples.',
    icon: 'industrial',
    projectCategory: 'industriais',
  },
  {
    // TESTE — serviço e texto demonstrativos.
    slug: 'planeamento-consultoria',
    name: 'Planeamento & Consultoria',
    filterLabel: 'Consultoria',
    contactLabel: 'Planeamento & Consultoria',
    shortDescription: 'Apoio especializado em cada etapa.',
    description: 'Acompanhamos cada projecto desde a análise de viabilidade até ao apoio técnico ao longo do desenvolvimento.',
    image: '/images/portfolio/moradia-rooftop-carros-02.webp',
    alt: 'Moradia contemporânea com pérgola no terraço.',
    icon: 'consulting',
    projectCategory: null,
  },
];
