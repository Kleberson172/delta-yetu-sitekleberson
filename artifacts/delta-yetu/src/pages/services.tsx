import {
  ArrowRight,
  Gem,
  Handshake,
  House,
  Layers3,
  Leaf,
  MapPin,
  Ruler,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'wouter';
import { services, type ServiceIconKey } from '@/data/services';
import {
  ArrowLink,
  ConsultationBand,
  Eyebrow,
  SectionTitle,
} from '@/components/site-content';

const serviceIcons = {
  residential: House,
  commercial: Gem,
  interiors: Layers3,
  industrial: Ruler,
  consulting: Users,
} satisfies Record<ServiceIconKey, LucideIcon>;

export default function ServicesPage() {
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
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <Link
                href={`/servicos/${service.slug}`}
                className="service-card"
                key={service.slug}
                data-testid={`link-service-card-${service.slug}`}
              >
                <img src={service.image} alt={service.alt} loading="lazy" />
                <div>
                  <span className="service-icon"><Icon /></span>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className="service-card-cta">
                    Saiba Mais <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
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
