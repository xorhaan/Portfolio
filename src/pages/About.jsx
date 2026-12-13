import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import LeetCode from './LeetCode';

const skills = {
  Languages: 'Go (Golang), Python, C, C++, TypeScript, Rust',
  'Backend and ML': 'FastAPI, Flask, PyTorch, TensorFlow',
  'Data and infrastructure': 'PostgreSQL, MongoDB, Redis, Docker, AWS',
};

export function Bio({ compact = false }) {
  return (
    <section className={compact ? 'home-section' : 'page'} data-stage="About me">
      {compact ? <div className="section-heading"><h2>About me</h2></div> : <h1>About me<span>.</span></h1>}
      <div className="about-grid">
        <div className="bio">
          <p>My work spans backend engineering, ML, and distributed systems. I’ve built recommendation engines and used Go to run concurrent jobs for time series analysis.</p>
          <p>I’m interested in performance engineering, especially how to reduce latency and memory use.</p>
          {compact && <Link className="text-link" to="/about">More about me <FiArrowRight /></Link>}
        </div>
        <dl>
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}><dt>{group}</dt><dd>{items}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <>
      <Bio />
      <LeetCode />
    </>
  );
}
