import React from "react";
import { profile } from "../data/profile";

const facts = [
  { label: "Focus", value: "Full-stack · AI/product · tools for students" },
  { label: "School", value: "UC Davis — Honors Computer Science" },
  { label: "Graduation", value: profile.graduation },
  { label: "From", value: "Arvin, California" },
  { label: "Languages", value: "English · Spanish (native/bilingual)" },
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-inner">
        <div className="about-main reveal" data-reveal>
          <span className="eyebrow">About</span>
          <h2 className="section-title">A builder who cares about access</h2>
          <p className="about-copy">
            I'm a first-generation Computer Science student at UC Davis building
            full-stack products that solve practical problems for students and local
            communities. My work spans MERN applications, Firebase-backed mobile
            features, AI evaluation, open-source testing, and paid client websites.
          </p>
          <p className="about-copy">
            I care about building useful systems, communicating clearly, and using
            software to expand access for communities like the one I grew up in.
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
