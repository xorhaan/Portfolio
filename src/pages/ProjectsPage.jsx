import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { projects, repository } from '../projects';

function Gallery({ project }) {
  const [index, setIndex] = useState(0);
  const { name, screenshots, cover } = project;
  if (!screenshots.length) return <img className="cover" src={cover} width="1120" height="630" alt="" />;

  function move(step) {
    setIndex(current => (current + step + screenshots.length) % screenshots.length);
  }

  return (
    <div className="gallery" role="group" aria-label={`${name} screenshots`}>
      <a href={screenshots[index]} target="_blank" rel="noreferrer" title="Open full size">
        <img src={screenshots[index]} alt={`${name} screenshot ${index + 1}`} />
      </a>
      <div className="gallery-controls">
        <button className="icon-link" aria-label="Previous image" onClick={() => move(-1)}><FiArrowLeft /></button>
        <span aria-live="polite">{index + 1} / {screenshots.length}</span>
        <button className="icon-link" aria-label="Next image" onClick={() => move(1)}><FiArrowRight /></button>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="page">
      <h1>Projects<span>.</span></h1>
      {projects.map(project => (
        <article className="project-row" key={project.slug}>
          <Gallery project={project} />
          <div>
            <small>{project.stack.join(' / ')}</small>
            <h2>{project.name}</h2>
            <p>{project.summary} {project.details}</p>
            <div className="project-links">
              <Link className="text-link" to={`/blog/${project.slug}`}>Read case study <FiArrowRight /></Link>
              <a className="text-link" href={repository(project)} target="_blank" rel="noreferrer">
                <FaGithub /> GitHub
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
