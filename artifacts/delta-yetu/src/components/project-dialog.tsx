import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type RefObject,
  type TouchEvent,
} from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  MessageCircle,
  Ruler,
  X,
} from 'lucide-react';
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  whatsappLink,
  type Project,
  type ProjectGalleryItem,
} from '@/data/site';

interface ProjectDialogProps {
  project: Project | null;
  projects: Project[];
  onClose: () => void;
  onProjectChange: (project: Project) => void;
  returnFocusRef: RefObject<HTMLElement | null>;
}

function FloorPlanPlaceholder({ thumbnail = false }: { thumbnail?: boolean }) {
  return (
    <svg
      aria-hidden={thumbnail}
      aria-label={thumbnail ? undefined : 'Representação esquemática de uma planta baixa'}
      className="h-full w-full"
      role={thumbnail ? undefined : 'img'}
      viewBox="0 0 900 560"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="900" height="560" fill="#201d19" />
      <g fill="none" stroke="#d9c59f" strokeWidth="9">
        <path d="M130 95h640v370H130z" />
        <path d="M430 95v370M130 290h300M430 250h340M590 250v215" />
      </g>
      <g fill="none" stroke="#9b8a6c" strokeWidth="3">
        <path d="M250 95v42M300 95v42M130 180h42M130 220h42M770 145h-45M770 190h-45M520 465v-42M565 465v-42M250 465v-42M305 465v-42" />
        <path d="M178 156h190v90H178zM475 130h250v90H475zM465 285h95v140h-95zM620 285h125v140H620zM175 320h210v105H175z" />
      </g>
      {!thumbnail && (
        <g fill="#cbb994" fontFamily="sans-serif" fontSize="18" letterSpacing="2">
          <text x="223" y="205">SALA</text>
          <text x="545" y="185">QUARTOS</text>
          <text x="210" y="378">COZINHA</text>
          <text x="630" y="365">PÁTIO</text>
        </g>
      )}
    </svg>
  );
}

function createFallbackGalleryItem(project: Project): ProjectGalleryItem {
  return {
    kind: 'image',
    src: project.img,
    alt: project.alt,
    caption: project.description || project.summary,
  };
}

