import { useState } from 'react';
import {
  FLAGSHIP_PROJECTS,
  PROJECT_TRACK_FILTERS,
  SECONDARY_PROJECTS,
  type ProjectTrack,
} from '../data/projects';
import { ArrowUpRight, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

export default function ProjectsCatalog() {
  const [filter, setFilter] = useState<'all' | ProjectTrack>('all');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const matches = (tracks: ProjectTrack[]) =>
    filter === 'all' || tracks.includes(filter);

  const visibleFlagship = FLAGSHIP_PROJECTS.filter((p) => matches(p.tracks));
  const visibleSecondary = SECONDARY_PROJECTS.filter((p) => matches(p.tracks));

  const toggleSecondary = (slug: string) => {
    setExpanded((prev) => ({ ...prev, [slug]: !prev[slug] }));
  };

  return (
    <div className="space-y-12">
      {/* Segmented Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="ds-segmented" role="tablist" aria-label="Filter projects by track">
          {PROJECT_TRACK_FILTERS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={filter === opt.id}
              onClick={() => setFilter(opt.id)}
              className="ds-segmented-btn"
            >
              {opt.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
          {visibleFlagship.length + visibleSecondary.length} shown
        </span>
      </div>

      {/* Flagship Grid */}
      {visibleFlagship.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-3">
            <h2 className="font-display text-xl font-medium text-[var(--text)]">
              Flagship research & builds
            </h2>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {visibleFlagship.length} projects
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {visibleFlagship.map((project) => {
              const href = project.externalHref ?? `/projects/${project.slug}`;
              return (
                <a
                  key={project.slug}
                  href={href}
                  className="ds-card-interactive p-6 flex flex-col justify-between gap-6 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="font-mono text-xs text-[var(--text-muted)]">
                          {project.award ? (
                            <span className="text-[var(--accent)]">3rd Place IEEE · {project.date}</span>
                          ) : (
                            project.date
                          )}
                        </div>
                        <h3 className="font-display text-lg font-medium text-[var(--text)] group-hover:text-[var(--brand-plum)] transition-colors">
                          {project.shortTitle}
                        </h3>
                      </div>
                      <ArrowUpRight
                        size={18}
                        strokeWidth={1.5}
                        className="text-[var(--text-muted)] group-hover:text-[var(--brand-plum)] shrink-0 transition-colors mt-1"
                      />
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {project.keyMetric && (
                      <div className="flex items-baseline justify-between border-t border-[var(--border)] pt-3">
                        <span className="font-mono text-sm font-medium text-[var(--accent)] tabular-nums">
                          {project.keyMetric.value}
                        </span>
                        <span className="text-xs text-[var(--text-muted)]">
                          {project.keyMetric.label}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span key={tech} className="ds-chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}

      {/* Secondary Expandable Projects */}
      {visibleSecondary.length > 0 && (
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-3">
            <h2 className="font-display text-xl font-medium text-[var(--text)]">
              Additional college projects
            </h2>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {visibleSecondary.length} projects
            </span>
          </div>

          <div className="ds-card divide-y divide-[var(--border)] overflow-hidden">
            {visibleSecondary.map((project) => {
              const isOpen = !!expanded[project.slug];
              return (
                <div key={project.slug}>
                  <button
                    type="button"
                    onClick={() => toggleSecondary(project.slug)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 hover:bg-[var(--surface-subtle)]/50 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-base font-medium text-[var(--text)]">
                          {project.title}
                        </h3>
                        <span className="font-mono text-xs text-[var(--text-muted)]">
                          {project.date}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)] truncate">
                        {project.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] shrink-0">
                      <span className="hidden sm:inline">{isOpen ? 'Hide' : 'Specs'}</span>
                      {isOpen ? (
                        <ChevronUp size={16} strokeWidth={1.5} />
                      ) : (
                        <ChevronDown size={16} strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[var(--border)] px-6 py-5 bg-[var(--bg)]/70 space-y-4">
                      <div className="grid gap-3 sm:grid-cols-3">
                        {project.specs.map((s) => (
                          <div
                            key={s.label}
                            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
                          >
                            <div className="text-xs font-mono text-[var(--text-muted)]">
                              {s.label}
                            </div>
                            <div className="text-xs font-mono text-[var(--text)] mt-1">
                              {s.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-line)] shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-2">
                          {project.stack.map((tech) => (
                            <span key={tech} className="ds-chip">
                              {tech}
                            </span>
                          ))}
                        </div>
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--brand-plum)] hover:opacity-80"
                          >
                            <span>View repository</span>
                            <ExternalLink size={14} strokeWidth={1.5} />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
