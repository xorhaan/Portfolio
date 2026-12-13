import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';

export const email = 'ssrohaan178@gmail.com';

export function ResumeLink() {
  return (
    <a className="button outline-button" href="https://drive.google.com/drive/folders/1X5CBzZxcyMRSiu7u1w-vdxJuXVBU0T8m?usp=sharing" target="_blank" rel="noreferrer">
      Resume <FiArrowUpRight />
    </a>
  );
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <a className="icon-link" aria-label="GitHub" href="https://github.com/xorhaan" target="_blank" rel="noreferrer">
        <FaGithub />
      </a>
      <a className="icon-link" aria-label="LinkedIn" href="https://www.linkedin.com/in/r0h-a-a-n/" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>
    </div>
  );
}
