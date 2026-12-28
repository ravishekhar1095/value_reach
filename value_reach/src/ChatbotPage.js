import React, { useState } from 'react';
import { Bot, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Actions, Brand } from './ChannelExperiences';

const tickets = [
  ['Where is my order?', 'Order #8421 is out for delivery. Expect it by 4 PM. Would you like the tracking link?', 'Answered in chat', 'The buyer can follow the parcel without waiting for a support agent.'],
  ['Can I visit the property?', 'Would you prefer a morning or afternoon visit? I can share your choice with our site team.', 'Site sales team', 'A sales adviser checks the available slots and confirms a visit with the buyer.'],
  ['I already paid', 'Thanks for letting us know. I’ll pass this to the accounts team for review.', 'Accounts team', 'A team member checks the payment in the ledger before confirming the balance.'],
];

export default function ChatbotPage() {
  const [ticket,setTicket] = useState(tickets[0]);
  return (
    <div className="cx bot-page">
      <div className="cx-width">
        <Brand name="chatbot">Customer support chatbot</Brand>
        <h1>Answer the routine.<br/><em>Pass on the rest.</em></h1>
        <p>Choose a customer question to see how a bot can answer directly or involve a person.</p>
        <div className="bot-board">
          <div role="group" aria-label="Sample customer questions">
            <small>01 · Customer question</small>
            {tickets.map(item => <button key={item[0]} aria-pressed={item===ticket} onClick={()=>setTicket(item)}>{item[0]}</button>)}
          </div>
          <section key={ticket[0]} aria-live="polite"><Bot/><h3>02 · Sample reply</h3><p>{ticket[1]}</p></section>
          <section key={ticket[2]} aria-live="polite"><UserRound/><h3>03 · {ticket[2]}</h3><p>{ticket[3]}</p></section>
        </div>
      </div>
      <section className="cx-width cx-next">
        <div><h2>Start with your most common questions</h2><Actions/></div>
        <div>
          <details open><summary>What should the bot answer?</summary><p>Start with opening hours, booking options and order tracking. Use answers your team has reviewed.</p></details>
          <details><summary>When should a person take over?</summary><p>Offer a handoff when the customer asks, when a payment needs investigation or when the answer is unclear. <Link to="/whatsapp-business-api">Try a WhatsApp conversation</Link></p></details>
        </div>
      </section>
    </div>
  );
}
