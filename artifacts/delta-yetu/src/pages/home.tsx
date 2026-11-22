import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import {
  Check,
  Compass,
  DraftingCompass,
  Gem,
  House,
  Layers3,
  MapPin,
  Ruler,
  Sparkles,
} from 'lucide-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ArrowLink,
  ConsultationBand,
  Eyebrow,
  ProjectCard,
  SectionTitle,
} from '@/components/site-content';
import { projects, type Project } from '@/data/site';
import { ProjectDialog } from '@/components/project-dialog';

const slides = [
  {
    image: '/images/portfolio/moradia-moderna-entardecer.webp',
    alt: 'Moradia contemporânea ao entardecer.',
    title: ['Espaços projectados.', 'Elevando vidas.'],
    copy: ['Arquitectura que inspira,', 'soluções que transformam.'],
    href: '/projetos',
    action: 'Ver Projectos',
  },
  {
    image: '/images/portfolio/moradia-com-piscina-01.webp',
    alt: 'Moradia contemporânea com piscina e jardim tropical.',
    title: ['Espaços para viver melhor.'],
    copy: ['Arquitectura contemporânea, luz natural', 'e uma ligação plena ao exterior.'],
    href: '/projetos',
    action: 'Ver Projectos',
  },
  {
    image: '/images/portfolio/moradia-madeira-palmeiras-01.webp',
    alt: 'Moradia com madeira, varandas e palmeiras.',
    title: ['Detalhes que dão carácter.'],
    copy: ['Madeira, varandas e linhas modernas', 'definem moradias com carácter.'],
    href: '/projetos',
    action: 'Ver Projectos',
  },
  {
    image: '/images/portfolio/moradia-rooftop-carros-01.webp',
    alt: 'Moradia contemporânea com terraço pergolado e carros à entrada.',
    title: ['A sua visão, espaço a espaço.'],
    copy: ['Converse connosco para dar forma', 'ao seu próximo projecto.'],
    href: '/contacto',
    action: 'Fale Connosco',
  },
] as const;

function HomeSlider({
  introComplete,
  reducedMotion,
}: {
  introComplete: boolean;
  reducedMotion: boolean;
}) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [loadedSlides, setLoadedSlides] = useState<Set<number>>(() => new Set([0]));
  const [hovered, setHovered] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!introComplete || reducedMotion || hovered || touchPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [introComplete, reducedMotion, hovered, touchPaused]);

  useEffect(() => {
    const nextSlide = (activeSlide + 1) % slides.length;
    setLoadedSlides((loaded) => loaded.has(nextSlide) ? loaded : new Set(loaded).add(nextSlide));
  }, [activeSlide]);

  useEffect(() => () => {
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
  }, []);

  const pauseAfterTouch = () => {
    setTouchPaused(true);
    if (resumeTimer.current !== null) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setTouchPaused(false), 6500);
  };

  const move = useCallback((step: number) => {
    setActiveSlide((current) => (current + step + slides.length) % slides.length);
  }, []);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    pauseAfterTouch();
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX !== undefined) {
      const distance = endX - touchStartX.current;
      if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1);
    }
    touchStartX.current = null;
  };

  return (
    <section
      className="home-hero hero-image"
      aria-label="Projectos em destaque"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="home-hero-slides" aria-hidden="true">
        {slides.map((slide, index) => loadedSlides.has(index) ? (
          <img
            key={slide.image}
            className={`home-hero-slide ${index === activeSlide ? 'is-active' : ''}`}
            src={slide.image}
            alt=""
            loading={index === 0 ? 'eager' : 'lazy'}
            fetchPriority={index === 0 ? 'high' : 'low'}
            decoding="async"
          />
        ) : null)}
      </div>
      <div className="hero-scrim" />
      <div className="home-wordmark">
        <h1>DELTA YETU</h1>
        <p>ARQUITECTURA &amp; SERVIÇOS</p>
      </div>
      <div className="hero-bottom">
        <div className="hero-slide-copy" key={activeSlide}>
          <h2 aria-live="polite">
            {slides[activeSlide].title.map((line) => (
              <span className="hero-line-mask" key={line}>
                <span className="hero-line">{line}</span>
              </span>
            ))}
          </h2>
          <p>
            {slides[activeSlide].copy.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
          {activeSlide === 0 && <span className="since">DESDE 2000</span>}
          {activeSlide !== 0 && (
            <ArrowLink href={slides[activeSlide].href} light>
              {slides[activeSlide].action}
            </ArrowLink>
          )}
        </div>
        {activeSlide === 0 && (
          <ArrowLink href={slides[activeSlide].href} light>
            {slides[activeSlide].action}
          </ArrowLink>
        )}
      </div>
      <aside className="hero-stat">
        <strong>25+</strong>
        <span>Anos de<br />Experiência</span>
        <b>250+</b>
        <span>Projectos<br />Concluídos</span>
        <small>Luanda, Angola<br />Projectos em todo o país e além</small>
      </aside>
      <button
        className="hero-slider-control hero-slider-previous"
        type="button"
        onClick={() => move(-1)}
        aria-label="Imagem anterior"
      >
        <ArrowLeft size={19} />
      </button>
      <button
        className="hero-slider-control hero-slider-next"
        type="button"
        onClick={() => move(1)}
        aria-label="Imagem seguinte"
      >
        <ArrowRight size={19} />
      </button>
    </section>
  );
}

