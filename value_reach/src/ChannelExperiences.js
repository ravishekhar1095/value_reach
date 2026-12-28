import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, CheckCheck, ChevronLeft, ChevronRight, CircleCheck, Headphones, Inbox, Mail, MapPin, Phone, RotateCcw, ShieldCheck, UserRound } from 'lucide-react';
import ChannelBrandLogo, { channelBrands } from './ChannelBranding';
import WhatsAppScrollStory from './WhatsAppScrollStory';
import './ChannelExperiences.css';

export function Brand({ name, children }) {
  return <div className="cx-brand"><ChannelBrandLogo brandKey={name} size={26}/>{children || channelBrands[name].label}</div>;
}

export function Actions({ label = 'Talk to an expert' }) {
  return <div className="cx-actions"><Link to="/contact">{label}<ArrowRight size={17}/></Link><Link to="/pricing">View pricing</Link></div>;
}

function NextSteps({ channel, title, children }) {
  return (
    <section className="cx-width cx-next">
      <div><Brand name={channel}/><h2>{title}</h2><Actions/></div>
      <div>
        {children}
        <div className="cx-links"><Link to="/channels">Compare channels <ArrowRight size={15}/></Link><Link to="/developers">Developer docs <ArrowRight size={15}/></Link></div>
      </div>
    </section>
  );
}

const chats = [
  {
    name:'Sales', sender:'Lakeview Homes', greeting:'Hi Aisha! Would you like to see the two-bedroom homes at Lakeview?',
    choices:[['Book a visit','Saturday at 11 AM is reserved for you. Meet Priya at Gate 2.'],['Send floor plans','Here are the available layouts. Would you prefer a balcony or a study?']],
    note:'Turn property enquiries into visits. Share floor plans and confirm a time in the same chat.',
  },
  {
    name:'Collections', sender:'Lakeview Accounts', greeting:'Your next payment milestone is coming up. Do you need help with the demand letter?',
    choices:[['Already paid','Thanks for letting us know. Accounts will check the payment before sending another reminder.'],['Bank release pending','Our loan coordinator will contact you about the documents your bank needs.']],
    note:'Ask what’s holding up an instalment. Send payment checks to accounts and paperwork questions to a coordinator.',
  },
  {
    name:'Support', sender:'Urban Store', greeting:'Hi Aisha, order #8421 is on its way. How can we help?',
    choices:[['Track my order','Your parcel left the Bengaluru hub at 10:15 AM. Expect it by 4 PM.'],['Talk to an agent','Priya has joined this conversation. She can see your order and previous messages.']],
    note:'Answer common questions with a chatbot and bring in a team member when the customer needs help.',
  },
];

export function WhatsAppPage() {
  const [chat, setChat] = useState(chats[0]);
  const [reply, setReply] = useState(null);
  return (
    <div className="cx wa-page">
      <section className="wa-hero">
        <div className="cx-width wa-layout">
          <div>
            <Brand name="whatsapp">WhatsApp Business</Brand>
            <h1>Start a chat.<br/><em>Keep it going.</em></h1>
            <p>Help customers book visits, sort out payments and get support without leaving WhatsApp.</p>
            <Actions/>
          </div>
          <div className="wa-window">
            <div className="wa-tabs" role="group" aria-label="Try a conversation">{chats.map(item =>
              <button key={item.name} aria-pressed={item === chat} onClick={() => {setChat(item); setReply(null);}}>{item.name}</button>)}</div>
            <div className="wa-header"><UserRound size={25}/>{chat.sender}<BadgeCheck size={18}/><small>Demo chat</small></div>
            <div className="wa-feed" aria-live="polite" key={chat.name}>
              <div>{chat.greeting}</div>
              {reply && <React.Fragment key={reply[0]}>
                <div className="wa-mine">{reply[0]} <CheckCheck size={15}/></div>
                <div className="wa-return">{reply[1]}</div>
              </React.Fragment>}
            </div>
            <div className="wa-replies">{chat.choices.map(option =>
              <button key={option[0]} aria-pressed={reply === option} onClick={() => setReply(option)}>{option[0]}</button>)}
              <button aria-label="Reset conversation" onClick={() => setReply(null)}><RotateCcw size={16}/></button>
            </div>
          </div>
        </div>
      </section>
      <WhatsAppScrollStory/>
      <section className="cx-width wa-teams">
        <h2>One conversation, three teams</h2>
        {chats.map((item,i) => <article key={item.name}><b>0{i+1}</b><h3>{item.name}</h3><p>{item.note}</p></article>)}
      </section>
      <NextSteps channel="whatsapp" title="Plan your first conversation">
        <details open><summary>What should we prepare?</summary><p>Choose a business number, a message customers have agreed to receive and the team that will answer replies.</p></details>
        <details><summary>Can a chatbot handle the first reply?</summary><p>Start with quick answers and give people a clear way to ask for a person. <Link to="/sigmo">Explore chatbots</Link></p></details>
      </NextSteps>
    </div>
  );
}

