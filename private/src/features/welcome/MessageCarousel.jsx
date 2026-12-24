import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, BriefcaseBusiness, ChevronLeft, ChevronRight, Heart, LayoutGrid, Pause, Play, Share2, Sparkles, UserRound } from 'lucide-react';

const icons = { sparkles: Sparkles, user: UserRound, projects: LayoutGrid, portfolio: BriefcaseBusiness, award: Award, connections: Share2, heart: Heart };

export function MessageCarousel({ messages, interval, playing, setPlaying, panelOpen }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [visible, setVisible] = useState(() => !document.hidden);
  const [touching, setTouching] = useState(false);
  const gesture = useRef(null);
  const count = messages.length;
  const running = playing && !reducedMotion && visible && !panelOpen && !hovered && !focused && !touching && count > 1;

  function step(direction) {
    setIndex(current => (current + direction + count) % count);
  }

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(media.matches);
    const updateVisibility = () => setVisible(!document.hidden);
    media.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      media.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const timeout = window.setTimeout(() => setIndex(current => (current + 1) % count), interval * 1000);
    return () => window.clearTimeout(timeout);
  }, [count, index, interval, running]);

  if (!count) return null;

  function finishTouch(event) {
    const start = gesture.current;
    const touch = event.changedTouches[0];
    gesture.current = null;
    setTouching(false);
    if (!start || !touch) return;
    const horizontal = touch.clientX - start.x;
    const vertical = touch.clientY - start.y;
    if (Math.abs(horizontal) > 44 && Math.abs(horizontal) > Math.abs(vertical)) {
      step(horizontal < 0 ? 1 : -1);
    }
  }

  return (
    <section className="welcome-message welcome-glass" id="welcome-messages" aria-label="Welcome messages" aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
      onTouchStart={event => {
        const touch = event.changedTouches[0];
        gesture.current = { x: touch.clientX, y: touch.clientY };
        setTouching(true);
      }}
      onTouchEnd={finishTouch}
      onTouchCancel={() => { gesture.current = null; setTouching(false); }}
      onKeyDown={event => {
        if (count < 2 || event.target.closest('a') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        step(event.key === 'ArrowLeft' ? -1 : 1);
      }}>
      <div className="welcome-slide-window" aria-live={running ? 'off' : 'polite'}>
        <div className="welcome-slide-track" style={{ transform: `translateX(${index * -100}%)` }}>
          {messages.map((message, position) => {
            const Icon = icons[message.icon] || Sparkles;
            const active = position === index;
            return (
              <article className="welcome-slide" key={message.id} role="group" aria-roledescription="slide" aria-label={`${position + 1} of ${count}`} aria-hidden={!active} inert={active ? undefined : ''}>
                <h2><Icon aria-hidden="true" size={27} />{message.title}</h2>
                <p>{message.text}</p>
                {message.url && <Link className="welcome-message-link" to={message.url} tabIndex={active ? undefined : -1}>{message.action || 'Explore'}<ArrowUpRight size={15} aria-hidden="true" /></Link>}
              </article>
            );
          })}
        </div>
      </div>
      {count > 1 && <div className="welcome-carousel-controls">
        <button type="button" className="welcome-circle welcome-message-prev" onClick={() => step(-1)} aria-label="Previous message"><ChevronLeft size={22} /></button>
        <div className="welcome-pagination">
          {messages.map((message, position) => <button type="button" key={message.id} aria-label={`Show ${message.title}`} aria-current={index === position ? 'true' : undefined} onClick={() => setIndex(position)} />)}
          <button type="button" className="welcome-play" disabled={reducedMotion} onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause message rotation' : 'Play message rotation'}>{playing ? <Pause size={14} /> : <Play size={14} />}</button>
        </div>
        <button type="button" className="welcome-circle welcome-message-next" onClick={() => step(1)} aria-label="Next message"><ChevronRight size={22} /></button>
      </div>}
    </section>
  );
}
