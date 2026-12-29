import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Calculator,
  CircleCheck,
  Layers,
  Building2,
  Rocket,
} from 'lucide-react';
import ChannelBrandLogo, { channelBrands } from './ChannelBranding';
import ContactModal from './ContactModal';
import './PricingPage.css';

// The catalogue and the volume estimator have different SMS and RCS rates.
const rates = [
  {
    key: 'sms',
    name: 'Bulk SMS',
    use: 'Login codes & alerts',
    INR: 0.14,
    USD: 0.0022,
    listed: { INR: 0.12, USD: 0.0018 },
  },
  { key: 'whatsapp', name: 'WhatsApp', use: 'Utility & authentication', INR: 0.35, USD: 0.0055 },
  { key: 'whatsapp', name: 'WhatsApp', use: 'Marketing campaigns', INR: 0.99, USD: 0.0115 },
  {
    key: 'rcs',
    name: 'RCS',
    use: 'Rich cards & carousels',
    INR: 0.28,
    USD: 0.0045,
    listed: { INR: 0.25, USD: 0.0038 },
  },
  { key: 'email', name: 'Email', use: 'Transactional email', INR: 0.1, USD: 0.0006 },
  { key: 'voice', name: 'Voice', use: 'Automated calls', INR: 0.45, USD: 0.008 },
];

const volumes = [
  { label: '100K', count: 100000, discount: 0 },
  { label: '1M', count: 1000000, discount: 12 },
  { label: '10M', count: 10000000, discount: 24 },
  { label: '50M', count: 50000000, discount: 35 },
];

const plans = [
  {
    name: 'Builder',
    icon: Rocket,
    intro: 'For teams testing a first integration.',
    features: [
      '1M sandbox test credits',
      'SMS and WhatsApp test environment',
      'Template and delivery checks',
    ],
    action: 'Request sandbox access',
  },
  {
    name: 'Scale',
    icon: Layers,
    intro: 'For regular customer updates and campaigns.',
    features: ['Volume-based messaging rates', 'Follow-ups across channels', '24/7 support'],
    action: 'Request a rate card',
  },
  {
    name: 'Enterprise',
    icon: Building2,
    intro: 'For teams with dedicated service needs.',
    features: ['Custom service levels', 'Dedicated routing options', 'Account management and route reviews'],
    action: 'Talk to enterprise sales',
  },
];

const comparison = [
  ['Routing', 'Shared sandbox', 'Included', 'Dedicated'],
  ['Template checks', 'Included', 'Included', 'Managed'],
  ['Backup channels', 'Not included', 'Included', 'Custom rules'],
  ['Service level', 'Best effort', 'P95 < 45 ms', 'Custom P99'],
  ['Support', 'Documentation', '24/7 support', 'Dedicated manager'],
];

