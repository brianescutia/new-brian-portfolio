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
            The stack behind the projects and experience above — grouped for quick scanning.
          </p>
        </div>

        <div className="skill-rows">
          {skills.map((group) => (
            <div key={group.category} className="skill-row reveal" data-reveal>
              <span className="skill-cat">{group.category}</span>
              <div className="skill-items">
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
