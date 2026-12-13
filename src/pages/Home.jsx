import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa';
import { projects, repository } from '../projects';
import { Bio } from './About';
import Hero from './Hero';

export default function Home() {
  return (
    <>
      <Hero />
      <section id="projects" className="home-section" data-stage="Projects">
        <div className="section-heading">
          <h2>Selected projects</h2>
          <Link className="text-link" to="/projects">View all<span> projects</span> <FiArrowRight /></Link>
        </div>
        <div className="project-grid">
          {projects.map(project => (
            <article className="project-card" key={project.slug}>
              <Link to={`/blog/${project.slug}`}>
                <div className="cover">
                  <img src={project.cover} width="1120" height="630" alt="" />
                </div>
                <h3>{project.name} <FiArrowUpRight /></h3>
              </Link>
              <a className="icon-link" href={repository(project)} target="_blank" rel="noreferrer" aria-label={`${project.name} on GitHub`}>
                <FaGithub />
              </a>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>
      <Bio compact />
    </>
  );
}
