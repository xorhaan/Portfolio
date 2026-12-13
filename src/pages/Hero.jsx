import { FiArrowDown } from 'react-icons/fi';
import { ResumeLink, SocialLinks } from './Links';
import CommandPrompt from './CommandPrompt';

export default function Hero() {
  return (
    <section className="hero" data-stage="Home">
      <div className="intro">
        <div className="eyebrow"><span aria-hidden="true">&gt;_</span> Software engineer</div>
        <h1>Hi, I’m<br /><span className="name">Rohaan</span><span>.</span></h1>
        <p>I build backend services in Go and work on machine learning and distributed systems.</p>
        <div className="hero-actions">
          <a className="button primary" href="#projects">View projects <FiArrowDown /></a>
          <ResumeLink />
          <SocialLinks />
        </div>
      </div>
      <CommandPrompt />
    </section>
  );
}
