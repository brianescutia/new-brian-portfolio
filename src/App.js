import React from "react";
import "./App.css";
import useReveal from "./hooks/useReveal";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SignalStrip from "./components/SignalStrip";
import Projects from "./components/Projects";
import TechDepth from "./components/TechDepth";
import Process from "./components/Process";
import Experience from "./components/Experience";
import OpenSource from "./components/OpenSource";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  useReveal();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SignalStrip />
        <Projects />
        <TechDepth />
        <Process />
        <Experience />
        <OpenSource />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
