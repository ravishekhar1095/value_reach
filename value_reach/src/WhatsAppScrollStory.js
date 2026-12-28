import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './WhatsAppScrollStory.css';

// Number of files in each folder: lg is 24 fps, sm is 12 fps to keep mobile downloads small.
const FRAME_COUNTS = { lg: 204, sm: 102 };
const FRAME_ROOT = `${process.env.PUBLIC_URL || ''}/assets/whatsapp-scroll`;

// `from` is the share of the scroll at which each caption takes over.
const captions = [
  { from: 0, title: 'Write it once.', text: 'Prepare an offer, a voice note or an update for the customers who asked to hear from you.' },
  { from: 0.2, title: 'Send it to everyone.', text: 'Your messages go out together and arrive in the chat app customers already use.' },
  { from: 0.45, title: 'Get a reply.', text: 'Customers open the message, tap a button and answer in the same chat.' },
  { from: 0.74, title: 'Keep the conversation.', text: 'Your team picks up the reply and carries on from there.', action: true },
];

// Every 8th frame first, so a fast scroll has something to show, then the gaps.
const loadOrder = count => [8, 4, 2, 1].flatMap((step, pass) =>
  Array.from({ length: count }, (_, i) => i).filter(i => i % step === 0 && (pass === 0 || i % (step * 2) !== 0)));

const matches = query => typeof window.matchMedia === 'function' && Boolean(window.matchMedia(query)?.matches);
const clamp = value => Math.min(1, Math.max(0, value));

export default function WhatsAppScrollStory() {
  const section = useRef(null);
  const canvas = useRef(null);
  const bar = useRef(null);
  const [active, setActive] = useState(0);
  const [still] = useState(() => matches('(prefers-reduced-motion: reduce)'));

  useEffect(() => {
    const node = canvas.current;
    if (still || !node || typeof window.matchMedia !== 'function') return undefined;
    const context = node.getContext('2d');
    if (!context) return undefined;

    const folder = matches('(max-width: 840px)') ? 'sm' : 'lg';
    const frameCount = FRAME_COUNTS[folder];
    const order = loadOrder(frameCount);
    const images = new Array(frameCount);
    let position = null;
    let drawn = -1;
    let raf = 0;
    let loading = false;
    let timer = 0;
    let stopped = false;

    function target() {
      const box = section.current.getBoundingClientRect();
      return clamp(-box.top / Math.max(1, box.height - window.innerHeight));
    }

    function nearest(index) {
      for (let gap = 0; gap < frameCount; gap += 1) {
        if (images[index - gap]) return index - gap;
        if (images[index + gap]) return index + gap;
      }
      return -1;
    }

    function draw() {
      const index = nearest(Math.round(position * (frameCount - 1)));
      if (index < 0 || index === drawn) return;
      const image = images[index];
      const scale = Math.max(node.width / image.naturalWidth, node.height / image.naturalHeight);
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      context.drawImage(image, (node.width - width) / 2, (node.height - height) / 2, width, height);
      drawn = index;
    }

    function tick() {
      raf = 0;
      const goal = target();
      if (position === null) position = goal;
      position += (goal - position) * 0.18;
      const settled = Math.abs(goal - position) < 0.0005;
      if (settled) position = goal;
      draw();
      bar.current.style.transform = `scaleX(${position})`;
      setActive(captions.reduce((found, item, i) => (position >= item.from ? i : found), 0));
      if (!settled) schedule();
    }

    function schedule() {
      if (!raf && !stopped) raf = requestAnimationFrame(tick);
    }

    function load() {
      if (loading || stopped) return;
      loading = true;
      let next = 0;
      function run() {
        if (stopped || next >= order.length) return;
        const index = order[next];
        next += 1;
        const image = new Image();
        image.onload = () => { images[index] = image; schedule(); run(); };
        image.onerror = run;
        image.src = `${FRAME_ROOT}/${folder}/${String(index + 1).padStart(3, '0')}.webp`;
      }
      for (let i = 0; i < 6; i += 1) run();
    }

    function onScroll() {
      const box = section.current.getBoundingClientRect();
      if (window.scrollY > 0 && box.top < window.innerHeight * 2.5) load();
      if (box.top < window.innerHeight && box.bottom > 0) schedule();
    }

    function onResize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(node.clientWidth * ratio);
      const height = Math.round(node.clientHeight * ratio);
      if (width !== node.width || height !== node.height) {
        node.width = width;
        node.height = height;
        drawn = -1;
      }
      onScroll();
      schedule();
    }

    // Let the hero finish first: frames start on the first scroll or shortly after page load.
    function afterLoad() { timer = setTimeout(load, 1500); }

    onResize();
    if (document.readyState === 'complete') afterLoad();
    else window.addEventListener('load', afterLoad, { once: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      window.removeEventListener('load', afterLoad);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [still]);

  const label = 'A broadcast leaves a laptop, reaches a customer’s phone and comes back as a reply.';
  return (
    <section ref={section} className={still ? 'wa-story wa-story-still' : 'wa-story'} aria-label="How a WhatsApp broadcast becomes a conversation">
      <div className="wa-story-stage">
        {still
          ? <img className="wa-story-media" src={`${FRAME_ROOT}/lg/${FRAME_COUNTS.lg}.webp`} alt={label} loading="lazy"/>
          : <canvas className="wa-story-media" ref={canvas} role="img" aria-label={label}/>}
        <div className="wa-story-copy">
          {captions.map((item, i) => (
            <div key={item.title} className={i === active ? 'is-active' : undefined}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              {item.action && <Link className="wa-story-cta" to="/contact">Talk to an expert<ArrowRight size={17}/></Link>}
            </div>
          ))}
        </div>
        {!still && <div className="wa-story-progress" aria-hidden="true"><i ref={bar}/></div>}
      </div>
    </section>
  );
}
