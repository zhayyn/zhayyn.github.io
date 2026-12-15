import { useMemo, useState } from 'react';
import { ExternalLink, FolderGit2, Sparkles } from 'lucide-react';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';

interface ProjectCatalogProps {
  projects: ProjectItem[];
}

type FilterOption = 'Semua' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['Semua', 'Web', 'Infrastruktur', 'AI/Automation'];

export function ProjectCatalog({ projects }: ProjectCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('Semua');

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      Semua: projects.length,
      Web: projects.filter((p) => p.categories.includes('Web')).length,
      Infrastruktur: projects.filter((p) => p.categories.includes('Infrastruktur')).length,
      'AI/Automation': projects.filter((p) => p.categories.includes('AI/Automation')).length,
    };
    return map;
  }, [projects]);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'Semua') return projects;
    return projects.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter, projects]);

  return (
    <section id="projects" className="mx-auto max-w-6xl border-t border-slate-800/80 px-4 py-16 sm:px-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
            01 // Project Catalog
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Proyek Unggulan & Sistem Publik
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Dikurasi dari audit portofolio di{' '}
            <code className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-xs text-slate-200">
              src/data/projects.json
            </code>{' '}
            mencakup aplikasi web, infrastruktur kontainer/edge, dan otomasi AI.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter kategori proyek">
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(category)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-sky-400 bg-sky-400/15 text-sky-300'
                    : 'border-slate-800 bg-[#0F1624] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <span>{category}</span>
                <span className="font-mono text-[11px] opacity-75">({counts[category]})</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0F1624] p-6 transition-colors hover:border-slate-700"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FolderGit2 className="h-4 w-4 text-sky-400" />
                  <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                </div>
                {project.flagship && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    Flagship
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.summary}</p>

              <p className="mt-3 rounded-lg border border-slate-800/90 bg-[#090D16]/80 px-3 py-2 font-mono text-xs text-emerald-300">
                {project.highlight}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-4 text-xs font-medium">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-sky-300"
              >
                <span>Repository GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-400 transition-colors hover:text-sky-300"
                >
                  <span>{project.demoLabel || 'Demo'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
