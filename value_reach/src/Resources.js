import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Braces, HelpCircle, Building2, Briefcase } from 'lucide-react';
import { Actions, Brand } from './ChannelExperiences';
import { SmsSetup } from './SmsTools';
import { channelExamples } from './channelExamples';
import { channelBrandOrder } from './ChannelBranding';

const articles = [
  [
    'Customer experience',
    'Choose a channel for a delivery update',
    'A buyer waiting for a parcel needs a delivery window. A buyer who needs to change it also needs a way to reply.',
    'Send the window by SMS when a short update is enough. Use WhatsApp for questions or an RCS card for a choice of slots. Keep the order reference consistent so the buyer can recognise the same delivery across channels.',
    '/channels',
    'Compare channels',
  ],
  [
    'Sales',
    'Follow up after a site visit',
    'A generic brochure rarely answers the questions a buyer asked during a visit.',
    'Capture the unit and floor plan they preferred. Email a cost sheet with the payment milestones, then ask when they would like to speak again. Give one adviser responsibility for the follow-up to avoid duplicate calls.',
    '/industries',
    'See the property example',
  ],
  [
    'Collections',
    'When a buyer says they already paid',
    'A second reminder can create confusion when the bank has debited a payment but the ledger has not updated.',
    'Pause the reminder and ask accounts to check the reference through your usual private process. Tell the buyer when to expect an update. After matching the payment, share a receipt and close the reminder.',
    '/whatsapp-business-api',
    'Try the collections chat',
  ],
  [
    'Reporting',
    'Read a delivery report before retrying',
    'Pending and failed messages need different responses.',
    'Wait for a final result on pending messages. For failures, check the reason first. A mistyped address needs a correction, while an unavailable channel may call for a different way to reach the customer.',
    '/observability',
    'Inspect a report',
  ],
];

