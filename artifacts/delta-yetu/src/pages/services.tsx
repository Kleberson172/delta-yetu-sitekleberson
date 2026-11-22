import {
  ArrowRight,
  DraftingCompass,
  Gem,
  Handshake,
  House,
  Layers3,
  Leaf,
  MapPin,
  Ruler,
  Sparkles,
  Users,
} from 'lucide-react';
import { Link } from 'wouter';
import {
  ArrowLink,
  ConsultationBand,
  Eyebrow,
  SectionTitle,
} from '@/components/site-content';

export default function ServicesPage() {
  const services = [
    { icon: <DraftingCompass />, name: 'Arquitectura', text: 'Projectos inovadores e funcionais, com design contemporâneo e soluções adaptadas ao seu estilo de vida.', img: '/images/portfolio/fachada-casa-branca-tijolo.webp', alt: 'Fachada branca contemporânea com detalhe em tijolo.' },
    { icon: <Layers3 />, name: 'Interiores', text: 'Design de interiores que transforma ambientes em experiências, com harmonia, conforto e personalidade.', img: '/images/portfolio/interior-sala-jantar-01.webp', alt: 'Sala de refeições integrada com sala de estar e materiais naturais.' },
    { icon: <House />, name: 'Projectos Residenciais', text: 'Casas que inspiram, pensadas para o bem-estar da sua família, com soluções modernas e sustentáveis.', img: '/images/portfolio/patio-piscina-jardim-01.webp', alt: 'Pátio residencial com piscina e jardim tropical.' },
    { icon: <Gem />, name: 'Projectos Comerciais', text: 'Espaços que impulsionam o seu negócio, com design estratégico, funcionalidade e identidade de marca.', img: '/images/portfolio/comercial-cafe-tijolo-madeira.webp', alt: 'Café acolhedor com paredes de tijolo e mobiliário de madeira.' },
    { icon: <Ruler />, name: 'Projectos Industriais', text: 'Soluções robustas e eficientes para ambientes industriais, com foco em desempenho, segurança e escala.', img: '/images/portfolio/fachada-casa-seamless.webp', alt: 'Fachada contemporânea de moradia com volumes claros e jardim.' },
    { icon: <Users />, name: 'Planeamento & Consultoria', text: 'Apoio especializado em todas as fases do seu projecto, desde a viabilidade ao acompanhamento técnico.', img: '/images/portfolio/moradia-rooftop-carros-02.webp', alt: 'Moradia contemporânea com pérgola no terraço e carros à entrada.' },
  ];

  return (
    <>
      <section
        className="services-hero hero-image"
        style={{ backgroundImage: "url('/images/portfolio/fachada-garagem-iluminada.webp')" }}
      >
        <div className="hero-scrim" />
        <div className="services-hero-copy">
          <Eyebrow>Os nossos serviços</Eyebrow>
          <h1>IDEIAS QUE<br />CONSTROEM<br /><b>UM AMANHÃ<br />MELHOR.</b></h1>
          <p>Na Delta Yetu, oferecemos soluções completas em arquitectura e design, unindo criatividade, funcionalidade e excelência, para transformar espaços em experiências de vida únicas.</p>
          <ArrowLink href="/contacto" light>Fale Connosco</ArrowLink>
        </div>
        <div className="hero-promises">
          <span><Gem />Qualidade<br />em cada detalhe</span>
          <span><Leaf />Soluções<br />sustentáveis</span>
          <span><Handshake />Parceria<br />de confiança</span>
          <blockquote>“Arquitectura hoje.<br />Legado para sempre.”</blockquote>
        </div>
      </section>
      <section className="services-detail section-frame">
        <div className="service-heading">
          <SectionTitle eyebrow="Os nossos serviços" title="Soluções completas para cada espaço." />
          <p>Do conceito à execução, entregamos projectos que combinam beleza, funcionalidade e impacto, adaptados às necessidades de cada cliente.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.name}>
              <img src={service.img} alt={service.alt} loading="lazy" />
              <div>
                <span className="service-icon">{service.icon}</span>
                <h3>{service.name}</h3>
                <p>{service.text}</p>
                <Link href="/contacto" data-testid={`link-service-detail-${service.name.toLowerCase().replaceAll(' ', '-')}`}>
                  Saiba Mais <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="services-proof section-frame">
        <div className="proof-image" style={{ backgroundImage: "url('/images/portfolio/moradia-com-piscina-01.webp')" }} />
        <div className="proof-lead"><h2>Mais do que serviços,<br />entregamos confiança.</h2></div>
        <div className="proof-stat"><Users /><b>250+</b><span>Projectos<br />Concluídos</span></div>
        <div className="proof-stat"><Sparkles /><b>25+</b><span>Anos de<br />Experiência</span></div>
        <div className="proof-stat"><MapPin /><b>Em Todo<br />o País</b><span>Luanda e além</span></div>
        <div className="proof-stat"><Leaf /><b>Soluções<br />Sustentáveis</b><span>Para um futuro melhor</span></div>
      </section>
      <section className="process-section section-frame">
        <SectionTitle
          eyebrow="O nosso processo"
          title="Do seu sonho à realidade."
          copy="Um processo claro e colaborativo, pensado para garantir resultados excepcionais em cada etapa."
        />
        <div className="process-list">
          {[
            ['Conversa Inicial', 'Entendemos as suas necessidades e objectivos.'],
            ['Desenvolvimento', 'Criamos propostas e soluções personalizadas.'],
            ['Execução', 'Gerimos cada detalhe com rigor e transparência.'],
            ['Entrega', 'Transformamos ideias em espaços extraordinários.'],
          ].map(([title, text], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <div><b>{title}</b><p>{text}</p></div>
              <ArrowRight size={15} />
            </article>
          ))}
        </div>
      </section>
      <ConsultationBand />
    </>
  );
}
