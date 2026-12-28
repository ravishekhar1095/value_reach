import HomeGuide from './HomeGuide';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowLeft, ArrowRight, BadgeCheck, KeyRound, CheckCheck, MapPin, PhoneCall, LockKeyhole, CircleCheck, Mail, ReceiptText, MessageCircle, Signal, Wifi, BatteryFull, ArrowDown, MessagesSquare } from 'lucide-react';
import ChannelBrandLogo, { channelBrands } from './ChannelBranding';
import { channelExamples } from './channelExamples';
import './CommunicationHome.css';

const channels = {
  whatsapp: {
    path: '/whatsapp-business-api', icon: MessageCircle, status: 'Read',
    heading: ['Share order', 'updates on', 'WhatsApp.'],
    description: 'Answer delivery questions in the same chat. Show buyers when their order will arrive and let them track it with a tap.',
  },
  sms: {
    path: '/sms-api', icon: KeyRound, status: 'Delivered',
    heading: ['Send login', 'codes by', 'SMS.'],
    description: 'Help customers sign in with a one-time code sent straight to their phone. No internet connection is needed to receive the text.',
  },
  rcs: {
    path: '/rcs-messaging', icon: MapPin, status: 'Delivered',
    heading: ['Show the', 'route with', 'RCS.'],
    description: 'Give buyers a map, an arrival time and a tracking button in one message so they can see where their parcel is.',
  },
  voice: {
    path: '/voice-api', icon: PhoneCall, status: 'Connected',
    heading: ['Remind', 'customers', 'by phone.'],
    description: 'Use automated voice calls to remind customers about appointments. They can confirm by pressing a key during the call.',
  },
  email: {
    path: '/email-api', icon: Mail, status: 'Delivered',
    heading: ['Send order', 'receipts', 'by email.'],
    description: 'Give customers a clear record of what they bought, how much they paid and when their order will arrive.',
  },
};

// Shown before a visitor picks a channel, so the page opens with the company.
const overview = {
  heading: ['One platform', 'for every', 'conversation.'],
  description: 'ValueReach helps businesses message and call their customers on WhatsApp, SMS, RCS, email and voice. Send updates, answer questions and pass each reply to the right team.',
  rows: [
    ['whatsapp', 'Your order is on its way'],
    ['sms', 'Your login code is ready'],
    ['rcs', 'See your delivery route'],
    ['voice', 'Appointment confirmed'],
    ['email', 'Your payment receipt'],
  ],
};

function OverviewPhone() {
  return (
    <>
      <div className="reach-sender">
        <img src="/logo-transparent.png" alt="ValueReach"/>
        <small>Sample messages</small>
      </div>
      <ul className="reach-overview">
        {overview.rows.map(([key, text]) => (
          <li key={key}><Link to={channels[key].path}>
            <ChannelBrandLogo brandKey={key} size={28}/>
            <span><strong>{channelBrands[key].label}</strong>{text}</span>
            <ArrowRight size={15} aria-hidden="true"/>
          </Link></li>
        ))}
      </ul>
    </>
  );
}

