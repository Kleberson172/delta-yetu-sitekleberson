import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  consultationLink,
  email,
  phone,
  phoneLink,
  projects,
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
  onOpen: () => void;
  compact?: boolean;
}) {
  return (
    <button
      className={`project-card ${project.wide && !compact ? 'project-wide' : ''}`}
      onClick={onOpen}
      data-testid={`button-project-${project.name.toLowerCase().replaceAll(' ', '-')}`}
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

export function ProjectDialog({
  project,
  onClose,
  onMove,
}: {
  project: Project;
  onClose: () => void;
  onMove: (step: number) => void;
}) {
  const pointerStart = useRef<{ x: number; y: number; axis: 'x' | 'y' | null } | null>(null);
  const swipeTimer = useRef<number | null>(null);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [transitionDisabled, setTransitionDisabled] = useState(false);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onMove(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onMove(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose, onMove]);

  useEffect(() => {
    const currentIndex = projects.findIndex((item) => item.name === project.name);
    [-1, 1].forEach((step) => {
      const image = new Image();
      image.src = projects[(currentIndex + step + projects.length) % projects.length].img;
    });
  }, [project.name]);

  useEffect(() => () => {
    if (swipeTimer.current !== null) window.clearTimeout(swipeTimer.current);
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest('button, a')) return;
    pointerStart.current = { x: event.clientX, y: event.clientY, axis: null };
    setDragging(false);
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is optional; the gesture still works while over the dialog.
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const start = pointerStart.current;
    if (!start) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.axis && Math.max(Math.abs(dx), Math.abs(dy)) > 10) {
      start.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (start.axis === 'x') setDragging(true);
    }
    if (start.axis === 'x') {
      setDragX(dx);
      event.preventDefault();
    }
  };

  const finishPointer = () => {
    const start = pointerStart.current;
    if (start?.axis === 'x') {
      const distance = dragX;
      if (Math.abs(distance) > 64) {
        const direction = Math.sign(distance);
        setDragging(false);
        setDragX(direction * (window.innerWidth + 64));
        swipeTimer.current = window.setTimeout(() => {
          setTransitionDisabled(true);
          onMove(distance < 0 ? 1 : -1);
          setDragX(-direction * (window.innerWidth + 64));
          requestAnimationFrame(() => requestAnimationFrame(() => {
            setTransitionDisabled(false);
            setDragX(0);
          }));
        }, 220);
      } else {
        setDragX(0);
      }
    }
    pointerStart.current = null;
    if (!start || start.axis !== 'x' || Math.abs(dragX) <= 64) setDragging(false);
  };

  return (
    <div className="dialog-scrim" role="presentation" onClick={onClose}>
      <section
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
        onClick={(event) => event.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointer}
        onPointerCancel={() => {
          pointerStart.current = null;
          setDragX(0);
          setDragging(false);
        }}
      >
        <button
          className="dialog-close"
          onClick={onClose}
          aria-label="Fechar detalhes"
          data-testid="button-close-project"
        >
          <X size={20} />
        </button>
        <div className={`project-dialog-media ${dragging ? 'is-dragging' : ''}`}>
          <img
            src={project.img}
            alt={project.alt}
            draggable={false}
            style={{
              transform: `translateX(${dragX}px)`,
              transition: dragging || transitionDisabled ? 'none' : undefined,
            }}
          />
        </div>
        <div className="dialog-content">
          <Eyebrow>{project.type} / {project.place}</Eyebrow>
          <h2 id="dialog-title">{project.name}</h2>
          <p id="dialog-description">{project.summary}</p>
        </div>
      </section>
    </div>
  );
}
