import { useCallback, useRef, useState } from 'react';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { Link, useRoute } from 'wouter';
import { ProjectDialog } from '@/components/project-dialog';
import {
  ConsultationBand,
  Eyebrow,
  ProjectCard,
  SectionTitle,
} from '@/components/site-content';
import NotFound from '@/pages/not-found';
import { projects, type Project } from '@/data/site';
import { services } from '@/data/services';

export default function ServiceCategoryPage() {
  const [, params] = useRoute('/servicos/:slug');
  const service = services.find((item) => item.slug === params?.slug);
  const categoryProjects = service?.projectCategory
    ? projects.filter((project) => project.category === service.projectCategory)
    : [];
  const [selected, setSelected] = useState<Project | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const closeProject = useCallback(() => setSelected(null), []);
  const openProject = useCallback((project: Project, trigger: HTMLElement) => {
    returnFocusRef.current = trigger;
    setSelected(project);
  }, []);

  if (!service) return <NotFound />;

  const isIndustrial = service.slug === 'industriais';
  const isConsulting = service.projectCategory === null;

  return (
    <>
      <section
        className="relative isolate min-h-[370px] overflow-hidden border-b border-[var(--hairline)] sm:min-h-[420px]"
        data-testid={`section-service-hero-${service.slug}`}
      >
        <img
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src={service.image}
          alt={service.alt}
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-[#100e0c]/95 via-[#100e0c]/65 to-[#100e0c]/15"
        />
        <div className="section-frame relative flex min-h-[370px] flex-col justify-end py-12 sm:min-h-[420px] sm:py-16">
          <Eyebrow>{service.filterLabel}</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-[var(--serif)] text-4xl font-medium leading-tight text-[var(--cream)] sm:text-6xl">
            {service.name}
          </h1>
          <p
            className="mt-4 max-w-2xl text-sm leading-7 text-[#e0d8ce] sm:text-base"
            data-testid={`text-service-description-${service.slug}`}
          >
            {service.description}
          </p>
        </div>
      </section>

      <section className="section-frame py-10 sm:py-14">
        {isIndustrial ? (
          <div
            className="mx-auto max-w-3xl rounded-xl border border-[var(--hairline)] bg-[#1b1916] px-6 py-9 text-center sm:px-10 sm:py-12"
            data-testid="empty-industrial-projects"
          >
            <MapPin aria-hidden="true" className="mx-auto size-7 text-[var(--gold)]" />
            <h2 className="mt-4 font-[var(--serif)] text-3xl text-[var(--cream)]">
              Projectos industriais — em breve
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--muted-cream)]">
              Estamos a preparar soluções robustas para projectos que exigem desempenho,
              segurança e escala.
            </p>
            <Link
              className="arrow-link mx-auto mt-6"
              href="/contacto"
              data-testid="link-contact-industrial"
            >
              Falar sobre o seu projecto <span><ArrowRight size={15} /></span>
            </Link>
          </div>
        ) : isConsulting ? (
          <div
            className="mx-auto max-w-4xl rounded-xl border border-[var(--hairline)] bg-[#1b1916] p-6 sm:p-10"
            data-testid="service-consulting-details"
          >
            <Eyebrow>Etapas do apoio</Eyebrow>
            <h2 className="mt-3 font-[var(--serif)] text-3xl text-[var(--cream)]">
              Acompanhamento em cada fase.
            </h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <article className="border-t border-white/10 pt-4">
                <Check aria-hidden="true" className="size-5 text-[var(--gold)]" />
                <h3 className="mt-3 text-sm font-semibold text-[var(--cream)]">Viabilidade</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-cream)]">
                  Analisamos necessidades, condicionantes e opções antes de avançar.
                </p>
              </article>
              <article className="border-t border-white/10 pt-4">
                <Check aria-hidden="true" className="size-5 text-[var(--gold)]" />
                <h3 className="mt-3 text-sm font-semibold text-[var(--cream)]">
                  Acompanhamento técnico
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-cream)]">
                  Prestamos apoio técnico ao longo do desenvolvimento do projecto.
                </p>
              </article>
            </div>
            <Link
              className="arrow-link mt-7"
              href="/contacto"
              data-testid="link-contact-consulting"
            >
              Falar sobre o seu projecto <span><ArrowRight size={15} /></span>
            </Link>
          </div>
        ) : categoryProjects.length > 0 ? (
          <>
            <div className="mb-6">
              <SectionTitle
                eyebrow="Projectos da categoria"
                title={`${service.filterLabel} em destaque.`}
                copy="Cada projecto reflecte necessidades, contexto e escolhas próprias."
              />
            </div>
            <div
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
              data-testid={`grid-service-projects-${service.slug}`}
            >
              {categoryProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  onOpen={(trigger) => openProject(project, trigger)}
                />
              ))}
            </div>
          </>
        ) : (
          <div
            className="mx-auto max-w-3xl rounded-xl border border-[var(--hairline)] bg-[#1b1916] px-6 py-9 text-center"
            data-testid={`empty-service-projects-${service.slug}`}
          >
            <h2 className="font-[var(--serif)] text-3xl text-[var(--cream)]">
              Novos projectos em breve.
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted-cream)]">
              Estamos a preparar exemplos desta categoria. Fale connosco sobre a sua ideia.
            </p>
            <Link className="arrow-link mx-auto mt-6" href="/contacto">
              Falar connosco <span><ArrowRight size={15} /></span>
            </Link>
          </div>
        )}

        <nav
          aria-label="Navegar pelos serviços"
          className="mt-12 border-t border-white/10 pt-7"
          data-testid="service-category-navigation"
        >
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[.16em] text-[var(--muted-cream)]">
            Explorar serviços
          </h2>
          <div className="flex flex-wrap gap-2">
            {services.map((item) => (
              <Link
                aria-current={item.slug === service.slug ? 'page' : undefined}
                className={`rounded-full border px-4 py-2 text-xs transition ${
                  item.slug === service.slug
                    ? 'border-[var(--gold)] bg-[var(--gold)] text-[#171411]'
                    : 'border-white/15 text-[var(--cream)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                }`}
                data-testid={`link-service-category-${item.slug}`}
                href={`/servicos/${item.slug}`}
                key={item.slug}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      </section>

      <ConsultationBand />
      <ProjectDialog
        project={selected}
        projects={categoryProjects}
        onClose={closeProject}
        onProjectChange={setSelected}
        returnFocusRef={returnFocusRef}
      />
    </>
  );
}
