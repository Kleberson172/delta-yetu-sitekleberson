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
      className={`project-card group relative flex w-full flex-col justify-end overflow-hidden rounded-xl border border-white/15 bg-[#191715] text-left transition-transform duration-300 hover:-translate-y-1 hover:border-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)] ${
        compact ? 'min-h-[190px] sm:min-h-[210px]' : 'min-h-[230px] md:min-h-[250px]'
      } ${project.wide && !compact ? 'project-wide' : ''}`}
      onClick={(event) => onOpen(event.currentTarget)}
      data-project-slug={project.slug}
      data-testid={`button-project-${project.slug}`}
      type="button"
    >
      <img
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        src={project.img}
        alt={project.alt}
        loading="lazy"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent"
      />
      <span className="relative z-10 flex flex-col gap-1.5 p-4 sm:p-5">
        <small className="text-[9px] font-semibold uppercase tracking-[.18em] text-[var(--gold)]">
          {project.type}
        </small>
        <strong className="font-[var(--serif)] text-lg font-medium leading-tight text-[var(--cream)] sm:text-xl">
          {project.name}
        </strong>
        <span className="flex items-center gap-1.5 text-[11px] text-[#ded4c5]">
          <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-[var(--gold)]" />
          {project.place}
        </span>
        <span className="line-clamp-2 text-xs leading-relaxed text-[var(--muted-cream)]">
          {project.summary}
        </span>
      </span>
      <span
        aria-hidden="true"
        className="absolute bottom-4 right-4 grid size-9 place-items-center rounded-full border border-[var(--gold)] bg-black/35 text-[var(--cream)] transition-colors group-hover:bg-[var(--gold)] group-hover:text-[#171411] sm:bottom-5 sm:right-5"
      >
        <ArrowRight size={16} />
      </span>
    </button>
  );
}
