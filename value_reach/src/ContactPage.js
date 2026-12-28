import React, { useState } from 'react';
import { Mail, MessagesSquare } from 'lucide-react';
import ContactDetails from './ContactDetails';

export function Enquiry({ initial = {} }) {
  const [draft, setDraft] = useState('');
  function prepare(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const body = [
      'Hello ValueReach,',
      values.get('message'),
      'Channels: ' + (values.getAll('channel').join(', ') || 'Help me choose'),
      'Monthly volume: ' + values.get('volume'),
      values.get('name'),
      values.get('email'),
      values.get('phone'),
    ]
      .filter(Boolean)
      .join('\n');
    setDraft(body);
  }
  return (
    <form className="enquiry" onSubmit={prepare} onChange={() => setDraft('')}>
      <h2>Tell us what you need</h2>
      <div className="enquiry-pair">
        <label>
          Your name
          <input name="name" required autoComplete="name" maxLength={80} />
        </label>
        <label>
          Work email
          <input name="email" required type="email" autoComplete="email" maxLength={120} />
        </label>
        <label>
          Phone (optional)
          <input name="phone" type="tel" autoComplete="tel" maxLength={25} />
        </label>
        <label>
          Monthly volume
          <select name="volume" defaultValue={initial.volume}>
            {initial.volume && <option>{initial.volume}</option>}
            {['Not sure yet', 'Under 100K', '100K – 1M', '1M – 10M', 'Over 10M'].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      </div>
      <fieldset>
        <legend>Channels of interest</legend>
        {['WhatsApp', 'SMS', 'RCS', 'Voice', 'Email'].map((c) => (
          <label key={c}>
            <input type="checkbox" name="channel" value={c} defaultChecked={initial.channel === c} />
            {c}
          </label>
        ))}
      </fieldset>
      <label>
        What would you like to do?
        <textarea
          name="message"
          defaultValue={initial.message}
          maxLength={500}
          rows={3}
          placeholder="For example, send payment reminders and track replies."
        />
      </label>
      {!draft ? (
        <button type="submit">
          Prepare email <Mail size={17} />
        </button>
      ) : (
        <div role="status">
          <p>Your draft is ready. Open your email app to review and send it, or copy the text below.</p>
          <a
            href={'mailto:info@valuereach.in?subject=ValueReach%20enquiry&body=' + encodeURIComponent(draft)}
          >
            Open email app <Mail size={16} />
          </a>
          <pre>{draft}</pre>
        </div>
      )}
    </form>
  );
}

export default function ContactPage() {
  return (
    <div className="suite contact">
      <div className="suite-wrap suite-split">
        <div>
          <div className="suite-label">
            <MessagesSquare />
            Contact ValueReach
          </div>
          <h1>
            Let’s talk about <em>your customers.</em>
          </h1>
          <p>
            Need a quote, a demo or help choosing a channel? Call us directly or prepare an email with your
            requirements.
          </p>
          <ContactDetails />
        </div>
        <Enquiry />
      </div>
    </div>
  );
}
