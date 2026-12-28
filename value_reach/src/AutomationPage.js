import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Workflow, ArrowRight } from 'lucide-react';
import { Brand, Actions } from './ChannelExperiences';

const flows = [
  ['Order update', 'Order dispatched', 'whatsapp', 'Send a tracking link', 'sms', 'Text the delivery window'],
  [
    'Login code',
    'Customer requests a code',
    'sms',
    'Send a one-time code',
    'voice',
    'Offer a call to read the code',
  ],
  [
    'Site visit',
    'Buyer books a visit',
    'rcs',
    'Share a map and visit details',
    'whatsapp',
    'Share the meeting point in chat',
  ],
];

export default function AutomationPage() {
  const [flow, setFlow] = useState(flows[0]);
  const [outcome, setOutcome] = useState('Failed');
  return (
    <div className="suite auto">
      <div className="suite-wrap suite-section">
        <div className="suite-label">
          <Workflow /> Follow-up automation
        </div>
        <h1>
          When should you <em>follow up?</em>
        </h1>
        <p>
          Choose an example and change the delivery result to see how the next action changes. No messages are
          sent.
        </p>
        <div className="suite-tabs">
          {flows.map((item) => (
            <button key={item[0]} aria-pressed={item === flow} onClick={() => setFlow(item)}>
              {item[0]}
            </button>
          ))}
        </div>
        <div className="auto-flow">
          <article>
            <small>01 · Trigger</small>
            <h3>{flow[1]}</h3>
            <Brand name={flow[2]} />
            <p>{flow[3]}</p>
          </article>
          <article>
            <small>02 · Try a result</small>
            <h3>Delivery status</h3>
            <div className="suite-tabs">
              {['Delivered', 'Pending', 'Failed'].map((s) => (
                <button key={s} aria-pressed={s === outcome} onClick={() => setOutcome(s)}>
                  {s}
                </button>
              ))}
            </div>
          </article>
          <article key={flow[0] + outcome} aria-live="polite">
            <small>03 · Next action</small>
            {outcome === 'Failed' ? (
              <>
                <h3>{flow[5]}</h3>
                <Brand name={flow[4]} />
                <p>Use the backup only if the customer agreed to this channel.</p>
              </>
            ) : outcome === 'Pending' ? (
              <>
                <h3>Wait for an update</h3>
                <p>Check the report again before trying another channel.</p>
              </>
            ) : (
              <>
                <h3>Stop the backup</h3>
                <p>The network confirmed delivery. Avoid a duplicate message.</p>
              </>
            )}
          </article>
        </div>
        <Link to="/observability">
          Inspect sample reports <ArrowRight />
        </Link>
      </div>
      <section className="suite-tint">
        <div className="suite-wrap suite-section suite-split">
          <div>
            <h2>Set limits before sending</h2>
            <Actions />
          </div>
          <div>
            <h3>Respect quiet hours</h3>
            <p>Choose when non-urgent updates can go out and limit repeat reminders.</p>
            <h3>Hand off to a person</h3>
            <p>
              When a customer disputes a payment, pause automated follow-ups and let accounts investigate.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