const properties = [
  ['Lakeview Residences','2 bedrooms','Indiranagar','A balcony overlooking the lake','#d1edff','#315a9d'],
  ['Garden Terraces','3 bedrooms','Whitefield','A family home with a private terrace','#ffe3bc','#bf653c'],
  ['Willow Studios','Studio','Koramangala','A compact home close to the city','#d8efe5','#247364'],
];

function BuildingScene({ index }) {
  const [, , , , sky, ink] = properties[index];
  return <svg viewBox="0 0 360 182" aria-hidden="true" className="rc-art">
    <rect width="360" height="182" fill={sky}/>
    <circle cx={index === 1 ? 65 : 292} cy="47" r="27" fill="#fff8ce"/>
    <path d="M0 124Q85 48 166 109T360 98V182H0Z" fill={ink} opacity=".18"/>
    {[0,1,2].map(n => {
      const floors = [[3,5,4],[4,3,2],[2,4,5]][index][n];
      return <g key={n} transform={`translate(${58+n*79} ${161-floors*26})`}>
        <rect width="78" height={floors*26} fill={n===1 ? '#fff' : '#f4f1e8'}/>
        <path d={`M58 0h20v${floors*26}H58Z`} fill={ink}/>
        {Array.from({length:floors},(_,f) => <g key={f} transform={`translate(0 ${f*26})`}>
          <path d="M8 6h18v15H8zM32 6h18v15H32z" fill={ink} opacity=".8"/>
          <path d="M-3 20h63v4H-3z" fill="#c1d2df"/>
        </g>)}
      </g>;
    })}
    <path d="M0 157h360v25H0z" fill="#47896c"/>
    {[26,49,302,330].map(x => <g key={x}><path d={`M${x} 160v-35`} stroke="#614331" strokeWidth="5"/><ellipse cx={x} cy="123" rx="15" ry="26" fill={x%3 ? '#286b57':'#65a974'}/></g>)}
    <path d="M153 157h35l30 25h-94z" fill="#e3d9ca"/>
  </svg>;
}

