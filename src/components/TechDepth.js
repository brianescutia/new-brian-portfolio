import React from "react";
import { techDepth, process } from "../data/skills";
import Icon from "./Icon";

// "How I Build" — merges the problem→ship loop with the full-stack
// capability breakdown so recruiters see approach + depth in one section.
export default function TechDepth() {
  return (
    <section className="section" id="systems">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">How I Build</span>
          <h2 className="section-title">From problem to shipped system</h2>
          <p className="section-sub">
            A simple loop — and the full-stack pieces behind it, grounded in real projects.
          </p>
        </div>

        <ol className="build-flow">
          {process.map((p) => (
            <li key={p.step} className="build-step reveal" data-reveal>
              <span className="build-step-num">{p.step}</span>
              <div className="build-step-text">
                <h3 className="build-step-title">{p.title}</h3>
                <p className="build-step-body">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="cap-list">
          {techDepth.map((d) => (
            <div key={d.title} className="cap-row reveal" data-reveal>
              <h3 className="cap-title">{d.title}</h3>
              <ul className="cap-points">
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
