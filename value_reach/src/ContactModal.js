import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ContactDetails from './ContactDetails';
import { Enquiry } from './ContactPage';

export default function ContactModal({ onClose, enquiry }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="contact-dialog"
      aria-label="Talk to an expert"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div>
        <button className="close-contact" aria-label="Close modal" onClick={onClose}>
          <X />
        </button>
        <ContactDetails />
        <Enquiry initial={enquiry} />
      </div>
    </dialog>
  );
}
