import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, CheckCircle2, Copy, Terminal } from 'lucide-react';
import ContactModal from './ContactModal';

function ChannelPageTemplate({
  badge,
  title,
  subtitle,
  heroImage = '/assets/indian-founder.jpg',
  overview,
  stats = [],
  features = [],
  useCases = [],
  coverage = [],
  code,
  codeFilename,
}) {
  const [showContact, setShowContact] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (code && navigator.clipboard) {
      navigator.clipboard.writeText(code);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="vr-subpage">
      {/* Hero */}
      <section className="vr-subhero">
        <div className="vr-container vr-subhero-grid">
          <div>
            <span className="vr-badge">{badge}</span>
            <h1 style={{ marginTop: 14 }}>{title}</h1>
            <p className="vr-lead">{subtitle}</p>
            <div className="vr-subhero-actions">
              <button className="vr-btn-primary" onClick={() => setShowContact(true)}>
                <span>Get Started</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <Link to="/developers" className="vr-btn-secondary">
                <Terminal size={16} aria-hidden="true" />
                <span>API Docs</span>
              </Link>
            </div>
          </div>

          <div className="vr-subhero-panel">
            <div className="vr-subhero-panel-top">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className="vr-pulse" aria-hidden="true" />
                LIVE CARRIER TELEMETRY
              </span>
              <span>99.99% SLA</span>
            </div>
            <div className="vr-subhero-photo-wrap">
              <img src={heroImage} alt={title} className="vr-subhero-photo" />
            </div>
            {overview && (
              <p style={{ color: '#cbd5e1', fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>
                {overview}
              </p>
            )}
            <div className="vr-subhero-metrics">
              {stats.slice(0, 4).map((stat) => (
                <div className="vr-subhero-metric" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Capabilities & Use Cases */}
      <section className="vr-section">
        <div className="vr-container">
          {features.length > 0 && (
            <div style={{ marginBottom: 48 }}>
              <p className="vr-eyebrow">Architecture</p>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', margin: '0 0 24px' }}>
                Engineered for mission-critical delivery
              </h2>
              <div className="vr-grid-2">
                {features.map((f) => (
                  <div className="vr-card" key={f.title}>
                    <h3>{f.title}</h3>
                    <p>{f.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {useCases.length > 0 && (
            <div>
              <p className="vr-eyebrow">Use Cases</p>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', margin: '0 0 24px' }}>
                Where teams deploy this channel
              </h2>
              <div className="vr-grid-3">
                {useCases.map((u) => (
                  <div className="vr-card" key={u.title}>
                    <h3>{u.title}</h3>
                    <p>{u.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Coverage Snapshot */}
      {coverage.length > 0 && (
        <section className="vr-section vr-section-white">
          <div className="vr-container">
            <p className="vr-eyebrow">Operational Snapshot</p>
            <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', margin: '0 0 24px' }}>
              Network &amp; throughput benchmarks
            </h2>
            <div className="vr-grid-3">
              {coverage.map((c) => (
                <div className="vr-stat-box" key={c.label}>
                  <strong>{c.value}</strong>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Developer Code Preview */}
      {code && (
        <section className="vr-section">
          <div className="vr-container vr-subhero-grid">
            <div>
              <p className="vr-eyebrow">Developer First</p>
              <h2 style={{ fontSize: 'clamp(26px, 3vw, 36px)', margin: '0 0 14px' }}>
                Ship in minutes with one clean API
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 16, lineHeight: 1.65 }}>
                Direct Tier-1 connectivity with idempotency keys, real-time DLR webhooks, and native SDKs.
              </p>
              <ul className="vr-list-clean">
                {['Sub-50ms edge ingestion', 'Real-time signed webhooks', 'Automatic DLT & A2P compliance', 'Sandbox testing included'].map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 24 }}>
                <Link to="/developers" className="vr-btn-secondary">
                  <span>Explore Full Docs</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="vr-code-box">
              <div className="vr-code-box-head">
                <span>{codeFilename || 'example.js'}</span>
                <button type="button" className="vr-copy-btn" onClick={handleCopy}>
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre>
                <code>{code}</code>
              </pre>
            </div>
          </div>
        </section>
      )}

      {/* Final CTA */}
      <section className="vr-cta-section">
        <div className="vr-container">
          <div className="vr-cta-box">
            <p className="vr-eyebrow">Ready to Launch</p>
            <h2>Move to production faster.</h2>
            <p>Launch with direct carrier routing, transparent volume pricing, and 24/7 engineering support.</p>
            <div className="vr-cta-actions">
              <button className="vr-btn-primary lg" onClick={() => setShowContact(true)}>
                <span>Talk to Sales</span>
                <ArrowRight size={17} />
              </button>
              <Link to="/pricing" className="vr-btn-dark-ghost">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
    </div>
  );
}

export default ChannelPageTemplate;
