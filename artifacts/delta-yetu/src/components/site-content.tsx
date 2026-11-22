import type { ReactNode } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  consultationLink,
  email,
  phone,
  phoneLink,
  whatsappLink,
  type Project,
} from '@/data/site';

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export function ArrowLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`arrow-link ${light ? 'arrow-light' : ''}`}
      data-testid={`link-cta-${href.replaceAll('/', '').replaceAll('#', '') || 'home'}`}
    >
      {children}
      <span><ArrowRight size={15} /></span>
    </Link>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: ReactNode;
  copy?: string;
}) {
  return (
    <div className="section-title">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function ConsultationBand() {
  return (
    <section className="consult-band">
      <div>
        <h2>Vamos criar algo extraordinário juntos.</h2>
        <p>Fale connosco e comece a transformar o seu espaço.</p>
        <div className="band-details">
          <a href={`tel:${phoneLink}`}><Phone />{phone}</a>
          <a href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle />WhatsApp</a>
          <a href={`mailto:${email}`}><Mail />{email}</a>
          <span><MapPin />Luanda, Angola</span>
        </div>
      </div>
      <a
        href={consultationLink}
        className="button-gold"
        target="_blank"
        rel="noreferrer"
        data-testid="link-consult-band"
      >
        Marcar Consulta <ArrowRight size={17} />
      </a>
    </section>
  );
}

export function ProjectCard({
  project,
  onOpen,
  compact = false,
}: {
  project: Project;
  onOpen: (trigger: HTMLButtonElement) => void;
  compact?: boolean;
}) {
  return (
    <button
      className={`project-card ${project.wide && !compact ? 'project-wide' : ''}`}
      onClick={(event) => onOpen(event.currentTarget)}
      data-project-slug={project.slug}
      data-testid={`button-project-${project.slug}`}
    >
      <img src={project.img} alt={project.alt} loading="lazy" />
      <span className="project-shade" />
      <span className="project-info">
        <small>{project.type}</small>
        <strong>{project.name}</strong>
        <span className="project-place"><MapPin size={13} />{project.place}</span>
      </span>
      <span className="circle-arrow"><ArrowRight size={17} /></span>
      {!compact && project.wide && <span className="project-summary">{project.summary}</span>}
    </button>
  );
}
