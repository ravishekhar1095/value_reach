import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown, BatteryFull, Building2, CalendarDays, CheckCheck, CircleCheck, Clock, KeyRound, Landmark, MessageSquareText, Package, Plus, RotateCcw, Send, Signal, Wifi, XCircle } from 'lucide-react';
import ChannelBrandLogo from './ChannelBranding';
import './CommunicationHome.css';
import './HomeGuide.css';
import { SmsCampaigns, SmsSetup } from './SmsTools';
import './BusinessSms.css';

const examples = [
  {
    label: 'Login OTP', icon: KeyRound, sender: 'VM-SHOPIN', title: 'Make sign-in simple.',
    copy: 'Send a one-time code when a customer signs in. Include the expiry time so they know when to request a new one.',
    message: '482916 is your Urban Store login code. It expires in 5 minutes. Never share this code.',
  },
  {
    label: 'Site visit', icon: Building2, sender: 'VM-HOMES', title: 'Help buyers find the site.',
    copy: 'Follow up after a sales call with the visit time, meeting point and a way to reschedule.',
    message: 'Aisha, your Lakeview Homes visit is confirmed for Saturday at 11 AM. Meet Priya at Gate 2. To reschedule, contact your adviser.',
  },
  {
    label: 'Instalment', icon: CalendarDays, sender: 'VM-HOMES', title: 'Clarify the next milestone.',
    copy: 'Remind buyers about an upcoming payment. Check the ledger first and stop reminders once the payment is matched.',
    message: 'Your next Lakeview Homes instalment is due on 15 June. Review the demand letter in your buyer portal or contact your relationship manager.',
  },
  {
    label: 'EMI update', icon: Landmark, sender: 'VM-FINPAY', title: 'Keep borrowers updated.',
    copy: 'Let borrowers know when a repayment has been recorded. Keep account details inside the app.',
    message: 'Your June EMI has been received. Open the FinPay app to view your receipt and updated repayment schedule.',
  },
  {
    label: 'Order alert', icon: Package, sender: 'VM-SHOPIN', title: 'Let buyers plan their day.',
    copy: 'Send a delivery window when a parcel leaves the hub so customers know when to expect it.',
    message: 'Urban Store order #8421 is out for delivery. Expect your parcel today between 2 and 4 PM. Track it in the app.',
  },
];

const reports = [
  [CircleCheck, 'Delivered', 'The network reported delivery. This doesn’t mean the customer read the message.', 'Avoid sending a duplicate.'],
  [Clock, 'Pending', 'The network hasn’t returned a final delivery status yet.', 'Check again before retrying.'],
  [XCircle, 'Failed', 'The message couldn’t be delivered. Check the reported reason and the phone number.', 'Correct the issue or offer a call.'],
];

