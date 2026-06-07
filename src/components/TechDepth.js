import React from "react";
import { techDepth } from "../data/skills";
import Icon from "./Icon";

export default function TechDepth() {
  return (
    <section className="section" id="systems">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Technical Depth</span>
          <h2 className="section-title">Full-Stack Systems I've Built</h2>
          <p className="section-sub">
            The concrete pieces recruiters ask about — frontend, backend, databases,
            auth, testing, deployment, and AI — grounded in real projects.
          </p>
        </div>

        <div className="depth-grid">
          {techDepth.map((d) => (
            <div key={d.title} className="depth-card card reveal" data-reveal>
              <h3 className="depth-title">{d.title}</h3>
              <ul className="depth-list">
                {d.points.map((pt) => (
                  <li key={pt}>
                    <Icon name="check" size={14} className="hl-check" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
