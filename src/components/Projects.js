import React from "react";
import { projects } from "../data/projects";
import Icon from "./Icon";

const statusClass = {
  LIVE: "badge-live",
  MVP: "badge-mvp",
  "CLIENT WORK": "badge-client",
  "OPEN SOURCE": "badge-oss",
  "TEAM PROJECT": "badge-team",
  COMMUNITY: "badge-community",
};

function ProjectLinks({ links }) {
  // Only render a button when its link actually exists — no disabled
  // "Coming Soon" placeholders.
  if (!links.live && !links.github && !links.caseStudy) return null;

  return (
    <div className="proj-links">
      {links.live ? (
        <a href={links.live} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary">
          <Icon name="external" size={15} /> Live Site
        </a>
      ) : null}

      {links.github ? (
        <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-sm">
          <Icon name="github" size={15} /> GitHub
        </a>
      ) : null}

      {links.caseStudy ? (
        <a href={links.caseStudy} target="_blank" rel="noreferrer" className="btn btn-sm">
          <Icon name="doc" size={15} /> Case Study
        </a>
      ) : null}
    </div>
  );
}

// Desktop browser-window frame around a project screenshot. Clickable when
// there's a live site to open.
function BrowserFrame({ shot, name, live }) {
  const inner = (
    <div className="browser-frame">
      <div className="browser-bar">
        <span className="browser-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="browser-url">{shot.url}</span>
      </div>
      <div className="browser-viewport">
        <img
          src={shot.src}
          alt={`${name} — live product screenshot`}
          className="browser-shot"
          loading="lazy"
        />
      </div>
    </div>
  );

  return live ? (
    <a
      href={live}
      target="_blank"
      rel="noreferrer"
      className="browser-link"
      aria-label={`Open ${name} live site`}
    >
      {inner}
    </a>
  ) : (
    inner
  );
}

function FlagshipRow({ p, reverse }) {
  return (
    <article className={`flagship ${reverse ? "flagship-reverse" : ""} reveal`} data-reveal>
      <div className="flagship-media">
        <BrowserFrame shot={p.shot} name={p.name} live={p.links.live} />
      </div>

      <div className="flagship-body">
        <div className="flagship-head">
          <h3 className="flagship-name">{p.name}</h3>
          <span className={`badge ${statusClass[p.status] || ""}`}>{p.status}</span>
        </div>

        <p className="flagship-blurb">{p.blurb}</p>

        <div className="proj-stack">
          {p.stack.map((t) => (
            <span key={t} className="pill">
              {t}
            </span>
          ))}
        </div>

        <ul className="proj-highlights">
          {p.highlights.slice(0, 4).map((h) => (
            <li key={h}>
              <Icon name="check" size={15} className="hl-check" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <ProjectLinks links={p.links} />
      </div>
    </article>
  );
}

function CompactCard({ p }) {
  return (
    <article className="compact-card reveal" data-reveal>
      <div className="compact-head">
        <h4 className="compact-name">{p.name}</h4>
        <span className={`badge ${statusClass[p.status] || ""}`}>{p.status}</span>
      </div>

      <p className="compact-blurb">{p.blurb}</p>

      <div className="proj-stack compact-stack">
        {p.stack.slice(0, 5).map((t) => (
          <span key={t} className="pill">
            {t}
          </span>
        ))}
      </div>

      <ProjectLinks links={p.links} />
    </article>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Selected Work</span>
          <h2 className="section-title">Projects that ship, not class demos</h2>
          <p className="section-sub">
            Live products, paid client work, and open-source contributions — each spanning
            frontend, backend, data, and real users.
          </p>
        </div>

        <div className="flagships">
          {featured.map((p, i) => (
            <FlagshipRow key={p.id} p={p} reverse={i % 2 === 1} />
          ))}
        </div>

        {more.length > 0 ? (
          <>
            <h3 className="proj-more-title reveal" data-reveal>
              More work — open source, client &amp; ML
            </h3>
            <div className="proj-compact-grid">
              {more.map((p) => (
                <CompactCard key={p.id} p={p} />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