export default function PricingPage() {
  const [currency, setCurrency] = useState('INR');
  const [rate, setRate] = useState(rates[0]);
  const [volume, setVolume] = useState(volumes[1]);
  const [enquiry, setEnquiry] = useState(null);
  const voice = rate.key === 'voice';
  const unit = voice ? 'minute' : 'message';
  const discount = voice ? 0 : volume.discount;
  const base = rate[currency];
  const total = base * volume.count;
  const savings = (total * discount) / 100;
  const locale = currency === 'INR' ? 'en-IN' : 'en-US';
  const money = (value, digits = 0) =>
    value.toLocaleString(locale, {
      style: 'currency',
      currency,
      // Show per-message rates as ₹0.10, not ₹0.1.
      minimumFractionDigits: digits ? 2 : 0,
      maximumFractionDigits: digits,
    });
  const quantity = volume.count.toLocaleString(locale);
  function askForQuote() {
    setEnquiry({
      channel: channelBrands[rate.key].label,
      volume: quantity + ' ' + unit + 's',
      message: `Please confirm the ${currency} rate for ${rate.name} (${rate.use}) at ${quantity} ${unit}s per month.`,
    });
  }
  return (
    <div className="budget">
      <section className="budget-hero">
        <div className="budget-wrap">
          <div className="budget-top">
            <div>
              <div className="budget-kicker">
                <Calculator size={17} /> Pricing calculator
              </div>
              <h1>
                Plan your <em>monthly spend.</em>
              </h1>
              <p>
                Choose a channel and volume to see an example cost. <a href="#plans">Compare plans</a>
              </p>
            </div>
            <div className="budget-currency" role="group" aria-label="Currency">
              {['INR', 'USD'].map((c) => (
                <button key={c} aria-pressed={currency === c} onClick={() => setCurrency(c)}>
                  {c === 'INR' ? '₹ INR' : '$ USD'}
                </button>
              ))}
            </div>
          </div>
          <div className="budget-tool">
            <div className="budget-inputs">
              <h2>Choose a channel</h2>
              <div className="budget-types" role="group" aria-label="Channel and message type">
                {rates.map((item) => (
                  <button key={item.use} aria-pressed={rate === item} onClick={() => setRate(item)}>
                    <ChannelBrandLogo brandKey={item.key} size={25} />
                    <span>
                      {item.name}
                      <small>{item.use}</small>
                    </span>
                    {rate === item && <CircleCheck size={16} />}
                  </button>
                ))}
              </div>
              <label htmlFor="budget-volume">
                Monthly {voice ? 'call minutes' : 'messages'} <strong>{quantity}</strong>
              </label>
              <input
                id="budget-volume"
                type="range"
                min="0"
                max="3"
                step="1"
                value={volumes.indexOf(volume)}
                aria-valuetext={quantity + ' ' + unit + 's'}
                onChange={(event) => setVolume(volumes[Number(event.target.value)])}
              />
              <div className="budget-volumes" role="group" aria-label="Monthly volume">
                {volumes.map((v) => (
                  <button key={v.label} aria-pressed={volume === v} onClick={() => setVolume(v)}>
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
            <aside className="budget-summary" aria-label="Monthly estimate">
              <div aria-live="polite" aria-atomic="true">
                <div className="budget-kicker">Estimated monthly cost</div>
                <strong className="budget-amount" key={rate.use + currency + volume.label}>
                  {money(total - savings)}
                </strong>
                <span>
                  {rate.name} · {rate.use}
                </span>
                <dl>
                  <div>
                    <dt>Base rate per {unit}</dt>
                    <dd>{money(base, 6)}</dd>
                  </div>
                  <div>
                    <dt>
                      {quantity} {unit}s
                    </dt>
                    <dd>{money(total)}</dd>
                  </div>
                  {!voice && (
                    <div className="budget-saving">
                      <dt>Volume discount ({discount}%)</dt>
                      <dd>{money(savings ? -savings : 0)}</dd>
                    </div>
                  )}
                  <div>
                    <dt>Effective rate per {unit}</dt>
                    <dd>{money((base * (100 - discount)) / 100, 6)}</dd>
                  </div>
                </dl>
              </div>
              <button onClick={askForQuote}>
                Request a quote <ArrowRight size={18} />
              </button>
              <small>
                {voice
                  ? 'Voice uses the listed per-minute rate.'
                  : 'This is an estimate, not a confirmed quote.'}{' '}
                Confirm rates with our team before sending.
              </small>
            </aside>
          </div>
          <details className="budget-notes">
            <summary>
              How are these estimates calculated?
              <ChevronDown size={18} />
            </summary>
            <p>
              The calculator multiplies the base rate by the selected volume, then applies the example
              messaging discount. Voice uses minutes and has no messaging discount.
            </p>
            <p>
              The listed SMS and RCS prices of {money(rates[0].listed[currency], 6)} and{' '}
              {money(rates[3].listed[currency], 6)} differ from the calculator base rates of{' '}
              {money(rates[0][currency], 6)} and {money(rates[3][currency], 6)}. Ask which rate applies to
              your destination and volume.
            </p>
          </details>
          <details className="budget-notes">
            <summary>
              Compare channel rates in {currency}
              <ChevronDown size={18} />
            </summary>
            {rates.map((item) => (
              <div className="budget-compare" key={item.use}>
                <strong>{item.name}</strong>
                <span>{item.use}</span>
                <span>
                  <small>Listed rate</small>
                  {item.use !== 'Marketing campaigns'
                    ? money((item.listed || item)[currency], 6)
                    : 'Ask for a quote'}
                </span>
                <span>
                  <small>Calculator base</small>
                  {money(item[currency], 6)} / {item.key === 'voice' ? 'minute' : 'message'}
                </span>
              </div>
            ))}
          </details>
        </div>
      </section>
      <section className="budget-wrap budget-plans" id="plans">
        <div className="budget-kicker">Plans</div>
        <h2>Choose the right level of support</h2>
        <div className="budget-packages">
          {plans.map(({ name, icon: Icon, intro, features, action }, i) => (
            <article key={name}>
              <h3>
                <Icon size={24} />
                {name}
              </h3>
              <p>{intro}</p>
              <strong>{[money(0), money(rates[0].listed[currency], 6), 'Custom'][i]}</strong>
              <small>
                {['Sandbox only', 'Listed price per SMS · volume tiers', 'Based on committed volume'][i]}
              </small>
              <ul>
                {features.map((f) => (
                  <li key={f}>
                    <Check size={17} />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() =>
                  setEnquiry({
                    message:
                      'I’m interested in the ' + name + ' plan. Please share the details and next steps.',
                  })
                }
              >
                {action}
                <ArrowRight size={16} />
              </button>
            </article>
          ))}
        </div>
        <details className="budget-notes">
          <summary>
            Compare all plan features <ChevronDown size={18} />
          </summary>
          {comparison.map(([name, ...items]) => (
            <div className="budget-compare" key={name}>
              <strong>{name}</strong>
              {items.map((text, i) => (
                <span key={plans[i].name}>
                  <small>{plans[i].name}</small>
                  {text}
                </span>
              ))}
            </div>
          ))}
        </details>
      </section>
      <div className="budget-wrap budget-help">
        <div>
          <h2>Using more than one channel?</h2>
          <p>Share your monthly mix for a combined quote.</p>
        </div>
        <Link to="/contact">
          Talk to an expert <ArrowRight size={17} />
        </Link>
        <Link to="/developers">
          Developer docs <ArrowRight size={17} />
        </Link>
      </div>
      {enquiry && <ContactModal enquiry={enquiry} onClose={() => setEnquiry(null)} />}
    </div>
  );
}
