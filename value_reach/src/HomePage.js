import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Globe2,
  Play,
  ShieldCheck,
  Terminal,
  TrendingUp,
  Zap,
} from 'lucide-react';
import ContactModal from './ContactModal';
import ChannelBrandLogo from './ChannelBranding';
import TestimonialCarousel from './components/ui/profile-card-testimonial-carousel';
import SparksCarousel from './components/ui/sparks-carousel';

function ScrollReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 1, y: 0 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.section>
  );
}

const sdkSnippets = {
  sms: {
    label: 'SMS',
    filename: 'send_otp.js',
    latency: '34ms',
    code: `import { ValueReach } from '@valuereach/sdk';

const vr = new ValueReach(process.env.VR_API_KEY);

const res = await vr.sms.send({
  to: '+919876543210',
  from: 'VREACH',
  text: 'Your login code is 482931. Valid for 2 mins.',
  failover: ['whatsapp', 'voice'],
});`,
  },
  whatsapp: {
    label: 'WhatsApp',
    filename: 'wa_template.js',
    latency: '41ms',
    code: `import { ValueReach } from '@valuereach/sdk';

const vr = new ValueReach(process.env.VR_API_KEY);

const res = await vr.whatsapp.send({
  to: '+919876543210',
  template: 'order_dispatched_v2',
  language: 'en',
  buttons: [{ type: 'url', text: 'Track Order' }],
});`,
  },
  rcs: {
    label: 'RCS',
    filename: 'rcs_card.js',
    latency: '39ms',
    code: `import { ValueReach } from '@valuereach/sdk';

const vr = new ValueReach(process.env.VR_API_KEY);

const res = await vr.rcs.sendCard({
  to: '+919876543210',
  title: 'Boarding Pass · Flight VR-204',
  subtitle: 'Gate B12 · Boarding starts in 35 mins',
  actions: [{ label: 'Open Pass', url: 'https://vreach.io/pass' }],
});`,
  },
  voice: {
    label: 'Voice',
    filename: 'voice_otp.js',
    latency: '46ms',
    code: `import { ValueReach } from '@valuereach/sdk';

const vr = new ValueReach(process.env.VR_API_KEY);

const res = await vr.voice.call({
  to: '+919876543210',
  from: '+14155550199',
  tts: 'Your verification code is 4, 8, 2, 9, 3, 1.',
  record: false,
});`,
  },
  email: {
    label: 'Email',
    filename: 'transactional_mail.js',
    latency: '29ms',
    code: `import { ValueReach } from '@valuereach/sdk';

const vr = new ValueReach(process.env.VR_API_KEY);

const res = await vr.email.send({
  to: 'billing@acme.in',
  from: 'receipts@valuereach.io',
  subject: 'Invoice #VR-9042 paid',
  templateId: 'invoice_paid_v3',
});`,
  },
};

