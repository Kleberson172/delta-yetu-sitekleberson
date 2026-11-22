import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Compass, MapPin } from 'lucide-react';
import { useLocation, useSearch } from 'wouter';
import {
  ConsultationBand,
  Eyebrow,
  ProjectCard,
} from '@/components/site-content';
import { ProjectDialog } from '@/components/project-dialog';
import { projects } from '@/data/site';
import { services } from '@/data/services';

export default function ProjectsPage() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const [locationFilter, setLocationFilter] = useState('Todas as Localizações');
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const params = new URLSearchParams(search);
  const requestedCategory = params.get('categoria') ?? '';
  const filterCategories = [
    { slug: '', label: 'Todos' },
    ...services
      .filter((service) =>
        service.projectCategory &&
        projects.some((project) => project.category === service.projectCategory),
      )
      .map((service) => ({
        slug: service.projectCategory as string,
        label: service.filterLabel,
      })),
  ];
  const activeCategory = filterCategories.some((item) => item.slug === requestedCategory)
    ? requestedCategory
    : '';
  const selectedSlug = params.get('projeto');
  const selected = projects.find((project) => project.slug === selectedSlug) ?? null;
  const filtered = projects.filter(
    (project) =>
      (!activeCategory || project.category === activeCategory) &&
      (locationFilter === 'Todas as Localizações' || project.place.includes(locationFilter)),
  );
  const closeProject = useCallback(() => {
    const nextParams = new URLSearchParams(search);
    nextParams.delete('projeto');
    const query = nextParams.toString();
    navigate(query ? `/projetos?${query}` : '/projetos');
  }, [navigate, search]);
  const openProject = useCallback((project: (typeof projects)[number], trigger: HTMLElement) => {
    returnFocusRef.current = trigger;
    const nextParams = new URLSearchParams(search);
    nextParams.set('projeto', project.slug);
    navigate(`/projetos?${nextParams.toString()}`);
  }, [navigate, search]);
  const changeProject = useCallback((project: (typeof projects)[number]) => {
    const nextParams = new URLSearchParams(search);
    nextParams.set('projeto', project.slug);
    navigate(`/projetos?${nextParams.toString()}`);
  }, [navigate, search]);
  const changeCategory = useCallback((slug: string) => {
    const nextParams = new URLSearchParams(search);
    nextParams.delete('projeto');
    if (slug) nextParams.set('categoria', slug);
    else nextParams.delete('categoria');
    const query = nextParams.toString();
    navigate(query ? `/projetos?${query}` : '/projetos');
  }, [navigate, search]);

  useEffect(() => {
    if (!selected || returnFocusRef.current) return;
    returnFocusRef.current = document.querySelector<HTMLButtonElement>(
      `[data-project-slug="${selected.slug}"]`,
    );
  }, [selected?.slug]);

  return (
    <>
      <section className="portfolio-heading section-frame">
        <div>
          <Eyebrow>Portfólio</Eyebrow>
          <h1>Projectos que<br />definem espaços.</h1>
          <p>Arquitectura e interiores moldados em torno da visão de cada cliente.<br />Espaços com propósito, beleza e significado.</p>
        </div>
        <blockquote>“Mais do que edifícios,<br />criamos lugares para<br />uma vida melhor.<small>DELTA YETU<br />ARQUITECTURA &amp; SERVIÇOS</small></blockquote>
      </section>
      <section className="portfolio-section section-frame">
        <div className="portfolio-controls">
          <div className="category-filters" role="group" aria-label="Filtrar projectos por categoria">
            {filterCategories.map((item) => (
              <button
                key={item.slug || 'todos'}
                className={activeCategory === item.slug ? 'filter-active' : ''}
                onClick={() => changeCategory(item.slug)}
                aria-pressed={activeCategory === item.slug}
                data-testid={`button-filter-${item.slug || 'todos'}`}
                type="button"
              >
                {item.label}
              </button>
            ))}
          </div>
          <label className="location-select">
            <MapPin size={16} />
            <select
              value={locationFilter}
              onChange={(event) => setLocationFilter(event.target.value)}
              aria-label="Filtrar por localização"
              data-testid="select-location"
            >
              <option>Todas as Localizações</option>
              <option>Luanda</option>
              <option>Maputo</option>
            </select>
            <ChevronDown size={15} />
          </label>
        </div>
        {filtered.length ? (
          <div className="portfolio-grid">
            {filtered.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
                onOpen={(trigger) => openProject(project, trigger)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-projects">
            <Compass />
            <h3>Nenhum projecto nesta selecção.</h3>
            <p>Experimente outra categoria ou localização.</p>
            <button
              onClick={() => {
                changeCategory('');
                setLocationFilter('Todas as Localizações');
              }}
              type="button"
            >
              Ver todos os projectos
            </button>
          </div>
        )}
      </section>
      <ConsultationBand />
      <ProjectDialog
        project={selected}
        projects={projects}
        onClose={closeProject}
        onProjectChange={changeProject}
        returnFocusRef={returnFocusRef}
      />
    </>
  );
}
