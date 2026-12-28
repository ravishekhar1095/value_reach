import React from 'react';
import { NavLink } from 'react-router-dom';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { LEGAL_LAST_UPDATED, legalPageLinks } from './legalContent';

function LegalPageTemplate({ eyebrow, title, intro, sections }) {
  return (
    <div className="vr-subpage policy">
      <section className="vr-subhero">
        <div className="vr-container">
          <p className="vr-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="vr-lead">{intro}</p>
          <span className="vr-badge">
            <ShieldCheck size={13} />
            Last updated {LEGAL_LAST_UPDATED}
          </span>
        </div>
      </section>

      <section className="vr-section">
        <div className="vr-container policy-grid">
          <aside className="vr-card" style={{ padding: 18 }}>
            <p className="vr-eyebrow" style={{ marginBottom: 12 }}>
              Documents
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {legalPageLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  style={{
                    textDecoration: 'none',
                    color: 'var(--text-secondary)',
                    fontSize: 14,
                    fontWeight: 600,
                    padding: '6px 10px',
                    borderRadius: 8,
                  }}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </aside>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {sections.map((section) => (
              <section key={section.title} className="vr-card">
                <h2 style={{ fontSize: 21, margin: '0 0 12px' }}>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} style={{ marginBottom: 10 }}>
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="vr-list-clean">
                    {section.bullets.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default LegalPageTemplate;
