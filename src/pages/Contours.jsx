import { useEffect, useRef } from 'react';

export default function Contours() {
  const layer = useRef(null);

  useEffect(() => {
    const surface = layer.current;
    const motion = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let x = 0;
    let y = 0;

    function paint() {
      frame = 0;
      surface.style.setProperty('--x', x + 'px');
      surface.style.setProperty('--y', y + 'px');
      surface.classList.add('lit');
    }

    function follow(event) {
      if (!motion.matches || event.pointerType === 'touch') return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function fade() {
      cancelAnimationFrame(frame);
      frame = 0;
      surface.classList.remove('lit');
    }

    window.addEventListener('pointermove', follow, { passive: true });
    window.addEventListener('blur', fade);
    document.documentElement.addEventListener('pointerleave', fade);
    motion.addEventListener('change', fade);
    return () => {
      fade();
      window.removeEventListener('pointermove', follow);
      window.removeEventListener('blur', fade);
      document.documentElement.removeEventListener('pointerleave', fade);
      motion.removeEventListener('change', fade);
    };
  }, []);

  return (
    <div className="contours" ref={layer} aria-hidden="true">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="contour-color" x1="0" x2="1">
            <stop stopColor="#ff7645" />
            <stop offset=".5" stopColor="#a084ff" />
            <stop offset="1" stopColor="#ff7645" />
          </linearGradient>
          <g id="curves" stroke="url(#contour-color)">
            {Array.from({ length: 36 }, (_, i) => (
              <path key={i} d={`M -10 ${720 + i * 10}
                C 340 ${490 + i * 15}, 450 ${1140 - i * 6}, 880 ${730 - i * 5}
                S 1190 ${180 + i * 11}, 1450 ${110 + i * 13}`} />
            ))}
          </g>
        </defs>
        <use href="#curves" opacity=".16" />
      </svg>
      <svg className="contour-light" viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none">
        <use href="#curves" opacity=".55" />
      </svg>
    </div>
  );
}
