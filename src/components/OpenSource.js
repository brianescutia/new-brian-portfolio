import React from "react";
import { community } from "../data/skills";
import { leadership } from "../data/experience";

export default function OpenSource() {
  return (
    <section className="section opensource-section" id="open-source">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Open Source &amp; Community</span>
          <h2 className="section-title">Building in the open, giving back</h2>
          <p className="section-sub">
            Real production-style open-source workflows and consistent community work —
            a differentiator beyond solo projects.
          </p>
        </div>

        <div className="os-grid">
          {community.map((c) => (
            <div key={c.name} className="os-card card reveal" data-reveal>
              <div className="os-head">
                <h3 className="os-name">{c.name}</h3>
                <span className="os-tag">{c.tag}</span>
              </div>
              <p className="os-note">{c.note}</p>
            </div>
          ))}
        </div>

        <div className="leadership reveal" data-reveal>
          <h3 className="leadership-title">Leadership &amp; Community</h3>
          <div className="leadership-grid">
            {leadership.map((l) => (
              <div key={l.org} className="leadership-item">
                <span className="leadership-org">{l.org}</span>
                <span className="leadership-role">{l.role}</span>
                <span className="leadership-note">{l.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
