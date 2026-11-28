import Image from "next/image";
import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  onSelect: () => void;
};

export default function ProjectCard({
  project,
  index,
  onSelect,
}: ProjectCardProps) {
  return (
    <button
      type="button"
      className={`portfolio-card portfolio-card-${index + 1}`}
      onClick={onSelect}
    >
      <div className="portfolio-image-wrap">
        <Image
          src={project.image}
          alt={project.name}
          width={1200}
          height={900}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="portfolio-image"
        />

        <span className="portfolio-view">Explore project ↗</span>
      </div>

      <div className="portfolio-card-info">
        <div>
          <span className="portfolio-category">{project.category}</span>
          <h3>{project.name}</h3>
        </div>

        <span className="portfolio-number">{project.number}</span>
      </div>
    </button>
  );
}
