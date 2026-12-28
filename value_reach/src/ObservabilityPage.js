import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChartColumn, ArrowRight } from 'lucide-react';
import { Brand } from './ChannelExperiences';

const events = [
  [
    '10:42',
    'whatsapp',
    'Visit confirmation',
    'Delivered',
    'Delivery confirmed. Wait for the buyer to reply.',
  ],
  [
    '10:40',
    'email',
    'Payment receipt',
    'Failed',
    'Mailbox not found. Check the address before sending again.',
  ],
  ['10:34', 'sms', 'Order dispatched', 'Pending', 'Waiting for a network update. Avoid a duplicate text.'],
  [
    '10:31',
    'rcs',
    'Property brochure',
    'Failed',
    'RCS was unavailable. Check whether a text alternative is appropriate.',
  ],
  ['10:28', 'sms', 'Login code', 'Delivered', 'Delivery confirmed. Check sign-in separately.'],
  [
    '10:25',
    'voice',
    'Appointment reminder',
    'Connected',
    'Call connected. Check keypad input for confirmation.',
  ],
];

export default function ObservabilityPage() {
  const [filter, setFilter] = useState('All');
  const rows = events.filter((row) => filter === 'All' || row[3] === filter);
  return (
    <div className="suite reports">
      <div className="suite-wrap suite-section">
        <div className="suite-label">
          <ChartColumn />
          Delivery reports · Sample data
        </div>
        <h1>
          See what reached <em>your customers.</em>
        </h1>
        <p>Filter these example events by status. Open an event to see how your team can respond.</p>
        <div className="report-filters">
          {['All', 'Delivered', 'Pending', 'Failed', 'Connected'].map((status) => (
            <button key={status} aria-pressed={status === filter} onClick={() => setFilter(status)}>
              {status}
              <b>{status === 'All' ? events.length : events.filter((e) => e[3] === status).length}</b>
            </button>
          ))}
        </div>
        <div className="report-table" key={filter}>
          {rows.map(([time, channel, title, status, copy]) => (
            <details key={time}>
              <summary>
                <time>{time}</time>
                <Brand name={channel} />
                <strong>{title}</strong>
                <span data-state={status}>{status}</span>
              </summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
        <div className="suite-tail">
          <p>Delivery confirms a network event. It doesn’t confirm that a person read the message.</p>
          <Link to="/automation">
            Plan a follow-up <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}
