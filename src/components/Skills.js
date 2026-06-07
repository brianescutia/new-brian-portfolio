import React from "react";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Skills</span>
          <h2 className="section-title">Tools &amp; technologies</h2>
          <p className="section-sub">
            Grouped for quick scanning — the stack behind the projects and experience above.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.category} className="skills-card card reveal" data-reveal>
              <h3 className="skills-category">{group.category}</h3>
              <div className="skills-items">
                {group.items.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