function ChannelScene({ channel }) {
  if (channel === 'sms') return (
    <div className="reach-code">
      <span className="reach-lock" aria-hidden="true">
        <LockKeyhole size={32}/><CircleCheck size={34}/>
      </span>
      <strong>Your login code</strong>
      <div>{[4, 8, 2, 9, 1, 6].map((digit, i) =>
        <b key={i} style={{ animationDelay: (i + 3) * 150 + 'ms' }}>{digit}</b>)}</div>
      Valid for 5 minutes. Never share this code.
    </div>
  );
  if (channel === 'voice') return (
    <div className="reach-call">
      <span className="reach-ring"><PhoneCall size={28}/></span>
      <div aria-hidden="true">{[2,4,6,3,5,8,4,2,5,7,4,3,6,4,2,3,5,7,4,2,4,3,2].map((height, i) =>
        <i key={i} style={{ height: height * 6, animationDelay: (i * 32 + 400) + 'ms', animationDuration: (510 + height * 42) + 'ms' }}/>)}</div>
      <strong>Appointment reminder</strong>
      “Hi Aisha, your fitting is tomorrow at 11 AM. Press one to confirm.”
    </div>
  );
  if (channel === 'rcs') return (
    <svg className="reach-map" viewBox="0 0 300 120" aria-hidden="true">
      <path fill="#d8efdc" d="M0 0h70v40H0zM168 90h90v30h-90z"/>
      <path stroke="white" strokeWidth="8" fill="none" d="M0 40h300M0 90h300M70 0v120M168 0v120M258 0v120M110 0l42 120"/>
      <path d="M70 90H168V40H258" stroke="#c5b6ec" strokeWidth="5" strokeDasharray="5 4" fill="none"/>
      <path className="reach-route" d="M70 90H168V40H258" pathLength="1" stroke="#7546db" strokeWidth="5" fill="none"/>
      <circle cx="70" cy="90" r="7" fill="#7546db"/>
      <g className="reach-courier" transform="translate(258 40)">
        <circle r="15" fill="#7546db" opacity=".2"/>
        <circle r="8" fill="#7546db" stroke="white" strokeWidth="3"/>
      </g>
      <MapPin className="reach-pin" x="242" y="10" size={32} fill="#7546db" color="white"/>
    </svg>
  );
  if (channel === 'email') return (
    <div className="reach-mail">
      <Mail className="reach-envelope" size={65} strokeWidth={1.5} aria-hidden="true"/>
      <div className="reach-receipt">
        <ReceiptText size={26}/> Receipt #8421
        <div>Cotton shirt <b>₹1,299</b></div>
        <div>Shipping <b>Free</b></div>
      </div>
    </div>
  );
  return (
    <div className="reach-chat">
      <span>When will my order arrive?</span>
      <div className="reach-typing" aria-hidden="true"><i/><i/><i/></div>
      <span>Hi Aisha! Order #8421 is on its way. <CheckCheck size={15}/></span>
    </div>
  );
}

const deliveryMessages = {
  whatsapp: ['Arriving today', 'Expect your parcel between 2 and 4 PM.'],
  rcs: ['Your delivery route', 'Your courier is heading to Indiranagar. Expected by 4 PM.'],
  email: ['Payment received', 'Thanks, Aisha! Your order will arrive today between 2 and 4 PM.'],
};

