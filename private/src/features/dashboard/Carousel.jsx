import React, { useEffect, useId, useRef, useState } from 'react';
import { DashboardContext } from '../../context/DashboardContext';
import { usePause } from '../../lib/useMotion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Carousel({ label, itemLabel, resetKey, autoScroll = false, children }) {
  const track = useRef(null);
  const id = useId();
  const { motion } = React.useContext(DashboardContext);
  const [paused, events] = usePause();
  const [edges, setEdges] = useState({ previous: false, next: false });

  useEffect(() => {
    const element = track.current;
    element.scrollTo({ left: 0, behavior: 'instant' });
    const update = () => setEdges({
      previous: element.scrollLeft > 1,
      next: element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
    });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    Array.from(element.children).forEach(child => observer.observe(child));
    element.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', update);
    };
  }, [resetKey]);

  useEffect(() => {
    if (!autoScroll || !motion || paused) return;
    const timer = window.setInterval(() => {
      const element = track.current;
      if (element.scrollWidth <= element.clientWidth || element.querySelector('details[open]')) return;
      if (element.scrollLeft + element.clientWidth >= element.scrollWidth - 1) {
        element.scrollTo({ left: 0 });
      } else {
        move(1);
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoScroll, motion, paused, resetKey]);

  function move(direction) {
    const element = track.current;
    const [first, second] = element.children;
    if (!second) return;
    element.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
  }

  return (
    <div className="dash-carousel" {...(autoScroll ? events : {})} role="region" aria-label={label}>
      <button className="dash-icon-button dash-bordered" type="button" aria-controls={id} aria-label={`Previous ${itemLabel}`} disabled={!edges.previous} onClick={() => move(-1)}><ChevronLeft size={19} /></button>
      <div className="dash-carousel-track" id={id} ref={track} tabIndex={0} aria-label={label}
        onKeyDown={event => {
          if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }}>
        {children}
      </div>
      <button className="dash-icon-button dash-bordered" type="button" aria-controls={id} aria-label={`Next ${itemLabel}`} disabled={!edges.next} onClick={() => move(1)}><ChevronRight size={19} /></button>
    </div>
  );
}