function HomePage() {
  const [showContact, setShowContact] = useState(false);
  const [activeSdk, setActiveSdk] = useState('sms');
  const [copied, setCopied] = useState(false);
  const [testRunCount, setTestRunCount] = useState(1);

  const currentSnippet = sdkSnippets[activeSdk];

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentSnippet.code);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleTestRun = () => {
    setTestRunCount((prev) => prev + 1);
  };

  const businessBoostStories = [
    {
      image: '/assets/indian-founder.jpg',
      alt: 'Indian startup founder scaling customer outreach on laptop',
      tag: '+38% Repeat Orders',
      title: 'Convert More Customers via WhatsApp & RCS',
      description:
        'Turn plain notifications into interactive WhatsApp catalogs and verified RCS cards—boosting click-through rates up to 35%.',
    },
    {
      image: '/assets/indian-team.jpg',
      alt: 'Indian engineering and product team monitoring live delivery',
      tag: '< 1.8s OTP Delivery',
      title: 'Never Lose a Signup to Delayed OTPs',
      description:
        'Direct Tier-1 Indian & global carrier routes with automatic WhatsApp/Voice fallback ensure 99.95% authentication success.',
    },
    {
      image: '/assets/indian-enterprise.jpg',
      alt: 'Indian product manager reviewing DLT and campaign savings',
      tag: '35% Lower CAC',
      title: 'Built-In DLT Compliance & Smart Savings',
      description:
        'Eliminate template rejections and cut messaging spend by 35% with AI-assisted routing across 700+ direct carrier links.',
    },
  ];

  const trustStats = [
    { value: '12K+', label: 'Indian & global teams scaling on ValueReach', caption: 'Across 90+ countries' },
    { value: '4.9/5', label: 'Average satisfaction on G2', caption: 'Verified enterprise buyers' },
    { value: '35%', label: 'Average cost savings year one', caption: 'Consolidated carrier routing' },
  ];

  const edgeRegions = [
    { code: 'bom1', city: 'Mumbai, IN', ping: '18ms', load: '94% health' },
    { code: 'del1', city: 'New Delhi, IN', ping: '21ms', load: '99.9% SLA' },
    { code: 'blr1', city: 'Bengaluru, IN', ping: '16ms', load: '99.9% SLA' },
    { code: 'sin1', city: 'Singapore, SG', ping: '24ms', load: '99.9% SLA' },
    { code: 'iad1', city: 'Virginia, US', ping: '21ms', load: '99.9% SLA' },
    { code: 'cdg1', city: 'Paris, EU', ping: '26ms', load: '99.9% SLA' },
  ];

  const channelCards = [
    { key: 'sms', title: 'Bulk SMS', desc: '700+ direct carrier links for sub-2s OTPs & alerts.', to: '/sms-api' },
    { key: 'whatsapp', title: 'WhatsApp API', desc: 'Official Meta BSP for rich commerce & support.', to: '/whatsapp-business-api' },
    { key: 'rcs', title: 'RCS Messaging', desc: 'Verified branded cards & carousels on Android.', to: '/rcs-messaging' },
    { key: 'email', title: 'Bulk Email', desc: 'Reputation-first delivery for transactional scale.', to: '/email-api' },
    { key: 'voice', title: 'Voice & IVR', desc: 'Programmable SIP trunking and automated calls.', to: '/voice-api' },
  ];

  const capabilityTiles = [
    {
      Icon: ShieldCheck,
      tone: 'cobalt',
      title: 'Enterprise Security & DLT',
      description: 'SOC2 Type II certified, GDPR compliant, end-to-end encrypted, and built-in Indian DLT template scrubbing.',
    },
    {
      Icon: Zap,
      tone: 'cyan',
      title: 'Real-time Observability',
      description: 'Track carrier latency, DLR webhooks, and delivery conversion per region with zero blind spots.',
    },
    {
      Icon: Globe2,
      tone: 'emerald',
      title: 'Intelligent Failover Mesh',
      description: 'Automatically reroute undelivered SMS to WhatsApp or Voice within milliseconds when carrier routes degrade.',
    },
  ];

  const workflowSteps = [
    {
      num: '01',
      label: 'Connect',
      title: 'Drop in one unified SDK or REST endpoint with automatic DLT & sender ID mapping.',
      value: '8 min',
      caption: 'Avg. integration time',
    },
    {
      num: '02',
      label: 'Orchestrate',
      title: 'Configure multi-channel fallback rules, rate limits, and AI routing from one canvas.',
      value: '5x',
      caption: 'Channel combinations',
    },
    {
      num: '03',
      label: 'Observe',
      title: 'Monitor live throughput, carrier health, and unit economics with audit-ready logs.',
      value: '99.99%',
      caption: 'Guaranteed Uptime SLA',
    },
  ];

  const customerSparks = [
    {
      id: 'mercurypay',
      imageSrc: '/assets/indian-spark-1.jpg',
      title: 'MercuryPay - smarter OTP and onboarding journeys',
      count: 32,
      countLabel: '% CAC reduction',
    },
    {
      id: 'orbitx',
      imageSrc: '/assets/indian-spark-2.jpg',
      title: 'OrbitX - fewer handoffs across customer touchpoints',
      count: 3,
      countLabel: 'x faster onboarding',
    },
    {
      id: 'helios-bank',
      imageSrc: '/assets/indian-spark-3.jpg',
      title: 'Helios Bank - reliable alerts across critical service flows',
      count: 99.995,
      countLabel: '% uptime',
    },
    {
      id: 'latitude-air',
      imageSrc: '/assets/indian-founder.jpg',
      title: 'Latitude Air - travel updates that feel responsive and calm',
      count: 48,
      countLabel: 'NPS',
    },
    {
      id: 'northwind',
      imageSrc: '/assets/indian-team.jpg',
      title: 'Northwind - one view across SMS, WhatsApp, RCS, email, and voice',
      count: 6,
      countLabel: 'channels unified',
    },
    {
      id: 'nova-mobile',
      imageSrc: '/assets/indian-enterprise.jpg',
      title: 'Nova Mobile - scaled customer notifications without friction',
      count: 12,
      countLabel: 'M users served',
    },
  ];

  return (
    <div className="vr-home">
      {/* 1. Split Hero + Indian Business Growth Visual */}
      <section className="vr-hero">
        <div className="vr-hero-grid-bg" aria-hidden="true" />
        <div className="vr-container vr-hero-inner">
          <div>
            <div className="vr-hero-pill">
              <span className="vr-pulse" aria-hidden="true" />
              <span>India&apos;s Tier-1 CPaaS Growth Engine</span>
            </div>
            <h1 className="vr-hero-title">
              Boost Your Business <span className="accent-word">Reach &amp; Revenue.</span>
            </h1>
            <p className="vr-hero-subtitle">
              Turn every SMS OTP, WhatsApp catalog, RCS card, and Voice alert into measurable growth.
              Built for Indian &amp; global businesses that want higher conversions and 99.99% delivery.
            </p>
            <div className="vr-hero-actions">
              <button className="vr-btn-primary" onClick={() => setShowContact(true)}>
                <span>Start Free Trial</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
              <Link to="/developers" className="vr-btn-secondary">
                <Terminal size={16} aria-hidden="true" />
                <span>View API Docs</span>
              </Link>
            </div>
            <ul className="vr-hero-checks">
              {['DLT-ready out of the box', 'Auto WhatsApp → SMS failover', '35% lower messaging cost'].map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="vr-hero-metrics">
              <div className="vr-hero-metric">
                <strong>99.99%</strong>
                <span>Delivery Uptime SLA</span>
              </div>
              <div className="vr-hero-metric">
                <strong>+38%</strong>
                <span>Avg. Conversion Lift</span>
              </div>
              <div className="vr-hero-metric">
                <strong>190+</strong>
                <span>Countries Covered</span>
              </div>
            </div>
          </div>

          <div className="vr-hero-visual-card">
            <div className="vr-hero-photo-wrap">
              <img
                src="/assets/indian-office.jpg"
                alt="Indian business team growing revenue with ValueReach CPaaS"
                className="vr-hero-photo"
              />
              <div className="vr-hero-photo-overlay" />
              <div className="vr-float-pill">
                <TrendingUp size={14} color="#34d399" />
                <span>Business Boost · Live Campaign</span>
              </div>
              <div className="vr-float-metric">
                <div className="vr-float-metric-box">
                  <strong>98.2% Open</strong>
                  <span>WhatsApp &amp; RCS Flows</span>
                </div>
                <div className="vr-float-metric-box">
                  <strong>&lt; 1.8s OTP</strong>
                  <span>Direct Indian Telco Routes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. How ValueReach Boosts Your Business (Indian Visual Stories) */}
      <ScrollReveal className="vr-boost-section">
        <div className="vr-container">
          <div className="vr-section-head">
            <p className="vr-eyebrow">Real Business Impact</p>
            <h2>Built to give Indian businesses an unfair growth advantage.</h2>
            <p>
              Whether you are scaling a D2C brand, a fintech app, or an enterprise support desk, reliable messaging directly lifts revenue.
            </p>
          </div>

          <div className="vr-boost-grid">
            {businessBoostStories.map((story) => (
              <article key={story.title} className="vr-boost-card">
                <div className="vr-boost-img-wrap">
                  <img src={story.image} alt={story.alt} className="vr-boost-img" />
                  <span className="vr-boost-tag">{story.tag}</span>
                </div>
                <div className="vr-boost-body">
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 3. Trust, Compliance & Customer Outcomes */}
      <ScrollReveal className="vr-trust-band" style={{ background: '#ffffff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="vr-container">
          <div className="vr-trust-header">
            <p className="vr-eyebrow">Trusted Across India &amp; Globally</p>
            <h2>Built for teams that cannot afford a dropped message.</h2>
            <p>
              Layer Tier-1 carrier delivery with compliance-grade guardrails and real-time visibility from send to resolution.
            </p>
          </div>

          <div className="vr-compliance-row">
            {['ISO 27001', 'SOC 2 Type II', 'GDPR Ready', 'HIPAA Controls', 'TRAI DLT Verified'].map((badge) => (
              <span className="vr-compliance-pill" key={badge}>
                <ShieldCheck size={14} aria-hidden="true" />
                <span>{badge}</span>
              </span>
            ))}
          </div>

          <div className="vr-kpi-grid">
            {trustStats.map((stat) => (
              <div key={stat.label} className="vr-kpi-card">
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                <small>{stat.caption}</small>
              </div>
            ))}
          </div>

          <SparksCarousel
            title="Proof that the platform compounds results."
            subtitle="How product and engineering teams cut costs, boost delivery rates, and simplify multi-channel ops."
            items={customerSparks}
          />
        </div>
      </ScrollReveal>

      {/* 4. Dark Global Edge Network + Interactive API Playground */}
      <ScrollReveal className="vr-edge-section">
        <div className="vr-container vr-edge-grid">
          <div className="vr-edge-globe-wrap" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, paddingBottom: 14, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 12, color: '#cbd5e1' }}>
                <span className="vr-pulse" aria-hidden="true" />
                LIVE EDGE &amp; CARRIER TELEMETRY
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: '#34d399' }}>700+ CARRIERS</span>
            </div>
            <div className="vr-region-grid">
              {edgeRegions.map((region) => (
                <div key={region.code} className="vr-region-card">
                  <div>
                    <span className="vr-region-name">{region.code}</span>
                    <span className="vr-region-city">{region.city}</span>
                  </div>
                  <span className="vr-region-ping">{region.ping}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 18, padding: 16, borderRadius: 14, background: 'rgba(37, 99, 235, 0.12)', border: '1px solid rgba(59, 130, 246, 0.25)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ display: 'block', color: '#ffffff', fontSize: 15 }}>Automatic Failover Active</strong>
                <span style={{ fontSize: 12.5, color: '#94a3b8' }}>WhatsApp → RCS → Tier-1 SMPP SMS in &lt;40ms</span>
              </div>
              <strong style={{ fontFamily: 'var(--font-mono)', color: '#60a5fa', fontSize: 18 }}>320k req/m</strong>
            </div>
          </div>

          <div className="vr-edge-content">
            <p className="vr-eyebrow">Developer Playground &amp; Edge Mesh</p>
            <h2>One clean API. 10 edge regions. Zero single points of failure.</h2>
            <p>
              Test any channel live below—every API call is routed through the nearest edge PoP (`bom1`, `sin1`, `iad1`, `cdg1`) with sub-40ms carrier failover.
            </p>

            <div className="vr-playground" aria-label="Interactive API Playground">
              <div className="vr-playground-top">
                <div className="vr-window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="vr-playground-file">{currentSnippet.filename}</span>
                <button type="button" className="vr-copy-btn" onClick={handleCopy}>
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="vr-playground-tabs" role="tablist" aria-label="Channel SDKs">
                {Object.entries(sdkSnippets).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={activeSdk === key}
                    className={`vr-tab-btn ${activeSdk === key ? 'active' : ''}`}
                    onClick={() => setActiveSdk(key)}
                  >
                    <ChannelBrandLogo brandKey={key} size={14} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <pre className="vr-playground-code">
                <code>{currentSnippet.code}</code>
              </pre>

              <div className="vr-playground-footer">
                <div className="vr-test-status">
                  <span className="vr-pulse" aria-hidden="true" />
                  <span>
                    200 OK · {currentSnippet.latency} · req_{activeSdk}_{testRunCount}08f
                  </span>
                </div>
                <button type="button" className="vr-run-btn" onClick={handleTestRun}>
                  <Play size={11} aria-hidden="true" />
                  <span>Simulate Send</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 5. Omnichannel & Capabilities Bento */}
      <ScrollReveal className="vr-bento-section">
        <div className="vr-container">
          <div className="vr-section-head">
            <p className="vr-eyebrow">Unified Channels</p>
            <h2>Five native channels, one predictable API.</h2>
            <p>
              Launch transactional alerts, rich conversational commerce, and voice fallback without managing five separate vendors.
            </p>
          </div>

          <div className="vr-channel-grid">
            {channelCards.map((ch) => (
              <Link key={ch.key} to={ch.to} className="vr-channel-card">
                <ChannelBrandLogo brandKey={ch.key} size={26} />
                <strong>{ch.title}</strong>
                <span>{ch.desc}</span>
              </Link>
            ))}
          </div>

          <div className="vr-cap-grid">
            {capabilityTiles.map(({ Icon, tone, title, description }) => (
              <div key={title} className="vr-cap-card">
                <div className={`vr-cap-icon ${tone}`}>
                  <Icon size={21} strokeWidth={2} aria-hidden="true" />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 6. Developer Workflow Stepper */}
      <ScrollReveal className="vr-workflow-section">
        <div className="vr-container">
          <div className="vr-section-head">
            <p className="vr-eyebrow">How It Works</p>
            <h2>From API key to production scale in minutes.</h2>
            <p>Built so engineering teams ship faster and operations teams stay in control.</p>
          </div>

          <div className="vr-workflow-grid">
            {workflowSteps.map((step) => (
              <div key={step.num} className="vr-step-card">
                <div>
                  <div className="vr-step-head">
                    <span className="vr-step-num">{step.num}</span>
                    <span className="vr-step-label">{step.label}</span>
                  </div>
                  <h3>{step.title}</h3>
                </div>
                <div className="vr-step-metric">
                  <strong>{step.value}</strong>
                  <span>{step.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 7. Customer Voices */}
      <ScrollReveal className="testimonial-section">
        <div className="testimonial-section-head">
          <p className="eyebrow">Customer voices</p>
          <h2>Teams across India trust ValueReach to keep comms steady.</h2>
          <p className="subtitle">
            Real stories from product, engineering, and data leaders using one system for outreach, reliability, and visibility.
          </p>
        </div>
        <TestimonialCarousel />
      </ScrollReveal>

      {/* 8. Final Dark CTA */}
      <ScrollReveal className="vr-cta-section">
        <div className="vr-container">
          <div className="vr-cta-box">
            <p className="vr-eyebrow">Ready to Ship</p>
            <h2>Give your business a faster, smarter messaging backbone.</h2>
            <p>Start with free sandbox credits or speak with a solutions architect for high-volume committed routing.</p>
            <div className="vr-cta-actions">
              <button className="vr-btn-primary lg" onClick={() => setShowContact(true)}>
                <span>Get Started Now</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <Link to="/pricing" className="vr-btn-dark-ghost">
                Explore Pricing
              </Link>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {showContact && <ContactModal onClose={() => setShowContact(false)} />}
    </div>
  );
}

export default HomePage;
