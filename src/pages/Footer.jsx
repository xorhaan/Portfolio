import { FiArrowUp, FiArrowUpRight } from 'react-icons/fi';
import { email, ResumeLink, SocialLinks } from './Links';

export default function Footer() {
  return (
    <footer id="contact" className="wrap" data-stage="Contact">
      <div className="contact-row">
        <div>
          <h2>Get in touch<span>.</span></h2>
          <a className="text-link" href={`mailto:${email}`}>{email} <FiArrowUpRight /></a>
        </div>
        <div className="footer-links">
          <ResumeLink />
          <SocialLinks />
        </div>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} Rohaan S S
        <a href="#root" className="text-link">Back to top <FiArrowUp /></a>
      </div>
    </footer>
  );
}
