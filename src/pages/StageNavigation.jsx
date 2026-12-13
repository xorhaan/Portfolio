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

    function update() {
      setNext(stages[currentStage(stages) + 1] || null);
    }

    function destination(direction) {
      const index = currentStage(stages);
      const bounds = stages[index].getBoundingClientRect();
      const top = header.offsetHeight;
      // Let the browser scroll through tall content until its edge is visible.
      if (bounds.height > window.innerHeight - top + 2 &&
          (direction > 0 ? bounds.bottom > window.innerHeight + 2 : bounds.top < top - 2)) return null;
      return stages[index + direction];
    }

    function step(target, direction) {
      target.scrollIntoView({ block: direction > 0 ? 'start' : 'end' });
    }

    function wheel(event) {
      if (!event.cancelable || event.defaultPrevented || event.ctrlKey || event.metaKey ||
          event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const direction = Math.sign(event.deltaY);
      const distance = Math.abs(event.deltaY) * (event.deltaMode ? 16 : 1);
      const now = event.timeStamp;

      // A new flick can begin before the previous one's inertia has stopped.
      // Recognize renewed acceleration as well as pauses and reversals.
      if (!gesture || direction !== gesture.direction || now - gesture.time > 90 ||
          (gesture.decayed && distance > gesture.last * 1.5 + 2)) {
        gesture = { direction, distance: 0, peak: 0, stepped: false, decayed: false };
      }
      gesture.time = now;
      gesture.last = distance;
      gesture.distance += distance;
      gesture.peak = Math.max(gesture.peak, distance);
      if (distance < gesture.peak * .4) gesture.decayed = true;

      if (gesture.stepped) {
        event.preventDefault();
        return;
      }
      const target = destination(direction);
      if (!target) return;
      event.preventDefault();
      if (gesture.distance < 4) return;
      gesture.stepped = true;
      step(target, direction);
    }

    function keyboard(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
          event.target.closest?.('input, textarea, select, [contenteditable], [role="slider"]')) return;
      const direction = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[event.key];
      if (!direction) return;
      const target = destination(direction);
      if (!target) return;
      event.preventDefault();
      if (!event.repeat) step(target, direction);
    }

    update();
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', keyboard);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      root.classList.remove('staged');
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', keyboard);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  if (!next) return null;
  return (
    <button className="next-stage" onClick={() => next.scrollIntoView()}>
      {next.dataset.stage} <FiArrowDown aria-hidden="true" />
    </button>
  );
}
