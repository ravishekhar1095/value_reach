import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import ContactModal from './ContactModal';

const sdkExamples = {
  node: {
    label: 'Node.js',
    file: 'send.mjs',
    code: `import { ValueReach } from '@valuereach/sdk';

const vr = new ValueReach(process.env.VR_API_KEY);

const result = await vr.messages.send({
  to: '+919876543210',
  channels: ['whatsapp', 'rcs', 'sms'],
  template: 'auth_otp_v2',
  variables: { code: '482931', ttl: '2 mins' },
  idempotencyKey: 'otp_user_9921',
});

console.log(result.messageId, result.selectedChannel);`,
  },
  python: {
    label: 'Python',
    file: 'send.py',
    code: `import os
from valuereach import ValueReach

vr = ValueReach(api_key=os.environ["VR_API_KEY"])

result = vr.messages.send(
    to="+919876543210",
    channels=["whatsapp", "rcs", "sms"],
    template="auth_otp_v2",
    variables={"code": "482931", "ttl": "2 mins"},
)

print(result.message_id, result.status)`,
  },
  curl: {
    label: 'cURL',
    file: 'request.sh',
    code: `curl -X POST https://api.valuereach.io/v2/messages \\
  -H "Authorization: Bearer $VR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "+919876543210",
    "channels": ["whatsapp", "sms"],
    "template": "auth_otp_v2",
    "variables": { "code": "482931" }
  }'`,
  },
};

function DevelopersPage() {
  const [lang, setLang] = useState('node');
  const [copied, setCopied] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const current = sdkExamples[lang];

  const handleCopy = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(current.code);
        setCopied('Copied');
      } else {
        setCopied('Select code to copy');
      }
    } catch {
      setCopied('Select code to copy');
    }
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="vr-subpage developer">
      <section className="vr-subhero">
        <div className="vr-container vr-subhero-grid">
          <div>
            <p className="vr-eyebrow">Developer Hub</p>
            <h1>Send a message from your app.</h1>
            <p className="vr-lead">
              Compare Node.js, Python and cURL examples. Replace the sample recipient and template before
              testing with your account.
            </p>
            <div className="vr-subhero-actions">
              <button className="vr-btn-primary" onClick={() => setShowContact(true)}>
                <Terminal size={16} />
                <span>Request Sandbox Key</span>
              </button>
            </div>
          </div>

          <div className="vr-code-box">
            <div className="vr-code-box-head">
              <div style={{ display: 'flex', gap: 8 }}>
                {Object.entries(sdkExamples).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={lang === key}
                    onClick={() => {
                      setLang(key);
                      setCopied(false);
                    }}
                    className={`vr-tab-btn ${lang === key ? 'active' : ''}`}
                    style={{ padding: '4px 10px', fontSize: 12 }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button type="button" className="vr-copy-btn" onClick={handleCopy}>
                {copied === 'Copied' ? <Check size={12} /> : <Copy size={12} />}
                <span>{copied || 'Copy'}</span>
              </button>
            </div>
            <pre>
              <code>{current.code}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="vr-section">
        <div className="vr-container vr-grid-3">
          <div className="vr-card">
            <span className="vr-badge" style={{ marginBottom: 12 }}>
              Idempotency
            </span>
            <h3>Safe Retries</h3>
            <p>
              Pass an `idempotencyKey` on any POST request to guarantee zero duplicate OTPs during network
              retries.
            </p>
          </div>
          <div className="vr-card">
            <span className="vr-badge" style={{ marginBottom: 12 }}>
              Webhooks
            </span>
            <h3>HMAC-SHA256 Signatures</h3>
            <p>
              Every delivery receipt and inbound reply is signed with rotating secrets and includes automatic
              exponential retry.
            </p>
          </div>
          <div className="vr-card">
            <span className="vr-badge" style={{ marginBottom: 12 }}>
              Compliance
            </span>
            <h3>DLT &amp; Template Linter</h3>
            <p>
              Validate Indian DLT entity/template IDs and Meta WhatsApp variables before traffic ever hits a
              carrier.
            </p>
          </div>
        </div>
      </section>

      <section className="vr-section vr-section-white">
        <div className="vr-container">
          <p className="vr-eyebrow">API Endpoints</p>
          <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', margin: '0 0 22px' }}>Core v2 REST Reference</h2>
          <div className="vr-table-wrap">
            <div className="vr-table-row head">
              <span>Endpoint</span>
              <span>Method</span>
              <span>P95 Latency</span>
              <span>Purpose</span>
            </div>
            {[
              ['/v2/messages', 'POST', '34ms', 'Send single or multi-channel fallback message'],
              ['/v2/messages/batch', 'POST', '48ms', 'High-throughput bulk dispatch (up to 10k/call)'],
              ['/v2/templates/validate', 'POST', '19ms', 'Pre-flight DLT & WhatsApp template check'],
              ['/v2/webhooks/replay', 'POST', '28ms', 'Replay failed DLR events by time window'],
            ].map(([ep, method, lat, purpose]) => (
              <div className="vr-table-row" key={ep}>
                <code style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{ep}</code>
                <span>
                  <span className="vr-badge">{method}</span>
                </span>
                <span
                  style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-emerald)', fontWeight: 600 }}
                >
                  {lat}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>{purpose}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
    </div>
  );
}

export default DevelopersPage;
