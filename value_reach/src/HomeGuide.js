import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Landmark,
  ArrowRight,
  ShoppingBag,
  Truck,
  GraduationCap,
  Stethoscope,
  Plus,
  Send,
  ListChecks,
  ChartColumn,
  Route,
} from 'lucide-react';
import ChannelBrandLogo, { channelBrands } from './ChannelBranding';
import { realEstate, fintech } from './industryJourneys';
import './HomeGuide.css';

const industries = [
  { name: 'Real Estate', icon: Building2, journeys: realEstate },
  { name: 'Fintech', icon: Landmark, journeys: fintech },
  {
    name: 'Retail',
    icon: ShoppingBag,
    title: 'From checkout to delivery',
    steps: [
      ['email', 'Confirm the order', 'Send an itemised receipt that buyers can save.'],
      ['whatsapp', 'Share the tracking link', 'Let buyers ask about delivery in the same chat.'],
      ['sms', 'Send a pickup code', 'Give buyers a short code to collect their parcel.'],
    ],
  },
  {
    name: 'Healthcare',
    icon: Stethoscope,
    title: 'From booking to check-in',
    steps: [
      ['sms', 'Confirm the booking', 'Text the appointment time and clinic address.'],
      ['voice', 'Remind the patient', 'Let callers confirm or request a different slot.'],
      ['whatsapp', 'Share directions', 'Send a map link and answer questions about parking.'],
    ],
  },
  {
    name: 'Education',
    icon: GraduationCap,
    title: 'From enquiry to enrolment',
    steps: [
      ['rcs', 'Show available courses', 'Let students browse course options and start dates.'],
      ['whatsapp', 'Answer questions', 'Help applicants check eligibility and fees in chat.'],
      ['email', 'Send the welcome pack', 'Share the timetable and a checklist for the first day.'],
    ],
  },
  {
    name: 'Logistics',
    icon: Truck,
    title: 'From dispatch to doorstep',
    steps: [
      ['sms', 'Confirm dispatch', 'Text the shipment number as the parcel leaves the hub.'],
      ['rcs', 'Offer delivery slots', 'Let recipients choose a time with a quick reply.'],
      ['voice', 'Confirm availability', 'Call before arrival to check someone is home.'],
    ],
  },
];

const preparation = {
  whatsapp: 'Choose a business number and draft a message template for your first update.',
  sms: 'Prepare a sender ID and the text of your first alert or login code.',
  rcs: 'Gather your brand logo, product images and the actions customers can take.',
  voice: 'Write a short greeting and decide what each keypad option should do.',
  email: 'Choose a sending domain and plan how to authenticate it before sending.',
};

const questions = [
  [
    'Can I use multiple channels for one customer?',
    'Yes. For example, send an order confirmation by email, then share a delivery update on WhatsApp. Use the channels your customer has agreed to receive messages on.',
  ],
  [
    'What if a message doesn’t arrive?',
    'Check the delivery report for the reason. For urgent updates, you can set up a follow-up on another channel, such as SMS after a failed WhatsApp message.',
  ],
  [
    'What affects the cost?',
    'Your choice of channel, destination, message type and monthly volume affect pricing. For a quote, share an example message and how often you expect to send it.',
  ],
  [
    'How do I know whether it’s working?',
    'Start with delivery reports, then check the outcome you care about, such as confirmed appointments or completed sign-ins. A delivery receipt alone doesn’t show whether someone acted.',
  ],
];

function ResponseExample({ message, replies }) {
  const [selected, setSelected] = useState(replies[0]);
  return (
    <div className="guide-response">
      <div>
        <strong>Sample customer message</strong>
        <p>{message}</p>
        <div className="guide-replies" role="group" aria-label="Try a customer reply">
          {replies.map((reply) => (
            <button key={reply[0]} aria-pressed={selected === reply} onClick={() => setSelected(reply)}>
              {reply[0]}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <small>Next step for the team</small>
        <h4>{selected[1]}</h4>
        <p>{selected[2]}</p>
      </div>
    </div>
  );
}

function IndustryFlow({ industry }) {
  const teams = Object.keys(industry.journeys || {});
  const [team, setTeam] = useState(teams[0]);
  const flow = industry.journeys?.[team] || industry;
  return (
    <div className="guide-flow">
      {industry.journeys && (
        <div className="guide-teams" role="group" aria-label={industry.name + ' teams'}>
          {teams.map((name) => (
            <button key={name} aria-pressed={team === name} onClick={() => setTeam(name)}>
              {name}
            </button>
          ))}
        </div>
      )}
      <div aria-live="polite">
        <h3>{flow.title}</h3>
        {flow.intro && <p className="guide-intro">{flow.intro}</p>}
      </div>
      <ol key={`steps-${team}`}>
        {flow.steps.map(([key, title, copy, owner]) => (
          <li key={title}>
            <span>
              <ChannelBrandLogo brandKey={key} size={25} />
              {channelBrands[key].label}
            </span>
            {owner && <small>{owner}</small>}
            <h4>{title}</h4>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
      {flow.replies && <ResponseExample key={team} message={flow.message} replies={flow.replies} />}
    </div>
  );
}

export function IndustryGuide({ dedicated = false }) {
  const [industry, setIndustry] = useState(industries[0]);
  const Heading = dedicated ? 'h1' : 'h2';
  return (
    <section className="guide-industries">
      <div className="reach-wrap">
        <div className="reach-label">
          <Route size={18} /> By industry
        </div>
        <Heading>
          {dedicated ? 'How does your industry stay in touch?' : 'Which channel fits each step?'}
        </Heading>
        <div className="guide-options" role="group" aria-label="Choose your industry">
          {industries.map((item) => (
            <button key={item.name} aria-pressed={industry === item} onClick={() => setIndustry(item)}>
              <item.icon size={18} />
              {item.name}
            </button>
          ))}
        </div>
        <IndustryFlow key={industry.name} industry={industry} />
        <Link to={dedicated ? '/use-cases' : '/industries'}>
          {dedicated ? 'Browse use cases' : 'Explore industry solutions'} <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export default function HomeGuide({ channel }) {
  const label = channelBrands[channel].label;
  return (
    <>
      <IndustryGuide />
      <section className="reach-wrap guide-start">
        <div className="reach-label">
          <ListChecks size={18} /> Getting started
        </div>
        <h2>Your first {label} campaign</h2>
        <ol>
          <li>
            <ListChecks />
            <h3>Choose one goal</h3>
            <p>
              Start with a task you can measure, like reducing missed appointments or answering order
              questions.
            </p>
          </li>
          <li>
            <Send />
            <h3>Prepare for {label}</h3>
            <p>{preparation[channel]}</p>
          </li>
          <li>
            <ChartColumn />
            <h3>Test with your team</h3>
            <p>
              Check what arrives, try the next step yourself and review delivery reports before reaching more
              customers.
            </p>
          </li>
        </ol>
      </section>
      <section className="reach-wrap guide-faq">
        <div>
          <div className="reach-label">FAQs</div>
          <h2>Before you start</h2>
          <Link to="/faq">
            More questions <ArrowRight size={17} />
          </Link>
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={20} />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
