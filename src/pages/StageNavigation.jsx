import { useLayoutEffect, useState } from 'react';
import { FiArrowDown } from 'react-icons/fi';

function currentStage(stages) {
  // Use the top of each section, even when its contents are taller than the viewport.
  const middle = window.innerHeight / 2;
  const next = stages.findIndex(stage => stage.getBoundingClientRect().top > middle);
  return next < 0 ? stages.length - 1 : Math.max(0, next - 1);
}

export default function StageNavigation() {
  const [next, setNext] = useState(null);

  useLayoutEffect(() => {
    const root = document.documentElement;
    const stages = Array.from(document.querySelectorAll('[data-stage]'));
    const header = document.querySelector('.site-header');
    root.classList.add('staged');
    let gesture;
    let fallback;
    const debug = document.createElement('output');
    debug.style.cssText = 'position:fixed;bottom:10px;left:10px';
    document.body.append(debug);

    function update() {
      setNext(stages[currentStage(stages) + 1] || null);
    }

    // Let the browser handle every wheel event. If a short flick snaps back
    // to its starting section, finish the step without blocking the next one.
    function wheel(event) {
      debug.textContent = 'wheel ' + event.deltaY + ' position ' + window.scrollY;
      if (event.ctrlKey || event.metaKey || event.shiftKey ||
          Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const direction = Math.sign(event.deltaY);
      const distance = Math.abs(event.deltaY) * (event.deltaMode ? 16 : 1);
      if (!gesture || gesture.direction !== direction || distance > gesture.last * 2 + 8) {
        gesture = { index: currentStage(stages), direction, distance: 0 };
      }
      gesture.last = distance;
      gesture.distance += distance;
      clearTimeout(fallback);
      fallback = setTimeout(() => {
        const { index, distance } = gesture;
        debug.textContent += ' distance ' + distance + ' from ' + index + ' to ' + currentStage(stages) + ' at ' + window.scrollY;
        gesture = null;
        if (distance < 18 || currentStage(stages) !== index) return;
        if (stages[index].offsetHeight > window.innerHeight - header.offsetHeight + 2) return;
        stages[index + direction]?.scrollIntoView({ block: direction > 0 ? 'start' : 'end' });
      }, 100);
    }

    function keyboard(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
          event.target.closest?.('input, textarea, select, [contenteditable], [role="slider"]')) return;
      const direction = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[event.key];
      if (!direction) return;
      const index = currentStage(stages);
      const bounds = stages[index].getBoundingClientRect();
      // On short screens allow ordinary scrolling within an oversized section.
      if (direction > 0 ? bounds.bottom > window.innerHeight + 2 : bounds.top < header.offsetHeight - 2) {
        return;
      }
      const destination = stages[index + direction];
      if (!destination) return;
      event.preventDefault();
      if (!event.repeat) destination.scrollIntoView({ block: direction > 0 ? 'start' : 'end' });
    }

    update();
    window.addEventListener('wheel', wheel, { passive: true });
    window.addEventListener('keydown', keyboard);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      debug.remove();
      root.classList.remove('staged');
      clearTimeout(fallback);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', keyboard);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  if (!next) return null;
  return (
    <button className="next-stage" onClick={() => next.scrollIntoView()}>
      <span>Next</span> {next.dataset.stage} <FiArrowDown aria-hidden="true" />
    </button>
  );
}
