import React from "react";
import { links, resume } from "../data/profile";
import Icon from "./Icon";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-card card reveal" data-reveal>
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let's build something</h2>
          <p className="contact-copy">
            Interested in working together or reviewing one of my projects? I'm open to
            software engineering internships, full-stack roles, AI/product engineering
            work, and local freelance web projects.
          </p>

          <div className="contact-actions">
            <a href={links.mailto} className="btn btn-primary">
              <Icon name="mail" size={16} /> Email Me
            </a>
            <a href={links.github} target="_blank" rel="noreferrer" className="btn">
              <Icon name="github" size={16} /> GitHub
            </a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn">
              <Icon name="linkedin" size={16} /> LinkedIn
            </a>
            <a
              href={resume.href}
              {...(resume.external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="btn"
            >
              <Icon name={resume.icon} size={16} /> {resume.label}
            </a>
          </div>

          <p className="contact-direct">
            Or reach me directly at{" "}
            <a href={`mailto:${links.email}`} className="contact-email">
              {links.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
