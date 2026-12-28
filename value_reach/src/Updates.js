import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCheck,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import ChannelBrandLogo from './ChannelBranding';
import './Updates.css';

const slides = [
  {
    key: 'rcs',
    name: 'RCS',
    title: 'Swipe through a collection.',
    copy: 'Swipe through three homes, compare layouts and request a visit in our interactive RCS example.',
    image: 'Phone showing a carousel of rich messages',
    tag: 'Rich cards',
    status: 'Option selected',
    action: 'Browse the carousel',
    to: '/rcs-messaging',
  },
  {
    key: 'whatsapp',
    name: 'WhatsApp',
    title: 'See where a reply can take you.',
    copy: 'Try a sales, collections or support chat. Choose a customer reply and watch the conversation change.',
    image: 'Phone displaying a WhatsApp Business conversation',
    tag: 'Business chat',
    status: 'Reply received',
    action: 'Try a conversation',
    to: '/whatsapp-business-api',
  },
  {
    key: 'sms',
    name: 'SMS',
    title: 'Preview a text before you send it.',
    copy: 'Edit a sample reminder or offer and see how it looks on a phone. The preview stays in your browser.',
    image: 'Illustrated globe connected by blue messaging routes',
    tag: 'SMS editor',
    status: 'Preview ready',
    action: 'Try the SMS editor',
    to: '/sms-api',
  },
];

const features = [
  [
    'reports',
    'Delivery reports',
    'Find messages that need attention',
    'Filter sample delivery events and see what to do when a message is pending or fails.',
    '/observability',
  ],
  [
    'journey',
    'Industries',
    'Follow up on a missed payment',
    'Try a buyer’s reply and see how real estate and fintech teams handle payment questions.',
    '/industries',
  ],
  [
    'estimate',
    'Pricing',
    'Compare monthly costs',
    'Choose a channel, adjust the volume and see the estimated cost in rupees or dollars.',
    '/pricing',
  ],
  [
    'request',
    'Developers',
    'Build a sample SMS request',
    'Edit the template and code, then simulate the request without sending an SMS.',
    '/api-integration',
  ],
];

function Illustration({ kind }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={'news-art art-' + kind + (seen ? ' is-visible' : '')} aria-hidden="true">
      {kind === 'reports' && (
        <div className="news-chart">
          <strong>Delivery activity</strong>
          <div>
            {[30, 53, 38, 70, 56, 92, 72, 100, 80, 60, 90, 74].map((height, i) => (
              <i key={i} style={{ height: height + '%', animationDelay: i * 65 + 'ms' }} />
            ))}
          </div>
        </div>
      )}
      {kind === 'journey' && (
        <div className="news-chat">
          <span>
            <ChannelBrandLogo brandKey="whatsapp" />
            Payment reminder
          </span>
          <span>
            Already paid <CheckCheck size={16} />
          </span>
          <span>
            <CircleCheck size={17} />
            Sent to accounts
          </span>
        </div>
      )}
      {kind === 'estimate' && (
        <div className="news-slider">
          <strong>Monthly messages</strong>
          <div>
            <i />
          </div>
          <span>
            100K <b>1M</b> 10M <b>50M</b>
          </span>
        </div>
      )}
      {kind === 'request' && (
        <div className="news-code">
          <strong>POST /v2/messages</strong>
          <code>{'{ "channels": ["sms"] }'}</code>
          <span>
            <CircleCheck size={16} /> Simulation complete
          </span>
        </div>
      )}
    </div>
  );
}

const interval = 8000;

export default function Updates() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  );
  const [visible, setVisible] = useState(!document.hidden);
  const slide = slides[index];
  useEffect(() => {
    const onChange = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => clearTimeout(timer);
  }, [playing, visible, index]);
  function select(i) {
    setPlaying(false);
    setIndex((i + slides.length) % slides.length);
  }
  return (
    <div className="news">
      <header className="news-title">
        <h1>
          What’s <em>new</em>
        </h1>
        <Link to="/channels">
          All channels <ArrowRight size={17} />
        </Link>
      </header>
      <section
        className="news-feature"
        data-slide={slide.key}
        aria-label="Featured channel previews"
        aria-roledescription="carousel"
      >
        <div className="news-content">
          <div className="news-stack" aria-live={playing ? 'off' : 'polite'}>
            {slides.map((item, i) => (
              <div key={item.key} aria-hidden={i !== index} className="news-copy">
                <small>
                  <Sparkles size={16} />
                  Featured · {item.name}
                </small>
                <h2>{item.title}</h2>
                <p>{item.copy}</p>
                <Link to={item.to} tabIndex={i === index ? 0 : -1} onFocus={() => setPlaying(false)}>
                  {item.action} <ArrowRight size={18} />
                </Link>
              </div>
            ))}
          </div>
          <div className="news-controls">
            <button aria-label="Previous update" onClick={() => select(index - 1)}>
              <ChevronLeft />
            </button>
            <button
              aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause size={17} /> : <Play size={17} />}
            </button>
            <button aria-label="Next update" onClick={() => select(index + 1)}>
              <ChevronRight />
            </button>
            <div className="news-dots">
              {slides.map((item, i) => (
                <button
                  key={item.key}
                  aria-label={'Show ' + item.name}
                  aria-pressed={index === i}
                  onClick={() => select(i)}
                >
                  <span>
                    {index === i && (
                      <i
                        style={{
                          animationDuration: interval + 'ms',
                          animationPlayState: playing && visible ? 'running' : 'paused',
                        }}
                      />
                    )}
                  </span>
                </button>
              ))}
            </div>
            <small>0{index + 1} / 03</small>
          </div>
        </div>
        <div className="news-visual">
          {slides.map((item, i) => (
            <img
              key={item.key}
              src={'/assets/' + item.key + '-hero.png'}
              alt={item.image}
              aria-hidden={i !== index}
              width="1024"
              height="1024"
            />
          ))}
          <div key={slide.key} className="news-overlay" aria-hidden="true">
            <span>
              <ChannelBrandLogo brandKey={slide.key} size={24} />
              {slide.tag}
            </span>
            <span>
              <CircleCheck size={19} />
              {slide.status}
            </span>
          </div>
        </div>
      </section>
      <section className="news-more">
        <h2>More to explore</h2>
        <div className="news-gallery">
          {features.map(([kind, label, title, copy, path]) => (
            <Link key={kind} to={path}>
              <Illustration kind={kind} />
              <div className="news-caption">
                <small>{label}</small>
                <ArrowUpRight size={21} />
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
