import type { Project } from "../types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="card">
      <img src={project.image} alt={`Screenshot of ${project.title}`} />
      <div className="card-body">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p className="tools">{project.tools}</p>
        <a href={project.href}>View project</a>
      </div>
    </article>
  );
}