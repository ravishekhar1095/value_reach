import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Braces, Check, CircleCheck, Copy, Megaphone, ReceiptText, Send, Users } from 'lucide-react';

const modes = [
  {
    id: 'bulk', label: 'Bulk SMS', icon: Users, title: 'One update for a whole group',
    copy: 'Choose a list, personalise the greeting and send a shared update. A property team could notify all buyers in one tower about a new handover date.',
    message: 'Hi Aisha, handover appointments for Tower B start on 12 July. Choose a slot in your buyer portal.',
    sender: 'VM-HOMES', audience: 'Tower B buyers',
  },
  {
    id: 'transaction', label: 'Transactional SMS', icon: ReceiptText, title: 'Send a receipt after a payment',
    copy: 'Use a customer action to trigger a single message. For example, confirm an instalment once your accounts team has matched the payment.',
    message: 'Your June instalment has been received. Receipt #8421 is available in your customer portal.',
    sender: 'VM-FINPAY', audience: 'One customer',
  },
  {
    id: 'promo', label: 'Promotional SMS', icon: Megaphone, title: 'Share an offer with subscribers',
    copy: 'Choose customers who opted in to offers. Include a clear benefit, an end date and a way to stop future promotions.',
    message: 'Urban Store members get 15% off this weekend with code WEEKEND15. Manage offers in the app to opt out.',
    sender: 'SHOPIN', audience: 'Offer subscribers',
  },
];

function CampaignScene({ mode }) {
  if (mode.id === 'bulk') return (
    <div className="campaign-list">
      {['Aisha', 'Kabir', 'Neha'].map((name, i) => (
        <div key={name} style={{animationDelay: i * 320 + 200 + 'ms'}}>
          <b>{name[0]}</b> Hi {name}, handover… <CircleCheck size={18}/>
        </div>
      ))}
    </div>
  );
  if (mode.id === 'promo') return (
    <div className="campaign-ticket"><strong>15% off</strong><span>WEEKEND15</span></div>
  );
  return (
    <div className="campaign-events">
      {['Payment matched', 'Receipt created', 'SMS delivered'].map((event, i) =>
        <span key={event} style={{animationDelay:i * 480 + 'ms'}}><CircleCheck size={18}/>{event}</span>)}
    </div>
  );
}

export function SmsCampaigns({ onUse }) {
  const [mode, setMode] = useState(modes[0]);
  const [run, setRun] = useState(0);
  return (
    <section className="reach-wrap sms-campaigns">
      <div className="reach-label"><Send size={17}/> SMS for your business</div>
      <h2>Who needs this message?</h2>
      <div className="sms-types" role="group" aria-label="SMS campaigns">
        {modes.map(item => <button key={item.id} aria-pressed={mode === item}
          onClick={() => { setMode(item); setRun(n => n + 1); }}>
          <item.icon size={20}/>{item.label}
        </button>)}
      </div>
      <div className="campaign-panel" data-mode={mode.id} aria-live="polite">
        <div>
          <h3>{mode.title}</h3><p>{mode.copy}</p>
          <button className="vr-btn-primary" onClick={() => onUse(mode)}>Edit this message <ArrowRight size={16}/></button>
        </div>
        <div className="campaign-demo" key={run}>
          <strong><mode.icon size={19}/>{mode.audience} · Example</strong>
          <p>{mode.message}</p>
          <CampaignScene mode={mode}/>
        </div>
      </div>
    </section>
  );
}

export function SmsSetup() {
  const [template, setTemplate] = useState('auth_otp_v2');
  const [code, setCode] = useState('482931');
  const [result, setResult] = useState(0);
  const [copyLabel, setCopyLabel] = useState('Copy JSON');
  const request = JSON.stringify({
    to: '<recipient in international format>',
    channels: ['sms'], template: template.trim(), variables: { code },
  }, null, 2);
  const valid = template.trim() && /^\d{6}$/.test(code);
  function reset() { setResult(0); setCopyLabel('Copy JSON'); }
  async function copy() {
    try {
      await navigator.clipboard.writeText(request);
      setCopyLabel('Copied');
    } catch {
      setCopyLabel('Select the JSON to copy');
    }
  }
  return (
    <section className="reach-wrap sms-setup" id="sms-api-setup">
      <div className="reach-label"><Braces size={20}/> Developer setup</div>
      <h2>Configure SMS with API</h2>
      <div className="sms-setup-grid">
        <div>
          <ol>
            <li><strong>Connect your server</strong><p>Request API access and store your key on your server as <code>VR_API_KEY</code>. Keep it out of this preview.</p></li>
            <li><strong>Choose a login code template</strong><p>Change the sample template ID and six-digit code to see the request update.</p></li>
          </ol>
          <form onSubmit={event => { event.preventDefault(); if (valid) setResult(n => n + 1); }}>
            <div className="sms-fields">
              <label>Template ID<input maxLength={60} value={template} onChange={e => {reset(); setTemplate(e.target.value);}}/></label>
              <label>Sample code<input inputMode="numeric" maxLength={6} value={code} onChange={e => {reset(); setCode(e.target.value.replace(/\D/g,''));}}/></label>
            </div>
            <div className="reach-actions">
              <button className="vr-btn-primary" disabled={!valid}>Simulate request <Send size={16}/></button>
              <Link className="vr-btn-secondary" to="/developers">API docs <ArrowRight size={16}/></Link>
            </div>
            <small>{valid ? 'Local simulation only. No API call or SMS is sent.' : 'Enter a template ID and a six-digit sample code.'}</small>
          </form>
        </div>
        <div className="sms-request">
          <div><strong>POST /v2/messages</strong><button onClick={copy}>{copyLabel === 'Copied' ? <Check size={15}/> : <Copy size={15}/>}{copyLabel}</button></div>
          <pre>{request}</pre>
          <div role="status">
            {result ? <div className="sms-simulation" key={result}>
              {['Request built', 'Sample accepted', 'Delivery simulated'].map((step,i) =>
                <span key={step} style={{animationDelay:i * 450 + 'ms'}}><CircleCheck size={16}/>{step}</span>)}
            </div> : 'Replace the recipient placeholder on your server before sending.'}
          </div>
        </div>
      </div>
    </section>
  );
}
