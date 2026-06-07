import React from "react";
import { profile, links } from "../data/profile";
import Icon from "./Icon";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-brand">Brian Escutia</span>
          <span className="footer-tag">
            Software Engineer · UC Davis CS · {profile.graduation}
          </span>
        </div>
        <div className="footer-links">
          <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Icon name="github" size={18} />
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Icon name="linkedin" size={18} />
          </a>
          <a href={links.mailto} aria-label="Email">
            <Icon name="mail" size={18} />
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} Brian Escutia. Built with React.</span>
      </div>
    </footer>
  );
}