export default function HomePage({
  introComplete,
  reducedMotion,
}: {
  introComplete: boolean;
  reducedMotion: boolean;
}) {
  const [selected, setSelected] = useState<Project | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const closeProject = useCallback(() => setSelected(null), []);
  const openProject = useCallback((project: Project, trigger: HTMLElement) => {
    returnFocusRef.current = trigger;
    setSelected(project);
  }, []);
  const featuredProject = projects.find((project) => project.featured);
  const featuredImage = featuredProject?.gallery[0];
  const services = [
    { icon: <DraftingCompass />, name: 'Design Arquitectónico', desc: 'Projectos inovadores e funcionais.' },
    { icon: <Layers3 />, name: 'Design de Interiores', desc: 'Beleza e conforto em harmonia.' },
    { icon: <House />, name: 'Projectos Residenciais', desc: 'A casa que se adapta à sua vida.' },
    { icon: <Gem />, name: 'Projectos Comerciais', desc: 'Espaços que impulsionam negócios.' },
    { icon: <Ruler />, name: 'Projectos Industriais', desc: 'Soluções robustas e eficientes.' },
    { icon: <Compass />, name: 'Planeamento & Consultoria', desc: 'Apoio especializado em cada etapa.' },
  ];

  return (
    <>
      <HomeSlider introComplete={introComplete} reducedMotion={reducedMotion} />
      <section className="home-about section-frame">
        <div className="home-about-copy">
          <Eyebrow>Sobre a Delta Yetu</Eyebrow>
          <h2>Inspirada por propósito.<br />Movida pelo design.</h2>
          <p>
            A Delta Yetu é uma parceira de confiança em arquitectura e design de interiores,
            dedicada a criar espaços funcionais, elegantes e sustentáveis. Acreditamos que um
            bom design melhora a forma de viver, trabalhar e conviver — adaptado ao seu mundo.
          </p>
          <div className="mini-values">
            <span><Gem />Design de Excelência<small>Qualidade em cada detalhe.</small></span>
            <span><Sparkles />Design Atemporal<small>Soluções que perduram.</small></span>
            <span><Check />Experiência Comprovada<small>Compromisso com a excelência.</small></span>
          </div>
          <ArrowLink href="/sobre">Saiba Mais Sobre Nós</ArrowLink>
        </div>
        <div className="home-about-image">
          <img
            src="/images/portfolio/interior-sala-lareira-01.webp"
            alt="Sala de estar contemporânea com lareira, sofá e luz natural."
            loading="lazy"
          />
          <div><Eyebrow>Desde</Eyebrow><strong>2000</strong><span>Projectando espaços extraordinários</span></div>
        </div>
      </section>
      <section className="home-services section-frame">
        <SectionTitle eyebrow="Os nossos serviços" title={<>Soluções completas<br />para cada espaço.</>} />
        <div className="service-strip">
          {services.map((service) => (
            <a
              href="/servicos"
              className="service-mini"
              key={service.name}
              data-testid={`link-service-${service.name.toLowerCase().replaceAll(' ', '-')}`}
            >
              <span>{service.icon}</span>
              <strong>{service.name}</strong>
              <small>{service.desc}</small>
              <i><ArrowRight size={13} /></i>
            </a>
          ))}
        </div>
      </section>
      <section className="home-projects section-frame">
        <div className="inline-heading">
          <SectionTitle eyebrow="Projecto em destaque" title={<>Espaços que inspiram<br />o nosso design.</>} />
          <ArrowLink href="/projetos">Explorar Todos os Projectos</ArrowLink>
        </div>
        <div className="home-project-grid">
          {projects.slice(0, 4).map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
              compact
              onOpen={(trigger) => openProject(project, trigger)}
            />
          ))}
        </div>
      </section>
      {featuredProject && (
        <section className="featured-project section-frame">
          <div>
            <Eyebrow>Projecto em destaque</Eyebrow>
            <h2>{featuredProject.name}</h2>
            <p>{featuredProject.description || featuredProject.summary}</p>
            <ul>
              <li><MapPin />{featuredProject.place}</li>
              {featuredProject.area && <li><Ruler />Área: {featuredProject.area}</li>}
            </ul>
            <button
              className="arrow-link"
              data-testid="button-open-featured-project"
              onClick={(event) => openProject(featuredProject, event.currentTarget)}
              type="button"
            >
              Ver Projecto <span><ArrowRight size={15} /></span>
            </button>
          </div>
          <img
            src={featuredImage?.kind === 'image' ? featuredImage.src || featuredProject.img : featuredProject.img}
            alt={featuredImage?.alt || featuredProject.alt}
            loading="lazy"
          />
        </section>
      )}
      <ConsultationBand />
      <ProjectDialog
        project={selected}
        projects={projects}
        onClose={closeProject}
        onProjectChange={setSelected}
        returnFocusRef={returnFocusRef}
      />
    </>
  );
}
