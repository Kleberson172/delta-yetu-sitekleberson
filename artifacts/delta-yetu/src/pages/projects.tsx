import { useCallback, useState } from 'react';
import { ChevronDown, Compass, MapPin } from 'lucide-react';
import {
  ConsultationBand,
  Eyebrow,
  ProjectCard,
  ProjectDialog,
} from '@/components/site-content';
import { projects, type Project } from '@/data/site';

export default function ProjectsPage() {
  const [category, setCategory] = useState('Todos');
  const [location, setLocation] = useState('Todas as Localizações');
  const [selected, setSelected] = useState<Project | null>(null);
  const categories = ['Todos', 'Arquitectura', 'Interiores', 'Hospitalidade', 'Residencial'];
  const filtered = projects.filter(
    (project) =>
      (category === 'Todos' || project.type === category) &&
      (location === 'Todas as Localizações' || project.place.includes(location)),
  );
  const closeProject = useCallback(() => setSelected(null), []);
  const moveProject = useCallback((step: number) => {
    setSelected((current) => {
      if (!current) return current;
      return projects[(projects.indexOf(current) + step + projects.length) % projects.length];
    });
  }, []);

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
              value={location}
              onChange={(event) => setLocation(event.target.value)}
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
                onOpen={() => setSelected(project)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-projects">
            <Compass />
            <h3>Nenhum projecto nesta selecção.</h3>
            <p>Experimente outra categoria ou localização.</p>
            <button onClick={() => { setCategory('Todos'); setLocation('Todas as Localizações'); }}>
              Ver todos os projectos
            </button>
          </div>
        )}
      </section>
      <ConsultationBand />
      {selected && (
        <ProjectDialog project={selected} onClose={closeProject} onMove={moveProject} />
      )}
    </>
  );
}
