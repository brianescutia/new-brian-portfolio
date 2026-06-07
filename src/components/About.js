import React from "react";
import { profile } from "../data/profile";

const facts = [
  { label: "Focus", value: "Full-stack · AI/product · tools for students" },
  { label: "School", value: "UC Davis — Honors Computer Science" },
  { label: "Graduation", value: profile.graduation },
  { label: "From", value: "Arvin, California" },
  { label: "Languages", value: "English · Spanish (bilingual)" },
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-inner">
        <div className="about-main reveal" data-reveal>
          <span className="eyebrow">About</span>
          <h2 className="section-title">A builder who cares about access</h2>

          <blockquote className="about-quote">
            “I use software to expand access for communities like the one I grew up in.”
          </blockquote>

          <p className="about-copy">
            I'm a first-generation Computer Science student at UC Davis, from Arvin in
            California's Central Valley. I build full-stack products that solve real
            problems for students and local communities — from campus discovery tools to
            housing platforms — and I care about communicating clearly and shipping things
            people actually use.
          </p>
        </div>

        <div className="about-facts reveal" data-reveal>
          {facts.map((f) => (
            <div key={f.label} className="about-fact">
              <span className="about-fact-label">{f.label}</span>
              <span className="about-fact-value">{f.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
