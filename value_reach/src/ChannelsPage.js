import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Brand, Actions } from './ChannelExperiences';

const directory = [
  ['whatsapp','WhatsApp','Two-way conversations','Book visits, answer questions and follow up on payments.','/whatsapp-business-api'],
  ['sms','SMS','Short, timely alerts','Send login codes, payment confirmations and bulk updates.','/sms-api'],
  ['rcs','RCS','Visual choices','Show products or properties with images and quick actions.','/rcs-messaging'],
  ['voice','Voice','Phone conversations','Confirm appointments or route a caller to the right team.','/voice-api'],
  ['email','Email','Details worth keeping','Share receipts, welcome packs and newsletters.','/email-api'],
];

export default function ChannelsPage() {
  return <div className="cx cx-directory"><div className="cx-width">
    <h1>How should you <em>reach customers?</em></h1>
    <p>Choose a channel to try a sample conversation, message or call.</p>
    {directory.map(([key,label,title,copy,path]) => <Link className="cx-row" key={key} to={path}>
      <Brand name={key}>{label}</Brand><strong>{title}</strong><span>{copy}</span><ArrowRight/>
    </Link>)}
    <Actions/>
  </div></div>;
}