export function ProjectDialog({
  project,
  projects,
  onClose,
  onProjectChange,
  returnFocusRef,
}: ProjectDialogProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  const gallery = useMemo(
    () => project
      ? (project.gallery.length > 0 ? project.gallery : [createFallbackGalleryItem(project)])
      : [],
    [project],
  );
  const safeImageIndex = Math.min(imageIndex, Math.max(gallery.length - 1, 0));
  const activeImage = gallery[safeImageIndex];
  const hasMultipleImages = gallery.length > 1;

  const sameCategoryProjects = useMemo(
    () => project
      ? projects.filter((item) => item.category === project.category)
      : [],
    [project, projects],
  );
  const projectIndex = project
    ? sameCategoryProjects.findIndex((item) => item.slug === project.slug)
    : -1;
  const previousProject = projectIndex >= 0 && sameCategoryProjects.length > 1
    ? sameCategoryProjects[(projectIndex - 1 + sameCategoryProjects.length) % sameCategoryProjects.length]
    : null;
  const nextProject = projectIndex >= 0 && sameCategoryProjects.length > 1
    ? sameCategoryProjects[(projectIndex + 1) % sameCategoryProjects.length]
    : null;

  const changeImage = useCallback((step: number) => {
    if (gallery.length < 2) return;
    setImageIndex((current) => (current + step + gallery.length) % gallery.length);
  }, [gallery.length]);

  useEffect(() => {
    setImageIndex(0);
    touchStart.current = null;
  }, [project?.slug]);

  useEffect(() => {
    if (!project || gallery.length < 2) return;
    const nextImage = gallery[(safeImageIndex + 1) % gallery.length];
    if (nextImage?.kind !== 'image' || !nextImage.src) return;
    const preloadedImage = new Image();
    preloadedImage.src = nextImage.src;
  }, [gallery, project, safeImageIndex]);

  useEffect(() => {
    if (!project || !hasMultipleImages) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        changeImage(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        changeImage(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeImage, hasMultipleImages, project]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches.item(0);
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches.item(0);
    touchStart.current = null;
    if (!start || !touch) return;

    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;
    if (Math.abs(distanceX) > 48 && Math.abs(distanceX) > Math.abs(distanceY) * 1.25) {
      changeImage(distanceX < 0 ? 1 : -1);
    }
  };

  const whatsappHref = useMemo(() => {
    if (!project) return whatsappLink;
    const link = new URL(whatsappLink);
    link.searchParams.set(
      'text',
      `Olá, gostaria de marcar uma consulta sobre o projecto ${project.name}.`,
    );
    return link.toString();
  }, [project]);

  return (
    <Dialog
      open={project !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      {project && activeImage && (
        <DialogPortal>
          <DialogOverlay className="bg-[rgba(8,7,6,.82)] backdrop-blur-md" />
          <DialogPrimitive.Content
            aria-describedby={descriptionId}
            aria-labelledby={titleId}
            aria-modal="true"
            className="fixed left-1/2 top-1/2 z-[51] flex max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] max-w-6xl -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto rounded-2xl border border-[var(--hairline)] bg-[#1c1916] text-[var(--cream)] shadow-[0_25px_90px_rgba(0,0,0,0.55)] outline-none sm:max-h-[calc(100dvh-48px)] sm:w-[calc(100vw-48px)] lg:flex-row lg:overflow-hidden"
            onCloseAutoFocus={(event) => {
              if (returnFocusRef.current?.isConnected) {
                event.preventDefault();
                returnFocusRef.current.focus();
              }
            }}
            role="dialog"
          >
            <section className="min-w-0 flex-1 bg-[#141210]">
              <div
                className="relative aspect-[16/10] max-h-[58dvh] min-h-52 overflow-hidden bg-[#201d19] touch-pan-y sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[620px]"
                data-testid="project-gallery-stage"
                onTouchCancel={() => { touchStart.current = null; }}
                onTouchEnd={handleTouchEnd}
                onTouchStart={handleTouchStart}
              >
                {activeImage.kind === 'planta' ? (
                  <FloorPlanPlaceholder />
                ) : activeImage.src ? (
                  <img
                    alt={activeImage.alt}
                    className="h-full w-full select-none object-cover"
                    data-testid={`image-project-${project.slug}-${safeImageIndex + 1}`}
                    draggable={false}
                    src={activeImage.src}
                  />
                ) : (
                  <FloorPlanPlaceholder />
                )}

                {hasMultipleImages && (
                  <>
                    <button
                      aria-label="Imagem anterior"
                      className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/55 text-white transition hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] sm:left-5 sm:size-12"
                      data-testid="button-previous-image"
                      onClick={() => changeImage(-1)}
                      type="button"
                    >
                      <ArrowLeft size={19} />
                    </button>
                    <button
                      aria-label="Imagem seguinte"
                      className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/55 text-white transition hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)] sm:right-5 sm:size-12"
                      data-testid="button-next-image"
                      onClick={() => changeImage(1)}
                      type="button"
                    >
                      <ArrowRight size={19} />
                    </button>
                  </>
                )}
              </div>

              <div className="flex min-h-12 items-center justify-between gap-4 border-t border-white/10 px-4 py-3 text-xs sm:px-6">
                <p
                  aria-live="polite"
                  className="min-w-0 truncate text-[var(--muted-cream)]"
                  data-testid="text-project-image-caption"
                >
                  {activeImage.caption}
                </p>
                <span
                  className="shrink-0 font-medium tabular-nums text-[var(--gold)]"
                  data-testid="text-project-image-count"
                >
                  {safeImageIndex + 1} / {gallery.length}
                </span>
              </div>

              {hasMultipleImages && (
                <div
                  aria-label="Imagens do projecto"
                  className="flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-3 sm:px-6"
                  data-testid="project-gallery-thumbnails"
                  role="group"
                >
                  {gallery.map((image, index) => (
                    <button
                      aria-label={`Mostrar imagem ${index + 1}: ${image.caption}`}
                      aria-pressed={index === safeImageIndex}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border transition sm:h-20 sm:w-28 ${
                        index === safeImageIndex
                          ? 'border-[var(--gold)] ring-1 ring-[var(--gold)]'
                          : 'border-white/15 opacity-70 hover:opacity-100'
                      }`}
                      data-testid={`button-project-thumbnail-${project.slug}-${index + 1}`}
                      key={`${project.slug}-${index}`}
                      onClick={() => setImageIndex(index)}
                      type="button"
                    >
                      {image.kind === 'planta' ? (
                        <FloorPlanPlaceholder thumbnail />
                      ) : image.thumbnail || image.src ? (
                        <img
                          alt=""
                          className="h-full w-full object-cover"
                          loading="lazy"
                          src={image.thumbnail || image.src}
                        />
                      ) : (
                        <span className="grid h-full place-items-center text-[10px]">Sem imagem</span>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section className="flex min-w-0 flex-col p-5 sm:p-7 lg:w-[360px] lg:shrink-0 lg:overflow-y-auto">
              <div className="flex items-start justify-between gap-5">
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-[.2em] text-[var(--gold)]">
                    {project.type}
                  </span>
                  <DialogTitle
                    className="mt-2 font-[var(--serif)] text-3xl font-medium leading-tight text-[var(--cream)] sm:text-4xl"
                    data-testid="text-project-name"
                    id={titleId}
                  >
                    {project.name}
                  </DialogTitle>
                </div>
                <DialogClose asChild>
                  <button
                    aria-label="Fechar detalhes do projecto"
                    className="grid size-10 shrink-0 place-items-center rounded-full border border-white/20 text-[var(--cream)] transition hover:border-[var(--gold)] hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
                    data-testid="button-close-project"
                    type="button"
                  >
                    <X size={18} />
                  </button>
                </DialogClose>
              </div>

              <DialogDescription
                className="mt-5 text-sm leading-7 text-[var(--muted-cream)]"
                data-testid="text-project-description"
                id={descriptionId}
              >
                {project.description || project.summary}
              </DialogDescription>

              <dl className="mt-6 grid grid-cols-1 gap-3 border-y border-white/10 py-5 text-sm">
                <div className="flex items-center gap-3">
                  <MapPin aria-hidden="true" className="size-4 shrink-0 text-[var(--gold)]" />
                  <div>
                    <dt className="sr-only">Localização</dt>
                    <dd data-testid="text-project-location">{project.place}</dd>
                  </div>
                </div>
                {project.area && (
                  <div className="flex items-center gap-3">
                    <Ruler aria-hidden="true" className="size-4 shrink-0 text-[var(--gold)]" />
                    <div className="flex items-baseline gap-1.5">
                      <dt className="text-xs text-[var(--muted-cream)]">Área</dt>
                      <dd data-testid="text-project-area">{project.area}</dd>
                    </div>
                  </div>
                )}
                {project.year && (
                  <div className="flex items-center gap-3">
                    <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-[var(--gold)]" />
                    <div className="flex items-baseline gap-1.5">
                      <dt className="text-xs text-[var(--muted-cream)]">Ano</dt>
                      <dd data-testid="text-project-year">{project.year}</dd>
                    </div>
                  </div>
                )}
              </dl>

              {(previousProject || nextProject) && (
                <nav aria-label="Navegar entre projectos da mesma categoria" className="mt-5 grid grid-cols-2 gap-2">
                  {previousProject ? (
                    <button
                      aria-label={`Projecto anterior: ${previousProject.name}`}
                      className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-2 text-xs text-[var(--cream)] transition hover:border-[var(--gold)] hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
                      data-testid="button-previous-project"
                      onClick={() => onProjectChange(previousProject)}
                      type="button"
                    >
                      <ArrowLeft aria-hidden="true" size={14} />
                      <span>Projecto anterior</span>
                    </button>
                  ) : <span />}
                  {nextProject ? (
                    <button
                      aria-label={`Projecto seguinte: ${nextProject.name}`}
                      className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-2 text-xs text-[var(--cream)] transition hover:border-[var(--gold)] hover:text-[var(--gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
                      data-testid="button-next-project"
                      onClick={() => onProjectChange(nextProject)}
                      type="button"
                    >
                      <span>Projecto seguinte</span>
                      <ArrowRight aria-hidden="true" size={14} />
                    </button>
                  ) : <span />}
                </nav>
              )}

              <a
                className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-center text-xs font-semibold text-[#171411] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
                data-testid="link-consult-project"
                href={whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                <MessageCircle aria-hidden="true" size={17} />
                Marcar consulta sobre este projecto
              </a>
            </section>
          </DialogPrimitive.Content>
        </DialogPortal>
      )}
    </Dialog>
  );
}
