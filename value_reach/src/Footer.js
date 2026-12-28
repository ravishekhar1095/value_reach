import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import ContactDetails from './ContactDetails';
import ChannelBrandLogo, { channelBrands } from './ChannelBranding';
import './Footer.css';

const groups = {
  Channels: [
    ['whatsapp', '/whatsapp-business-api'], ['sms', '/sms-api'], ['rcs', '/rcs-messaging'],
    ['voice', '/voice-api'], ['email', '/email-api'],
  ],
  Solutions: [
    ['All channels', '/channels'], ['Industries', '/industries'], ['Automation', '/automation'],
    ['Chatbots', '/sigmo'], ['Delivery reports', '/observability'],
  ],
  Resources: [
    ['Platform', '/platform'], ['Pricing', '/pricing'], ['Developers', '/developers'],
    ['FAQs', '/faq'], ['Blog', '/blog'],
  ],
  Company: [
    ['About us', '/about-us'], ['Contact', '/contact'], ['What’s new', '/whats-new'],
    ['Compliance', '/legal/compliance'], ['Legal centre', '/legal'],
  ],
};

export default function Footer() {
  return (
    <footer className="reach-footer">
      <div className="reach-footer-inner">
        <div className="reach-directory">
          <div className="reach-brand">
            <Link to="/" aria-label="ValueReach home"><img src="/logo-transparent.png" alt="ValueReach"/></Link>
            <p>Talk to us about messaging and calls for your business.</p>
            <ContactDetails/>
            <Link className="reach-contact-link" to="/contact">Contact our team <ArrowUpRight size={17}/></Link>
          </div>
          {Object.entries(groups).map(([heading, links]) => (
            <nav key={heading} aria-label={heading}>
              <h3>{heading}</h3>
              {links.map(([name, to]) => (
                <Link key={to} to={to}>
                  {heading === 'Channels' ? <><ChannelBrandLogo brandKey={name} size={19}/>{channelBrands[name].label}</> : name}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="reach-copyright">
          <span>© {new Date().getFullYear()} Valuereach Digital Solutions Private Limited</span>
          <nav aria-label="Policies">
            <Link to="/legal/privacy-policy">Privacy</Link>
            <Link to="/legal/terms">Terms</Link>
            <Link to="/legal/cookie-policy">Cookies</Link>
            <Link to="/legal/acceptable-use">Acceptable use</Link>
          </nav>
          <button type="button" onClick={() => window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})}>
            Back to top <ArrowUp size={16}/>
          </button>
        </div>
      </div>
    </footer>
  );
}
