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

export default function ProjectsPage() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const [category, setCategory] = useState('Todos');
  const [locationFilter, setLocationFilter] = useState('Todas as Localizações');
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const selectedSlug = new URLSearchParams(search).get('projeto');
  const selected = projects.find((project) => project.slug === selectedSlug) ?? null;
  const categories = ['Todos', 'Arquitectura', 'Interiores', 'Hospitalidade', 'Residencial'];
  const filtered = projects.filter(
    (project) =>
      (category === 'Todos' || project.type === category) &&
      (locationFilter === 'Todas as Localizações' || project.place.includes(locationFilter)),
  );
  const closeProject = useCallback(() => navigate('/projetos'), [navigate]);
  const openProject = useCallback((project: (typeof projects)[number], trigger: HTMLElement) => {
    returnFocusRef.current = trigger;
    navigate(`/projetos?projeto=${encodeURIComponent(project.slug)}`);
  }, [navigate]);
  const changeProject = useCallback((project: (typeof projects)[number]) => {
    navigate(`/projetos?projeto=${encodeURIComponent(project.slug)}`);
  }, [navigate]);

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
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? 'filter-active' : ''}
                onClick={() => setCategory(item)}
                data-testid={`button-filter-${item.toLowerCase()}`}
              >
                {item}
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
            <button onClick={() => { setCategory('Todos'); setLocationFilter('Todas as Localizações'); }}>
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
