import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

function MarketingPageTemplate({
  eyebrow,
  title,
  intro,
  primaryAction,
  secondaryAction,
  heroImage = '/assets/indian-office.jpg',
  heroBadge,
  heroStatA,
  heroStatB,
  stats = [],
  cards = [],
  sections = [],
}) {
  return (
    <div className="vr-subpage">
      <section className="vr-subhero">
        <div className="vr-container vr-subhero-grid">
          <div>
            <p className="vr-eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="vr-lead">{intro}</p>
            {(primaryAction || secondaryAction) && (
              <div className="vr-subhero-actions">
                {primaryAction?.to ? (
                  <Link to={primaryAction.to} className="vr-btn-primary">
                    <span>{primaryAction.label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                ) : primaryAction ? (
                  <button className="vr-btn-primary">{primaryAction.label}</button>
                ) : null}
                {secondaryAction?.to ? (
                  <Link to={secondaryAction.to} className="vr-btn-secondary">
                    <span>{secondaryAction.label}</span>
                  </Link>
                ) : secondaryAction ? (
                  <button className="vr-btn-secondary">{secondaryAction.label}</button>
                ) : null}
              </div>
            )}
          </div>

          <div className="vr-subhero-panel">
            <div className="vr-subhero-panel-top">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span className="vr-pulse" aria-hidden="true" />
                {heroBadge || 'VALUEREACH INFRASTRUCTURE'}
              </span>
              <span>LIVE</span>
            </div>
            <div className="vr-subhero-photo-wrap">
              <img src={heroImage} alt={title} className="vr-subhero-photo" />
            </div>
            <div className="vr-subhero-metrics">
              {heroStatA && (
                <div className="vr-subhero-metric">
                  <strong>{heroStatA.value}</strong>
                  <span>{heroStatA.label}</span>
                </div>
              )}
              {heroStatB && (
                <div className="vr-subhero-metric">
                  <strong>{heroStatB.value}</strong>
                  <span>{heroStatB.label}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {stats.length > 0 && (
        <section className="vr-section vr-section-white">
          <div className="vr-container vr-grid-4">
            {stats.map((stat) => (
              <div key={stat.label} className="vr-stat-box">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {cards.length > 0 && (
        <section className="vr-section">
          <div className="vr-container vr-grid-2">
            {cards.map((card) => (
              <article key={card.title} className="vr-card">
                {card.tag && (
                  <span className="vr-badge" style={{ marginBottom: 12 }}>
                    {card.tag}
                  </span>
                )}
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {sections.length > 0 && (
        <section className="vr-section vr-section-white">
          <div className="vr-container vr-grid-2">
            {sections.map((section) => (
              <div key={section.title} className="vr-card">
                <p className="vr-eyebrow">{section.eyebrow}</p>
                <h2 style={{ fontSize: 24, margin: '0 0 10px' }}>{section.title}</h2>
                <p>{section.description}</p>
                {section.items?.length > 0 && (
                  <ul className="vr-list-clean">
                    {section.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default MarketingPageTemplate;
