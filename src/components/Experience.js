import React from "react";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">Where I've worked &amp; contributed</h2>
          <p className="section-sub">
            AI evaluation, open-source engineering, mobile product work, and teaching —
            beyond the classroom.
          </p>
        </div>

        <div className="exp-timeline">
          {experience.map((e) => (
            <div key={e.company + e.role} className="exp-item reveal" data-reveal>
              <div className="exp-marker" aria-hidden="true">
                <span className="exp-dot" />
              </div>
              <div className="exp-content card">
                <div className="exp-head">
                  <div className="exp-head-text">
                    <h3 className="exp-company">{e.company}</h3>
                    <span className="exp-period">{e.period}</span>
                  </div>
                  {e.logo ? (
                    <span className="exp-logo">
                      <img src={e.logo} alt={`${e.company} logo`} loading="lazy" />
                    </span>
                  ) : null}
                </div>
                <p className="exp-role">{e.role}</p>
                <ul className="exp-points">
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
