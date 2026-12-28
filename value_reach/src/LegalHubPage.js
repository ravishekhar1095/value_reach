import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { LEGAL_LAST_UPDATED, legalHubCategories } from './legalContent';

function LegalHubPage() {
  return (
    <div className="vr-subpage policy">
      <section className="vr-subhero">
        <div className="vr-container">
          <p className="vr-eyebrow">Legal &amp; Governance</p>
          <h1>Legal centre</h1>
          <p className="vr-lead">
            Core legal documents governing ValueReach services, data processing, DLT/A2P compliance, and security standards.
          </p>
          <span className="vr-badge">
            <ShieldCheck size={13} />
            Last updated {LEGAL_LAST_UPDATED}
          </span>
        </div>
      </section>

      <section className="vr-section">
        <div className="vr-container vr-grid-2">
          {legalHubCategories.map((category) => (
            <div key={category.title} className="vr-card">
              <h2 style={{ fontSize: 22, margin: '0 0 18px' }}>{category.title}</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {category.links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="vr-card"
                    style={{
                      padding: 16,
                      textDecoration: 'none',
                      color: 'inherit',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 12,
                    }}
                  >
                    <div>
                      <strong style={{ display: 'block', marginBottom: 4 }}>{link.label}</strong>
                      <span style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>{link.description}</span>
                    </div>
                    <ArrowRight size={16} color="var(--accent)" style={{ flexShrink: 0 }} />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LegalHubPage;
