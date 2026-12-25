import { useState } from 'react';
import {
  COURSEWORK,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
  TRACK_OPTIONS,
  type TrackId,
} from '../data/profile';
import { FLAGSHIP_PROJECTS } from '../data/projects';
import { Copy, Check, Mail, Printer, ArrowUpRight } from 'lucide-react';

export default function InteractiveResume() {
  const [track, setTrack] = useState<TrackId>('all');
  const [copied, setCopied] = useState(false);

  const isHighlighted = (tracks: string[]) =>
    track === 'all' || tracks.includes(track);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-8">
      {/* Toolbar */}
      <div className="ds-card p-5 no-print flex flex-col gap-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="font-mono text-xs text-[var(--text-muted)]">Highlight track</div>
            <div className="ds-segmented" role="tablist" aria-label="Filter resume by role track">
              {TRACK_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={track === opt.id}
                  onClick={() => setTrack(opt.id)}
                  className="ds-segmented-btn whitespace-nowrap"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0 md:self-end">
          <a href={PROFILE.resumeMailto} className="btn-primary btn-compact">
            <Mail size={16} strokeWidth={1.5} />
            <span>Email for full PDF</span>
          </a>
          <button type="button" onClick={handleCopy} className="btn-secondary btn-compact">
            {copied ? (
              <>
                <Check size={16} strokeWidth={1.5} className="text-[var(--positive)]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={16} strokeWidth={1.5} className="text-[var(--text-muted)]" />
                <span>Copy email</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary btn-compact"
            aria-label="Print web resume"
          >
            <Printer size={16} strokeWidth={1.5} className="text-[var(--text-muted)]" />
            <span>Print view</span>
          </button>
        </div>
        </div>
      </div>

      {/* Printable White Sheet Resume */}
      <article className="ds-panel p-8 sm:p-12 space-y-10">
        <header className="flex flex-col gap-4 border-b border-[var(--border-strong)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--text)]">
              {PROFILE.name}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              {EDUCATION.degree}, {EDUCATION.school} · {PROFILE.shortRole}
            </p>
          </div>
          <div className="text-xs font-mono text-[var(--text-secondary)] space-y-1 sm:text-right">
            <div>{PROFILE.location}</div>
            <div>{PROFILE.email}</div>
            <div>{PROFILE.githubHandle}</div>
            <div>{PROFILE.linkedinHandle}</div>
          </div>
        </header>

        <section className="space-y-3">
          <h3 className="font-mono text-xs text-[var(--accent)] font-medium border-b border-[var(--border)] pb-2">
            Education
          </h3>
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <div className="font-display text-base font-medium text-[var(--text)]">
                {EDUCATION.school}
              </div>
              <div className="text-sm text-[var(--text-secondary)]">
                {EDUCATION.degree} · {EDUCATION.honors.join(' · ')}
              </div>
            </div>
            <div className="font-mono text-xs text-[var(--text-muted)] shrink-0 tabular-nums">
              {EDUCATION.period} · {EDUCATION.location}
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h3 className="font-mono text-xs text-[var(--accent)] font-medium border-b border-[var(--border)] pb-2">
            Experience
          </h3>
          <div className="space-y-6">
            {EXPERIENCE.map((exp) => {
              const active = isHighlighted(exp.tracks);
              return (
                <div
                  key={exp.id}
                  className={`space-y-2 transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-35'
                  }`}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <span className="font-display text-base font-medium text-[var(--text)]">
                        {exp.role}
                      </span>
                      <span className="text-sm text-[var(--text-secondary)]">
                        {' '}— {exp.organization}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)] shrink-0 tabular-nums">
                      {exp.period} · {exp.location}
                    </span>
                  </div>
                  <ul className="space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-2 h-1 w-1 rounded-full bg-[var(--text-muted)] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-5">
          <h3 className="font-mono text-xs text-[var(--accent)] font-medium border-b border-[var(--border)] pb-2">
            Research & selected projects
          </h3>
          <div className="space-y-5">
            {FLAGSHIP_PROJECTS.filter((p) => p.slug !== 'spitefy').map((project) => {
              const active = isHighlighted(project.tracks);
              const href = project.externalHref ?? `/projects/${project.slug}`;
              return (
                <div
                  key={project.slug}
                  className={`space-y-1 transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-35'
                  }`}
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <a
                        href={href}
                        className="font-display text-base font-medium text-[var(--text)] hover:text-[var(--brand-plum)] transition-colors inline-flex items-center gap-1"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight size={14} strokeWidth={1.5} className="no-print text-[var(--text-muted)]" />
                      </a>
                      {project.award && (
                        <span className="font-mono text-[11px] text-[var(--accent)]">
                          ({project.award})
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)] shrink-0 tabular-nums">
                      {project.date}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{project.summary}</p>
                  <div className="font-mono text-xs text-[var(--text-muted)] pt-1">
                    {project.stack.join(' · ')}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="font-mono text-xs text-[var(--accent)] font-medium border-b border-[var(--border)] pb-2">
            Technical skills
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => {
              const active = isHighlighted(group.tracks);
              return (
                <div
                  key={group.id}
                  className={`space-y-1 transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-35'
                  }`}
                >
                  <div className="font-mono text-xs font-medium text-[var(--text)]">
                    {group.label}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {group.items.join(', ')}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="font-mono text-xs text-[var(--accent)] font-medium border-b border-[var(--border)] pb-2">
            Relevant coursework
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {COURSEWORK.map((course) => {
              const active = isHighlighted(course.tracks);
              return (
                <div
                  key={course.code}
                  className={`flex items-baseline justify-between gap-3 text-sm transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-30'
                  }`}
                >
                  <div className="min-w-0">
                    <span className="font-mono text-xs text-[var(--accent)] mr-2">
                      {course.code}
                    </span>
                    <span className="text-[var(--text-secondary)]">{course.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-muted)] shrink-0 tabular-nums">
                    {course.inProgress ? 'SP27' : course.term.replace('Fall ', 'FA').replace('Spring ', 'SP').replace(' 20', '')}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </article>
    </div>
  );
}