export function RcsPage() {
  const [index,setIndex] = useState(0);
  const [action,setAction] = useState('');
  const [start,setStart] = useState(null);
  const [name,rooms,place,description] = properties[index];
  function move(by) { setIndex((index+by+properties.length)%properties.length); setAction(''); }
  return (
    <div className="cx rc-page">
      <section className="rc-head">
        <Brand name="rcs">RCS Messaging</Brand>
        <h1>Make your message <em>shoppable.</em></h1>
        <p>Show a collection, compare options and offer a next step inside a supported messaging app.</p>
        <div className="rc-label">Sample property carousel · {index+1} of 3</div>
        <div className="rc-slider">
          <button aria-label="Previous property" onClick={() => move(-1)}><ChevronLeft/></button>
          <div className="rc-card" aria-live="polite" onTouchStart={e => setStart(e.touches[0].clientX)}
            onTouchEnd={e => {const delta = e.changedTouches[0].clientX-start; if(start !== null && Math.abs(delta)>55) move(delta<0?1:-1); setStart(null);}}>
            <div className="rc-picture" key={name}><BuildingScene index={index}/></div>
            <div><small>{rooms} · {place}</small><h3>{name}</h3><p>{description}</p>
              <div className="rc-choices"><button onClick={() => setAction('Sample visit requested for Saturday at 11 AM.')}>Request visit</button>
              <button onClick={() => setAction('Meet the adviser at Gate 1, '+place+'.')}><MapPin size={15}/>Directions</button></div>
              {action && <div className="rc-feedback">{action}</div>}
            </div>
          </div>
          <button aria-label="Next property" onClick={() => move(1)}><ChevronRight/></button>
        </div>
      </section>
      <section className="cx-width rc-steps">
        <h2>Build a rich message</h2>
        {['Show your brand','Add a carousel','Offer quick replies'].map((step,i) => <div key={step}>
          <b>0{i+1}</b><h3>{step}</h3><p>{['Help customers recognise your business with a verified name and logo.','Pair each image with a short description and a useful action.','Let customers choose a delivery slot, request a callback or find a store.'][i]}</p>
        </div>)}
      </section>
      <NextSteps channel="rcs" title="Design your first carousel">
        <details open><summary>What if a phone can’t receive RCS?</summary><p>Prepare a plain-text version with the essential details and a link. <Link to="/sms-api">See SMS examples</Link></p></details>
        <details><summary>What works well on a card?</summary><p>Use one clear image, a short headline and a choice the customer can act on immediately.</p></details>
      </NextSteps>
    </div>
  );
}

const calls = [
  ['Appointments','Your appointment is tomorrow at 11 AM.', 'Confirm visit','Your visit is confirmed for 11 AM.', 'Reschedule','The booking team will call to arrange another time.'],
  ['Sales','Thanks for calling Lakeview Homes.', 'Book a tour','Your request is with the site team.', 'Speak to sales','Connecting you to a property adviser.'],
  ['Payments','Welcome to payment support.', 'Already paid','Accounts will check the payment before another reminder.', 'Get help','Connecting you to a support agent for a private conversation.'],
];

export function VoicePage() {
  const [call,setCall] = useState(calls[0]);
  const [choice,setChoice] = useState(0);
  const [active,setActive] = useState(true);
  return (
    <div className="cx vo-page">
      <section className="vo-night">
        <div className="cx-width vo-layout">
          <div>
            <Brand name="voice">Business Voice</Brand>
            <h1>Give callers a <em>clear choice.</em></h1>
            <p>Confirm appointments, route sales enquiries and connect people to your team with an automated phone menu.</p>
            <div className="vo-options" role="group" aria-label="Call scenario">
              {calls.map(item => <button key={item[0]} aria-pressed={call===item} onClick={() => {setCall(item);setChoice(0);setActive(true);}}>{item[0]}</button>)}
            </div>
          </div>
          <div className="vo-console">
            <small><Phone size={16}/> Interactive call demo · Text only</small>
            <div className="vo-wave" key={call[0]+choice+active} aria-hidden="true">
              {Array.from({length:39},(_,i) => <i key={i} style={{height:active ? 9+Math.abs(Math.sin(i*4.1)*Math.sin(i*.22))*65 : 4,animationDelay:i*25+'ms'}}/>)}
            </div>
            <div aria-live="polite" className="vo-script">{active ? call[choice ? choice*2+1 : 1] : 'Demo call ended.'}</div>
            {active && !choice ? <div className="vo-keys">{[1,2].map(n =>
              <button key={n} onClick={() => setChoice(n)}><b>{n}</b>{call[n*2]}</button>)}</div> :
              <button className="vo-again" onClick={() => {setChoice(0);setActive(true);}}><RotateCcw size={16}/>Restart demo</button>}
            {active && <button className="vo-end" onClick={() => setActive(false)}>End call</button>}
          </div>
        </div>
      </section>
      <section className="cx-width vo-features">
        <h2>When a call makes sense</h2>
        <div><Phone/><h3>Voice reminders</h3><p>Reach people who prefer a spoken reminder before a visit or a delivery.</p></div>
        <div><Headphones/><h3>Call routing</h3><p>Use keypad choices to route requests to the right sales or service team.</p></div>
        <div><ShieldCheck/><h3>Number masking</h3><p>Connect a driver and a customer without sharing personal phone numbers.</p></div>
      </section>
      <NextSteps channel="voice" title="Plan your call menu">
        <details open><summary>What do we need for an automated call?</summary><p>Start with a greeting, a short script in the customer’s preferred language and a destination for each keypad choice.</p></details>
        <details><summary>What if someone misses the call?</summary><p>Offer a callback or follow up with a short text if the customer has agreed to receive one.</p></details>
      </NextSteps>
    </div>
  );
}

