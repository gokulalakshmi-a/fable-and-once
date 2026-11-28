"use client";

import { useState } from "react";
import Image from "next/image";
import Modal from "./ui/modal";
import ProjectCard from "./project-card";
import { PROJECTS } from "../data/projects";

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeProject = activeIndex === null ? null : PROJECTS[activeIndex];

  return (
    <section className="portfolio-section" id="work">
      <div className="portfolio-container">
        <div className="portfolio-heading">
          <div>
            <span className="portfolio-eyebrow">02 — SELECTED WORK</span>

            <h2>
              Ideas with
              <br />
              <span>intention.</span>
            </h2>
          </div>

          <p className="portfolio-intro">
            Every project begins with curiosity. Explore a collection of ideas
            shaped into meaningful visual experiences.
          </p>
        </div>

        <div className="portfolio-grid">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              onSelect={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <div className="portfolio-bottom">
          <span>INDEPENDENT THINKING. THOUGHTFUL MAKING.</span>
          <span>FABLE &amp; ONCE STUDIO</span>
        </div>
      </div>

      {activeProject && (
        <Modal
          label={activeProject.name}
          onClose={() => setActiveIndex(null)}
          overlayClassName="portfolio-modal"
          contentClassName="portfolio-modal-content"
          closeClassName="portfolio-close"
          closeLabel="Close project"
        >
          <Image
            src={activeProject.image}
            alt={activeProject.name}
            width={1200}
            height={900}
            sizes="(max-width: 768px) 90vw, 700px"
          />

          <span className="portfolio-category">{activeProject.category}</span>
          <h3>{activeProject.name}</h3>
          <p>{activeProject.description}</p>
          <span className="portfolio-concept-label">CONCEPT PROJECT</span>
        </Modal>
      )}
    </section>
  );
}
