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
      ) : (
        <span className="btn btn-sm btn-disabled" aria-disabled="true">
          <Icon name="github" size={15} /> GitHub · Coming Soon
        </span>
      )}

      {links.caseStudy ? (
        <a href={links.caseStudy} target="_blank" rel="noreferrer" className="btn btn-sm">
          <Icon name="doc" size={15} /> Case Study
        </a>
      ) : (
        <span className="btn btn-sm btn-disabled" aria-disabled="true">
          <Icon name="doc" size={15} /> Case Study · Coming Soon
        </span>
      )}
    </div>
  );
}

function ProjectCard({ p }) {
  return (
    <article className={`proj-card ${p.featured ? "proj-featured" : ""} reveal`} data-reveal>
      <div className="proj-top">
        <div className="proj-head">
          <h3 className="proj-name">{p.name}</h3>
          <span className={`badge ${statusClass[p.status] || ""}`}>{p.status}</span>
        </div>
        <p className="proj-blurb">{p.blurb}</p>
      </div>

      <div className="proj-body">
        <div className="proj-block">
          <span className="proj-label">Problem</span>
          <p>{p.problem}</p>
        </div>
        <div className="proj-block">
          <span className="proj-label">What I built</span>
          <p>{p.built}</p>
        </div>

        <div className="proj-stack">
          {p.stack.map((t) => (
            <span key={t} className="pill">
              {t}
            </span>
          ))}
        </div>

        <ul className="proj-highlights">
          {p.highlights.map((h) => (
            <li key={h}>
              <Icon name="check" size={15} className="hl-check" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="proj-signals">
          {p.signals.map((s) => (
            <span key={s} className="signal-tag">
              {s}
            </span>
          ))}
        </div>

        {p.meta && p.meta.length > 0 ? (
          <div className="proj-meta">
            {p.meta.map((m) => (
              <span key={m} className="proj-meta-item">
                {m}
              </span>
            ))}
          </div>
        ) : null}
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
          <span className="eyebrow">Featured Work</span>
          <h2 className="section-title">Projects that ship, not class demos</h2>
          <p className="section-sub">
            Live products, paid client work, and open-source contributions — each one
            spanning frontend, backend, data, and real users.
          </p>
        </div>

        <div className="proj-grid">
          {featured.map((p) => (
            <ProjectCard key={p.id} p={p} />
          ))}
        </div>

        {more.length > 0 ? (
          <>
            <h3 className="proj-more-title reveal" data-reveal>
              More open-source &amp; community work
            </h3>
            <div className="proj-grid proj-grid-more">
              {more.map((p) => (
                <ProjectCard key={p.id} p={p} />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
}