const messages = [
  ['Receipt','Your payment receipt','Urban Store','We received ₹1,299 for order #8421. Keep this email for your records.','Receipt #8421 · Paid'],
  ['Welcome','Your first day at North School','North School','Welcome, Aisha! Orientation starts on Monday at 9 AM in the main hall. Bring your enrolment confirmation.','Orientation · Monday'],
  ['Newsletter','A first look at Garden Terraces','Lakeview Homes','You signed up for project news. This month, explore new layouts and weekend tour dates.','Monthly update · June'],
];

export function EmailPage() {
  const [message,setMessage] = useState(messages[0]);
  const [bounce,setBounce] = useState(false);
  return (
    <div className="cx em-page">
      <section className="cx-width em-intro">
        <div><Brand name="email">Business Email</Brand><h1>Give every email <em>a purpose.</em></h1></div>
        <div><p>Send receipts after a payment, welcome new customers and follow each message from sender checks to delivery.</p><Actions/></div>
      </section>
      <section className="cx-width em-inbox">
        <div><strong><Inbox size={18}/> Sample inbox</strong>
          {messages.map(item => <button key={item[0]} aria-pressed={item===message} onClick={() => setMessage(item)}><Mail size={17}/>{item[0]}</button>)}
        </div>
        <article key={message[0]} aria-live="polite">
          <small>From · {message[2]}</small><h3>{message[1]}</h3><p>{message[3]}</p>
          <strong><CircleCheck size={18}/>{message[4]}</strong>
        </article>
      </section>
      <section className="cx-width em-report">
        <div>
          <h2>Can mail providers verify your sender?</h2>
          <p>Authenticate your domain before sending. These sample checks show what each record does.</p>
          <dl>{[['SPF','Lists which servers can send for your domain.'],['DKIM','Adds a signature that receiving servers can verify.'],['DMARC','Checks domain alignment and sets a policy for failures.']].map(([key,copy]) =>
            <div key={key}><dt>{key}</dt><dd>{copy}</dd></div>)}</dl>
        </div>
        <div>
          <h3>Sample delivery report</h3>
          <div className="em-toggle">{['Delivered','Bounced'].map((label,i) => <button key={label} aria-pressed={bounce===Boolean(i)} onClick={() => setBounce(Boolean(i))}>{label}</button>)}</div>
          <ol key={String(bounce)} aria-live="polite">
            <li>Sender checks passed</li><li>Message sent to mail server</li>
            <li className={bounce?'em-failed':''}>{bounce?'Mailbox not found':'Accepted by receiving server'}</li>
          </ol>
          <p>{bounce?'Check the recipient address before sending again.':'Acceptance doesn’t confirm inbox placement or a read.'}</p>
        </div>
      </section>
      <NextSteps channel="email" title="Prepare your first send">
        <details open><summary>Should receipts and newsletters use the same list?</summary><p>Send receipts to the customer who made the purchase. Send marketing updates only to subscribers who requested them.</p></details>
        <details><summary>Where can we check delivery?</summary><p>Use delivery events to investigate failures and bounces. <Link to="/observability">Explore delivery reports</Link></p></details>
      </NextSteps>
    </div>
  );
}
