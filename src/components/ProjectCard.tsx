import { useId, useState } from 'react';
import { m } from 'motion/react';
import type { Project, ProjectLink } from '../content/projects';
import { ArrowUpRight } from './Icons';

function ExternalLink({ link }: { link: ProjectLink }) {
  return (
    <a className="text-link" href={link.href} rel="noopener noreferrer">
      {link.label}
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRight className="arrow" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </a>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="project__evidence">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

interface PanelProps {
  panelId: string;
  titleId: string;
  open: boolean;
  project: Project;
  moreLinks: readonly ProjectLink[];
}

function ProjectPanel({ panelId, titleId, open, project, moreLinks }: PanelProps) {
  const showFooter = moreLinks.length > 0 || Boolean(project.privateNote);
  return (
    <div id={panelId} className="project__panel" role="region" aria-labelledby={titleId} inert={!open}>
      <div className="project__panel-inner">
        <dl className="project__facts">
          <div>
            <dt className="meta">Problem statement</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt className="meta">Existing gaps</dt>
            <dd>{project.gaps}</dd>
          </div>
          <div>
            <dt className="meta">Solution</dt>
            <dd>{project.solution}</dd>
          </div>
          <div>
            <dt className="meta">Product decisions</dt>
            <dd>
              <BulletList items={project.decisions} />
            </dd>
          </div>
          <div className="project__facts-wide">
            <dt className="meta">What exists today</dt>
            <dd>
              <BulletList items={project.evidence} />
            </dd>
          </div>
        </dl>
        {showFooter ? (
          <div className="project__links">
            {moreLinks.length > 0 ? (
              <ul className="link-list">
                {moreLinks.map((link) => (
                  <li key={link.href}>
                    <ExternalLink link={link} />
                  </li>
                ))}
              </ul>
            ) : null}
            {project.privateNote ? <p className="project__note">{project.privateNote}</p> : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Expandable product card with uniform collapsed layout and structured PM case details. */
export default function ProjectCard({ project }: { project: Project }) {
  const uid = useId();
  const titleId = `${uid}-title`;
  const panelId = `${uid}-panel`;
  const [open, setOpen] = useState(false);
  const [primary, ...moreLinks] = project.links;
  const featuredClass = project.featured ? ' project--featured' : '';
  const openClass = open ? ' is-open' : '';

  return (
    <m.div className="moment__inner" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
      <article className={`card project${featuredClass}${openClass}`} aria-labelledby={titleId}>
        <div className="project__head">
          <div className="project__meta">
            <p className="project__id meta">
              {project.index} / {project.kind}
            </p>
            <p className="chip">{project.status}</p>
          </div>
          <h3 id={titleId} className="project__name">
            {project.name}
          </h3>
        </div>
        <p className="project__summary">{project.summary}</p>
        <ul className="tag-list project__tags" aria-label="Product focus areas">
          {project.tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        <div className="project__bar">
          <button
            type="button"
            className="project__toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="project__chevron" aria-hidden="true" />
            <span>{open ? 'Hide details' : 'Show details'}</span>
            <span className="sr-only"> for {project.name}</span>
          </button>
          <ExternalLink link={primary} />
        </div>
        <ProjectPanel panelId={panelId} titleId={titleId} open={open} project={project} moreLinks={moreLinks} />
      </article>
    </m.div>
  );
}