export function Blog() {
  const [post, setPost] = useState(articles[0]);
  return (
    <div className="suite library">
      <div className="suite-wrap suite-section">
        <div className="suite-label">
          <BookOpen />
          ValueReach guides
        </div>
        <h1>
          Better customer <em>messages.</em>
        </h1>
        <div className="reading">
          <div>
            {articles.map((item) => (
              <button key={item[0]} aria-pressed={item === post} onClick={() => setPost(item)}>
                <small>{item[0]}</small>
                {item[1]}
              </button>
            ))}
          </div>
          <article key={post[0]} aria-live="polite">
            <small>{post[0]} · Quick read</small>
            <h2>{post[1]}</h2>
            <p>{post[2]}</p>
            <p>{post[3]}</p>
            <Link to={post[4]}>
              {post[5]} <ArrowRight />
            </Link>
          </article>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <div className="suite about">
      <div className="suite-wrap suite-split">
        <div>
          <div className="suite-label">
            <Building2 />
            About ValueReach
          </div>
          <h1>
            Behind every message is <em>a team.</em>
          </h1>
          <p>
            Valuereach Digital Solutions Private Limited helps businesses manage customer conversations across
            SMS, WhatsApp, RCS, email and voice.
          </p>
          <Actions />
        </div>
        <div className="about-mark">
          <img src="/logo-transparent.png" alt="ValueReach" />
          <div>
            {channelBrandOrder.map((name) => (
              <Brand key={name} name={name} />
            ))}
          </div>
        </div>
      </div>
      <div className="suite-tint">
        <div className="suite-wrap suite-section">
          <h2>How we help</h2>
          <div className="suite-cards">
            {[
              [
                'Sales teams',
                'Keep track of an enquiry from the first question to a confirmed visit.',
                '/industries',
              ],
              [
                'Service teams',
                'Let customers ask for help and connect them with the right person.',
                '/sigmo',
              ],
              [
                'Operations teams',
                'Check delivery outcomes before sending another update.',
                '/observability',
              ],
            ].map(([title, text, path]) => (
              <Link key={title} to={path}>
                <h3>{title}</h3>
                <p>{text}</p>
                <ArrowRight />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function UseCases() {
  const [name, setName] = useState('whatsapp');
  const paths = {
    whatsapp: '/whatsapp-business-api',
    sms: '/sms-api',
    voice: '/voice-api',
    rcs: '/rcs-messaging',
    email: '/email-api',
  };
  return (
    <div className="suite cases">
      <div className="suite-wrap suite-section">
        <div className="suite-label">
          <Briefcase />
          Business use cases
        </div>
        <h1>
          Start with a <em>customer question.</em>
        </h1>
        <div className="suite-tabs">
          {channelBrandOrder.map((key) => (
            <button key={key} aria-pressed={name === key} onClick={() => setName(key)}>
              <Brand name={key} />
            </button>
          ))}
        </div>
        <div className="suite-cards" key={name}>
          {channelExamples[name].items.map(({ id, icon: Icon, question, copy, reply, to }) => (
            <Link key={id} to={to || paths[name]}>
              <Icon />
              <h3>{question}</h3>
              <p>{copy}</p>
              <blockquote>{reply}</blockquote>
              <ArrowRight />
            </Link>
          ))}
        </div>
        <div className="suite-tail">
          <h2>Working across channels?</h2>
          <Link to="/industries">
            Explore industry journeys <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}

const answers = [
  [
    'Channels',
    'Which channel should I start with?',
    'Choose SMS for a short alert, email for a detailed record and WhatsApp for a conversation. Try RCS for visual choices or voice for a spoken reminder.',
    '/channels',
  ],
  [
    'Pricing',
    'What affects my monthly bill?',
    'Channel, destination, message category and volume all matter. Use the estimator to compare scenarios and ask for a quote for your actual mix.',
    '/pricing',
  ],
  [
    'Pricing',
    'How do WhatsApp costs work?',
    'Separate customer service updates from promotional messages when requesting rates. Volume and destination can also affect the quote.',
    '/pricing',
  ],
  [
    'Delivery',
    'What happens if a customer cannot receive RCS?',
    'Prepare a shorter SMS alternative and send it only when the customer has agreed to texts and the original attempt cannot be delivered.',
    '/automation',
  ],
  [
    'Delivery',
    'Does delivered mean read?',
    'No. The delivery event and a customer response are different. Check the delivery status before following up.',
    '/observability',
  ],
  [
    'Setup',
    'What do I need to send SMS in India?',
    'Bring your business details, sender ID, proposed templates and any existing DLT registration details to the onboarding conversation.',
    '/contact',
  ],
  [
    'Setup',
    'Can I switch from another provider?',
    'Start with one message type, review sender details and templates, then test with a small group before moving more traffic.',
    '/api-integration',
  ],
];

export function Questions() {
  const [query, setQuery] = useState('');
  const results = answers.filter((row) =>
    row.slice(0, 3).join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="suite help">
      <div className="suite-tint">
        <div className="suite-wrap suite-section">
          <div className="suite-label">
            <HelpCircle />
            Help centre
          </div>
          <h1>
            What can we <em>help with?</em>
          </h1>
          <input
            type="search"
            aria-label="Search questions"
            placeholder="Search pricing, SMS, delivery…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="suite-wrap suite-section reading">
        <div>
          <h3>Browse by topic</h3>
          {['', 'Channels', 'Pricing', 'Delivery', 'Setup'].map((topic) => (
            <button key={topic} aria-pressed={topic === query} onClick={() => setQuery(topic)}>
              {topic || 'All questions'}
            </button>
          ))}
        </div>
        <div>
          {results.map(([topic, q, a, to]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
              <Link to={to}>
                Explore {topic.toLowerCase()} <ArrowRight />
              </Link>
            </details>
          ))}
          {!results.length && (
            <p>
              No matching questions. Try another phrase or <Link to="/contact">contact us</Link>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function Integration() {
  return (
    <div className="suite integration">
      <div className="suite-wrap suite-section">
        <div className="suite-label">
          <Braces />
          API integration
        </div>
        <h1>
          From a request to a <em>delivery event.</em>
        </h1>
        <p>
          Choose a channel, prepare your template and use the response ID to follow the message. Try a local
          example below.
        </p>
        <div className="suite-tabs">
          <Link to="/developers">
            Node.js, Python and cURL examples <ArrowRight />
          </Link>
        </div>
      </div>
      <div className="reach">
        <SmsSetup />
      </div>
      <div className="suite-tint">
        <div className="suite-wrap suite-section suite-tail">
          <h2>Check the outcome</h2>
          <Link to="/observability">
            Explore sample delivery events <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}