function CustomerExamples({ channel }) {
  const { title, preview, items } = channelExamples[channel];
  const label = channelBrands[channel].label;
  const [selected, setSelected] = useState(items[0].id);
  return (
    <section id="examples" className="reach-wrap reach-use" data-channel={channel} aria-labelledby="examples-heading">
      <div className="reach-label"><ChannelBrandLogo brandKey={channel} size={22}/> {label} examples</div>
      <h2 id="examples-heading">{title}</h2>
      <div className="reach-examples">
        {items.map(({ id, icon: Icon, question, copy, reply, detail, note, detailIcon: DetailIcon = Icon, to, action }) => {
          const active = selected === id;
          return (
            <div key={id} className="reach-case" data-case={id}>
              <div className="reach-question">
                <h3>
                  <button aria-expanded={active} aria-controls={id + '-answer'} aria-disabled={active}
                    onClick={event => {
                      if (active) return;
                      const question = event.currentTarget.closest('.reach-question');
                      setSelected(id);
                      if (window.matchMedia?.('(max-width:900px)').matches) {
                        requestAnimationFrame(() => question.scrollIntoView({ block: 'start' }));
                      }
                    }}>
                    <Icon size={22}/>{question}<ChevronDown size={19}/>
                  </button>
                </h3>
                {active && <div className="reach-answer">
                  <p>{copy}</p>
                  <Link to={to || channels[channel].path}>{action || `Learn about ${label}`} <ArrowRight size={17}/></Link>
                </div>}
              </div>
              <div id={id + '-answer'} className="reach-demo" hidden={!active}>
                {active && <div className="reach-thread">
                  {channel === 'whatsapp' && <div className="reach-buyer"><span>{question}</span><b>A</b></div>}
                  <div className="reach-business">
                    <div className="reach-avatar"><ChannelBrandLogo brandKey={channel} size={24}/></div>
                    <div>
                      <strong>{preview}{channel === 'whatsapp' && <BadgeCheck size={16} fill="#2463eb" color="white"/>}</strong>
                      {channel === 'voice' && <div className="reach-audio" aria-hidden="true">{[4,7,3,8,5,2,6,8,4,3,6,4,7,2,5,4,2].map((h,i) => <i key={i} style={{height:h*4, animationDelay:i*45+'ms'}}/>)}</div>}
                      {id === 'route' && <ChannelScene channel="rcs"/>}
                      {id === 'authentication' && <div className="reach-checks">{['SPF','DKIM','DMARC'].map(name => <span key={name}><CircleCheck size={15}/>{name} passed</span>)}</div>}
                      <p>{reply}</p>
                      <div className="reach-summary">
                        <DetailIcon size={25}/>
                        <div>{detail}<small>{note}</small></div>
                      </div>
                      {id === 'delivery' && <div className="reach-progress" aria-hidden="true"><i/><i/><i/></div>}
                    </div>
                  </div>
                </div>}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function CommunicationHome() {
  const [picked, setPicked] = useState(null);
  const channel = picked || 'whatsapp';
  const [tracking, setTracking] = useState(false);
  const [replay, setReplay] = useState(0);
  const { path, icon: ChannelIcon, status } = channels[channel];
  const { heading, description } = picked ? channels[picked] : overview;
  const choose = key => { setPicked(key); setTracking(false); setReplay(n => n + 1); };
  const label = channelBrands[channel].label;
  const delivery = deliveryMessages[channel];
  return (
    <div className="reach">
      <section className="reach-intro">
        <div className="reach-wrap reach-split">
          <div>
            <div className="reach-label"><MessagesSquare size={17}/> {picked ? 'Business messaging and calls' : 'Welcome to ValueReach'}</div>
            <div aria-live="polite" aria-atomic="true">
              <div className="reach-headline" key={picked || 'overview'}>
                <h1>{heading[0]} <br />{heading[1]} <br /><span>{heading[2]}</span></h1>
                <p>{description}</p>
              </div>
            </div>
            <div className="reach-actions">
              <Link className="vr-btn-primary" to="/contact">Talk to an expert <ArrowRight size={17}/></Link>
              <a className="vr-btn-secondary" href="#examples">See examples <ArrowDown size={16}/></a>
            </div>
          </div>
          <div className="reach-stage" data-channel={picked || 'overview'}>
            <div className="reach-phone">
              <div className="reach-bar" aria-hidden="true">10:24 <Signal size={14}/><Wifi size={14}/><BatteryFull size={18}/></div>
              {!picked ? <OverviewPhone/> : <>
              <div className="reach-sender">
                <ChannelBrandLogo brandKey={channel} size={31}/>
                <div>Urban Store <BadgeCheck size={16} fill="#2463eb" color="white"/><small>{label} example</small></div>
              </div>
              <div className="reach-preview" aria-live="polite">
                <div key={replay} className="reach-scene">
                  <ChannelScene channel={channel}/>
                  {delivery && <>
                    <div className="reach-copy">
                      <strong>{tracking ? 'Out for delivery' : delivery[0]}</strong>
                      {tracking ? 'Left the Bengaluru hub at 10:15 AM. Expected by 4 PM.' : delivery[1]}
                    </div>
                    <button onClick={() => setTracking(!tracking)}><MapPin size={16}/>{tracking ? 'Back to message' : 'Track order'}</button>
                  </>}
                </div>
              </div>
              <Link className="reach-more" to={path}>Explore {label} <ArrowRight size={15}/></Link>
              </>}
            </div>
            {picked && <>
            <div key={`icon-${replay}`} className="reach-package" aria-hidden="true"><ChannelIcon size={30}/></div>
            <div key={replay} className="reach-status" aria-hidden="true"><CheckCheck size={20}/> {status}</div>
            </>}
          </div>
        </div>
        <div className="reach-wrap">
          <div className="reach-switch" role="group" aria-label="Preview a communication channel">
            {picked
              ? <button className="reach-back" onClick={() => choose(null)}><ArrowLeft size={16}/>Overview</button>
              : <strong>Try a channel <ArrowRight size={16}/></strong>}
            {Object.keys(channels).map(key => (
              <button key={key} aria-pressed={picked === key} onClick={() => choose(key)}>
                <ChannelBrandLogo brandKey={key} size={27}/>{channelBrands[key].label}
              </button>
            ))}
          </div>

        </div>
      </section>
      <CustomerExamples key={channel} channel={channel} />
      <HomeGuide channel={channel}/>
      <section className="reach-wrap reach-end">
        <div>
          <h2>{picked ? `Need help with ${label}?` : 'Not sure where to start?'}</h2>
          <p>{picked ? channelExamples[channel].contact : 'Tell us how you talk to customers today. We’ll help you choose the right channels.'}</p>
        </div>
        <div className="reach-actions">
          <Link className="vr-btn-primary" to="/contact">Talk to an expert <ArrowRight size={17}/></Link>
          <Link className="vr-btn-secondary" to="/pricing">View pricing</Link>
        </div>
      </section>
    </div>
  );
}
export default CommunicationHome;
