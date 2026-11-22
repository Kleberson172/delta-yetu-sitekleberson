import { ArrowRight, Users } from 'lucide-react';
import { Link } from 'wouter';
import {
  ArrowLink,
  ConsultationBand,
  Eyebrow,
  SectionTitle,
} from '@/components/site-content';

export default function AboutPage() {
  const team = [
    { name: 'Rita S. Mota', role: 'Director Criativo', img: '/images/team-rita.jpg' },
    { name: 'Jorge C. Silva', role: 'Arquitecta Sénior', img: '/images/team-jorge.jpg' },
    { name: 'Marta F. Noa', role: 'Gestor de Projectos', img: '/images/team-marta.jpg' },
  ];

  return (
    <>
      <section
        className="about-hero hero-image"
        style={{ backgroundImage: "url('/images/portfolio/fachada-hilux-jardim-tropical.webp')" }}
      >
        <div className="hero-scrim" />
        <div className="about-hero-copy">
          <Eyebrow>Sobre a Delta Yetu</Eyebrow>
          <h1>Espaços pensados<br />para permanecer.</h1>
          <p>
            Na Delta Yetu acreditamos que a arquitectura vai além de construir espaços. Criamos
            ambientes residenciais com significado, onde a estética, a funcionalidade e o bem-estar
            se unem para uma vida melhor.
          </p>
          <ArrowLink href="#historia" light>Conheça a nossa história</ArrowLink>
          <span className="hero-caption">ARQUITECTURA&nbsp;&nbsp; | &nbsp;&nbsp;INTERIORES&nbsp;&nbsp; | &nbsp;&nbsp;PESSOAS&nbsp;&nbsp; | &nbsp;&nbsp;UM FUTURO MELHOR</span>
        </div>
        <aside className="mission-card">
          <Eyebrow>A nossa missão</Eyebrow>
          <h3>Transformar espaços em lugares com significado, através de design excepcional, qualidade e compromisso com as pessoas.</h3>
          <Eyebrow>Os nossos valores</Eyebrow>
          {[
            'Intenção|Cada projecto nasce de um propósito real.',
            'Matéria|Valorizamos materiais autênticos e soluções intemporais.',
            'Permanência|Criamos espaços que resistem ao tempo e melhoram vidas.',
          ].map((value, index) => (
            <div className="value-row" key={value}>
              <span>0{index + 1}</span>
              <p>
                <b>{value.split('|')[0]}</b>
                <small>{value.split('|')[1]}</small>
              </p>
            </div>
          ))}
        </aside>
      </section>
      <section className="about-intro section-frame">
        <SectionTitle
          eyebrow="Quem somos"
          title={<>Arquitectura com<br />propósito.</>}
          copy="A Delta Yetu é um estúdio de arquitectura e design de interiores dedicado a criar espaços residenciais que combinam beleza, funcionalidade e bem-estar. Com uma equipa multidisciplinar, desenvolvemos projectos que respeitam o contexto, as pessoas e o futuro, sempre com um olhar atento aos detalhes."
        />
        <div className="intro-visual">
          <img
            src="/images/portfolio/interior-sala-jantar-madeira-01.webp"
            alt="Sala de estar e jantar com madeira natural e detalhes contemporâneos."
            loading="lazy"
          />
          <div className="stat-row">
            <span><b>25+</b><small>Anos de Experiência</small></span>
            <span><b>250+</b><small>Projectos Concluídos</small></span>
            <span><b>100%</b><small>Compromisso com a Qualidade</small></span>
          </div>
        </div>
      </section>
      <section className="history section-frame" id="historia">
        <div><Eyebrow>A nossa história</Eyebrow><h2>Uma jornada construída<br />com confiança.</h2></div>
        <p>Desde 2000, a Delta Yetu tem vindo a transformar ideias em espaços reais, construindo uma reputação baseada em rigor, criatividade e relações duradouras. Cada projecto é uma nova oportunidade de fazer a diferença na vida das pessoas.</p>
        <ArrowLink href="/projetos">A nossa história</ArrowLink>
      </section>
      <section className="team-section section-frame">
        <div className="team-intro">
          <Eyebrow>A nossa equipa</Eyebrow>
          <h2>Talento que faz a diferença.</h2>
          <p>Arquitectos, designers e profissionais dedicados a criar soluções extraordinárias para cada cliente.</p>
          <Link href="/contacto" className="outlined-link" data-testid="link-join-team">
            Junte-se a nós <ArrowRight size={14} />
          </Link>
        </div>
        <div className="team-list">
          {team.map((member) => (
            <article className="team-card" key={member.name}>
              <img src={member.img} alt={member.name} loading="lazy" />
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </article>
          ))}
        </div>
        <div className="team-note">
          <Users />
          <h3>Construímos melhores espaços ao seu lado.</h3>
          <ArrowLink href="/contacto">Junte-se a nós</ArrowLink>
        </div>
      </section>
      <ConsultationBand />
    </>
  );
}
