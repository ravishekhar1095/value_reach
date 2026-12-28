import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Workflow, ChartColumn, Users, CircleCheck } from 'lucide-react';
import { Actions, Brand } from './ChannelExperiences';

const journeys = [
  [
    'Site visit',
    'A buyer requests a tour',
    'whatsapp',
    'Choose a time to visit Lakeview Homes this weekend.',
    'sms',
    'Your visit is confirmed for Saturday at 11 AM. Meet Priya at Gate 2.',
    'Visit confirmed',
  ],
  [
    'Payment',
    'An instalment is matched',
    'email',
    'Your June payment receipt is ready in the buyer portal.',
    'whatsapp',
    'Payment received. We’ve closed the reminder for this instalment.',
    'Reminder stopped',
  ],
  [
    'Appointment',
    'An appointment is due',
    'voice',
    'Your visit is tomorrow at 10 AM. Press 1 to confirm.',
    'sms',
    'Appointment confirmed. Please arrive ten minutes early.',
    'Booking updated',
  ],
  [
    'Delivery',
    'A parcel leaves the hub',
    'rcs',
    'Choose a delivery slot for order #8421.',
    'email',
    'You selected 2–4 PM. View the details in your order summary.',
    'Slot selected',
  ],
];

export default function PlatformPage() {
  const [flow, setFlow] = useState(journeys[0]);
  return (
    <div className="suite platform">
      <section className="suite-wrap suite-split">
        <div>
          <div className="suite-label">
            <Layers />
            ValueReach platform
          </div>
          <h1>
            Five channels.
            <br />
            <em>One customer journey.</em>
          </h1>
          <p>
            Connect WhatsApp, SMS, RCS, voice and email. Choose how to start a conversation, what happens next
            and when to stop sending reminders.
          </p>
          <Actions />
        </div>
        <div className="platform-preview">
          <div className="suite-label">Try a customer journey</div>
          <div className="suite-tabs">
            {journeys.map((item) => (
              <button key={item[0]} aria-pressed={flow === item} onClick={() => setFlow(item)}>
                {item[0]}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="platform-path" key={flow[0]}>
            <strong>{flow[1]}</strong>
            {[2, 4].map((i) => (
              <article key={i}>
                <Brand name={flow[i]} />
                <p>{flow[i + 1]}</p>
              </article>
            ))}
            <strong>
              <CircleCheck size={18} />
              {flow[6]} · Example
            </strong>
          </div>
        </div>
      </section>
      <section className="suite-tint">
        <div className="suite-wrap suite-section">
          <h2>What would you like to do?</h2>
          <div className="suite-cards">
            {[
              [
                Users,
                'Choose a channel',
                'Compare a text alert, a chat and a call for the same customer.',
                '/channels',
              ],
              [
                Workflow,
                'Plan a follow-up',
                'Try a second channel if the first message fails.',
                '/automation',
              ],
              [
                ChartColumn,
                'Check delivery',
                'See what arrived, what’s pending and what needs attention.',
                '/observability',
              ],
            ].map(([Icon, title, copy, to]) => (
              <Link key={to} to={to}>
                <Icon />
                <h3>{title}</h3>
                <p>{copy}</p>
                <ArrowRight />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="suite-wrap suite-section suite-tail">
        <h2>How does your team work?</h2>
        <Link to="/industries">
          See industry examples <ArrowRight />
        </Link>
      </div>
    </div>
  );
}
