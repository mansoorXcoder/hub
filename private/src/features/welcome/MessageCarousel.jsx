import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, BriefcaseBusiness, Heart, LayoutGrid, Share2, Sparkles, UserRound } from 'lucide-react';

const icons = { sparkles: Sparkles, user: UserRound, projects: LayoutGrid, portfolio: BriefcaseBusiness, award: Award, connections: Share2, heart: Heart };

export function MessageCarousel({ messages, interval, playing, direction }) {
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: -1 });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const gesture = useRef(null);
  const count = messages.length;
  const running = playing && !hovered && !focused && !touching && count > 1;

  function select(next) {
    setSlide(current => next === current.index ? current : { index: next, previous: current.index });
  }

  function step(offset) {
    select((index + offset + count) % count);
  }

  useEffect(() => {
    if (!running) return undefined;
    const timeout = window.setTimeout(() => select((index + 1) % count), interval * 1000);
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
        <div className="welcome-slide-track" data-direction={direction} style={{ '--slide-time': Math.min(interval * 0.15, 1.1) + 's' }}>
          {messages.map((message, position) => {
            const Icon = icons[message.icon] || Sparkles;
            const active = position === index;
            return (
              <article className="welcome-slide" data-exit={position === previous || undefined} key={message.id} role="group" aria-roledescription="slide" aria-label={`${position + 1} of ${count}`} aria-hidden={!active} inert={active ? undefined : ''}>
                <h2><Icon aria-hidden="true" size={27} />{message.title}</h2>
                <p>{message.text}</p>
                {message.url && <Link className="welcome-message-link" to={message.url} tabIndex={active ? undefined : -1}>{message.action || 'Explore'}<ArrowUpRight size={15} aria-hidden="true" /></Link>}
              </article>
            );
          })}
        </div>
      </div>
      {count > 1 && <div className="welcome-pagination">
        {messages.map((message, position) => <button type="button" key={message.id} aria-label={`Show ${message.title}`}
          aria-current={index === position ? 'true' : undefined} onClick={() => select(position)} />)}
      </div>}
    </section>
  );
}
