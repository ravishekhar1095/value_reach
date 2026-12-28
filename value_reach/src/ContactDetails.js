import React from 'react';
import { Mail, Phone } from 'lucide-react';

export default function ContactDetails() {
  return (
    <div className="vr-contact-details">
      <a href="mailto:info@valuereach.in"><Mail size={17} aria-hidden="true"/>info@valuereach.in</a>
      <a href="tel:+918796167123"><Phone size={17} aria-hidden="true"/>+91 8796167123</a>
    </div>
  );
}