export default function BusinessSms() {
  const [example, setExample] = useState(examples[0]);
  const [draft, setDraft] = useState(example.message);
  const [preview, setPreview] = useState({ ...example, version: 0 });

  function showPreview(item, message) {
    setPreview(previous => ({ ...item, message, version: previous.version + 1 }));
  }

  function selectExample(item) {
    setExample(item);
    setDraft(item.message);
    showPreview(item, item.message);
  }

  return (
    <div className="reach sms-business">
      <section className="reach-intro">
        <div className="reach-wrap reach-split">
          <div>
            <div className="reach-label"><ChannelBrandLogo brandKey="sms" size={26}/> Business SMS</div>
            <h1>Reach customers<br/>with a <span>text.</span></h1>
            <p>Send bulk updates, confirm payments and share offers by SMS. Customers can read your messages without mobile data.</p>
            <div className="reach-actions">
              <Link to="/contact" className="vr-btn-primary">Talk to an expert <ArrowRight size={17}/></Link>
              <a href="#sms-examples" className="vr-btn-secondary">Try a message <ArrowDown size={16}/></a>
            </div>
            <a className="sms-config-link" href="#sms-api-setup">Configure SMS with API <ArrowRight size={16}/></a>
          </div>
          <div className="reach-stage">
            <div className="reach-phone">
              <div className="reach-bar" aria-hidden="true">10:24 <Signal size={14}/><Wifi size={14}/><BatteryFull size={18}/></div>
              <div className="reach-sender"><ChannelBrandLogo brandKey="sms" size={32}/><div>{preview.sender}<small>Text message · Preview</small></div></div>
              <div className="sms-screen" aria-live="polite" key={preview.version}>
                <small>Today, 10:24 AM</small>
                <div className="sms-bubble">{preview.message}</div>
                {preview.message === examples[0].message &&
                  <div className="sms-digits" aria-hidden="true">{preview.message.slice(0,6).split('').map((n,i) => <b key={i} style={{animationDelay:(i * 100 + 300) + 'ms'}}>{n}</b>)}</div>}
                <div className="sms-sent"><CheckCheck size={18}/> Delivered · Example</div>
              </div>
            </div>
            <div className="reach-package" aria-hidden="true"><preview.icon size={30}/></div>
          </div>
        </div>
      </section>
      <SmsCampaigns onUse={mode => {
        selectExample(mode);
        document.getElementById('sms-examples').scrollIntoView?.({block:'start'});
      }}/>
      <section id="sms-examples" className="reach-wrap sms-studio">
        <div className="reach-label"><MessageSquareText size={18}/> SMS examples</div>
        <h2>What do you want to send?</h2>
        <div className="sms-types" role="group" aria-label="Message type">
          {(example.id ? [example, ...examples] : examples).map(item => <button key={item.label} aria-pressed={item === example} onClick={() => selectExample(item)}>
            <item.icon size={20}/>{item.label}
          </button>)}
        </div>
        <div className="sms-editor">
          <div>
            <h3>{example.title}</h3><p>{example.copy}</p>
            <small>Try your own wording with sample details. This preview stays in your browser.</small>
          </div>
          <form onSubmit={event => {
            event.preventDefault();
            showPreview(example, draft.trim());
            document.querySelector('.sms-business .reach-stage').scrollIntoView?.({block:'center'});
          }}>
            <label htmlFor="sms-draft">Message <small>{draft.length} / 160 characters</small></label>
            <textarea id="sms-draft" rows={4} maxLength={160} value={draft} onChange={event => setDraft(event.target.value)}/>
            <div className="reach-actions">
              <button className="vr-btn-primary" disabled={!draft.trim()}>Preview on phone <Send size={16}/></button>
              <button className="sms-reset" type="button" onClick={() => selectExample(example)}><RotateCcw size={15}/> Reset</button>
            </div>
          </form>
        </div>
      </section>
      <section className="sms-reports">
        <div className="reach-wrap">
          <div className="reach-label"><CheckCheck size={19}/> Delivery reports</div>
          <h2>Did the message arrive?</h2>
          <div className="sms-results">
            {reports.map(([Icon, title, copy, next]) => <article key={title}>
              <h3><Icon size={23}/>{title}</h3><p>{copy}</p><strong>{next}</strong>
            </article>)}
          </div>
          <Link to="/observability">Explore delivery reports <ArrowRight size={16}/></Link>
        </div>
      </section>
      <SmsSetup/>
      <section className="reach-wrap guide-faq">
        <div><div className="reach-label">SMS FAQs</div><h2>Before your first send</h2>
          <Link to="/developers">For developers <ArrowRight size={16}/></Link>
        </div>
        <div>
          <details><summary>Can I send the same update to many customers?<Plus size={20}/></summary><p>Yes. Choose the group that needs the update, personalise the message and test it with your team before sending in bulk.</p></details>
          <details><summary>What should I prepare?<Plus size={20}/></summary><p>Bring a sample text, your preferred sender name, where your customers are based and your estimated monthly volume. Our team can help with sender and template setup.</p></details>
          <details><summary>What if a login code doesn’t arrive?<Plus size={20}/></summary><p>Let the customer check their number and request a fresh code. You can also offer an automated voice call.</p><Link to="/voice-api">Explore voice calls <ArrowRight size={16}/></Link></details>
        </div>
      </section>
      <section className="reach-wrap reach-end">
        <div><h2>Plan your first SMS campaign</h2><p>Talk through your message, audience and monthly volume with our team.</p></div>
        <div className="reach-actions">
          <Link className="vr-btn-primary" to="/contact">Talk to an expert <ArrowRight size={17}/></Link>
          <Link className="vr-btn-secondary" to="/pricing">View pricing</Link>
        </div>
      </section>
    </div>
  );
}
