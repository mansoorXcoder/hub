import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { connections, groups } from '../../data/connections';
import { PlatformIcon } from '../../components/PlatformIcon';
import { siteContent } from '../../data/site';
import { Images } from './Images';
import './connections.css';

const format = (options) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', ...options });
const time = format({ hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const date = format({ weekday: 'long', day: 'numeric', month: 'long' });

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time dateTime={now.toISOString()}>
      {time.format(now)}
      <small>{date.format(now)}</small>
    </time>
  );
}

function Logo({ item }) {
  return (
    <span className="cx-logo" data-id={item.id}>
      {item.logo ? <img src={item.logo} alt="" /> : <PlatformIcon name={item.id} />}
    </span>
  );
}

function usePause() {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  return [
    hover || focus,
    {
      onPointerEnter: () => setHover(true),
      onPointerLeave: () => setHover(false),
      onPointerDown: () => setHover(true),
      onPointerCancel: () => setHover(false),
      onFocus: () => setFocus(true),
      onBlur: () => setFocus(false),
    },
  ];
}

function AppDock({ motion }) {
  const ref = useRef(null);
  const [period, setPeriod] = useState(0);
  const [paused, events] = usePause();
  useLayoutEffect(() => {
    const dock = ref.current;
    const list = dock.firstElementChild;
    // Recalculate the wrap point when responsive icon spacing changes.
    const measure = () => setPeriod(motion && list.offsetHeight > dock.clientHeight ? list.offsetHeight : 0);
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    observer.observe(dock);
    measure();
    return () => observer.disconnect();
  }, [motion]);

  useEffect(() => {
    if (!period || paused) return;
    const dock = ref.current;
    let frame,
      last,
      offset = dock.scrollTop;
    const tick = (now) => {
      offset -= Math.min(60, now - (last || now)) * 0.026;
      if (offset <= 0) offset += period;
      dock.scrollTop = offset;
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [period, paused]);
  return (
    <nav aria-label="All applications" className="cx-side cx-glass" ref={ref} {...events}>
      {(period ? [0, 1] : [0]).map((copy) => (
        <div key={copy} aria-hidden={!!copy}>
          {connections.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              tabIndex={copy ? -1 : 0}
              title={item.label}
              aria-label={item.label}
            >
              <Logo item={item} />
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}

function Accounts({ group, motion }) {
  const items = connections.filter((item) => item.group === group);
  const [{ index, previous }, select] = useState({ index: 0, previous: null });
  const [paused, events] = usePause();
  const dock = useRef(null);
  useLayoutEffect(() => {
    if (!motion || items.length < 2) return;
    const animations = Array.from(dock.current.children, (button) =>
      button.animate(
        button.dataset.last === 'true'
          ? [{ opacity: 0 }, { opacity: 1 }]
          : [{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }],
        { duration: 550, easing: 'ease-out' },
      ),
    );
    dock.current.scrollLeft = 0;
    return () => animations.forEach((animation) => animation.cancel());
  }, [index, motion, items.length]);
  useEffect(() => {
    if (!motion || paused || items.length < 2) return;
    const timer = setInterval(
      () =>
        select(({ index }) => ({
          index: (index + 1) % items.length,
          previous: index,
        })),
      4000,
    );
    return () => clearInterval(timer);
  }, [motion, paused, items.length]);
  return (
    <div className="cx-accounts" {...events}>
      <div className="cx-card">
        {items.map((item, i) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className={i === previous ? 'cx-outgoing' : undefined}
            aria-hidden={i !== index}
            tabIndex={i === index ? 0 : -1}
          >
            <Logo item={item} />
            <strong>{item.label}</strong>
            <small>{item.username || item.uid || new URL(item.href).hostname}</small>
          </a>
        ))}
      </div>
      <nav ref={dock} className="cx-bottom cx-glass" aria-label={group + ' applications'}>
        {items.map((app, i) => (
          <button
            key={app.id}
            title={app.label}
            aria-label={app.label}
            data-last={i === (index + items.length - 1) % items.length}
            aria-pressed={i === index}
            style={{ order: motion ? (i - index + items.length) % items.length : i }}
            onClick={() => {
              if (i !== index) select({ index: i, previous: index });
            }}
          >
            <Logo item={app} />
          </button>
        ))}
      </nav>
    </div>
  );
}

export default function Connections() {
  const { hash } = useLocation();
  const [group, setGroup] = useState(groups[0]);
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const wanted = { '#gaming': 'Gaming', '#social': 'Social', '#tech-hub': 'Developer' }[hash];
    if (groups.includes(wanted)) setGroup(wanted);
  }, [hash]);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () =>
      setMotion(
        !media.matches &&
          !document.hidden &&
          !document.querySelector('.anime-dashboard[data-motion="off"]'),
      );
    update();
    media.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      media.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return (
    <section className="cx" data-motion={motion}>
      <h1 className="sr-only">Connections</h1>
      <AppDock motion={motion} />
      <div className="cx-pane cx-glass">
        <Images />
        <Clock />
        {group && (
          <>
            <label className="cx-select">
              Choose a category
              <select value={group} onChange={(e) => setGroup(e.target.value)}>
                {groups.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </label>
            <Accounts key={group} group={group} motion={motion} />
          </>
        )}
        <span lang="ja">{siteContent.connections.japaneseName || 'マンスール'}</span>
        <h2>Thanks for connecting with me!</h2>
      </div>
    </section>
  );
}
