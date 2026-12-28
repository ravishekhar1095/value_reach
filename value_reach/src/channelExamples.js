import {
  CalendarDays, CircleCheck, Headphones, KeyRound, Mail, MailWarning,
  MapPin, Package, PhoneCall, ReceiptText, ShieldCheck,
  ShoppingBag, Truck,
} from 'lucide-react';

export const channelExamples = {
  whatsapp: {
    title: 'How can WhatsApp help your customers?',
    preview: 'Urban Store',
    contact: 'Plan order updates, booking confirmations and support chats for your team.',
    items: [
      {
        id: 'delivery', icon: Package, question: 'Where is my order?',
        copy: 'Send tracking updates on WhatsApp. If a message doesn’t arrive, follow up by SMS.',
        reply: 'Hi Aisha! Your order is out for delivery. Expect it today between 2 and 4 PM.',
        detail: 'Out for delivery', note: 'Order #8421 · Today, 2–4 PM', detailIcon: Truck,
        to: '/automation', action: 'Explore order updates',
      },
      {
        id: 'booking', icon: CalendarDays, question: 'Can I confirm my booking here?',
        copy: 'Send appointment details on WhatsApp and let customers confirm in the same chat.',
        reply: 'Yes! Thanks for confirming your appointment. We’ll send you a reminder tomorrow morning.',
        detail: 'Booking confirmed', note: 'Tomorrow · 11 AM · Indiranagar', detailIcon: CircleCheck,
      },
      {
        id: 'help', icon: Headphones, question: 'Can I speak to someone?',
        copy: 'Let a chatbot answer common questions and connect customers to your team when they need more help.',
        reply: 'Of course. I’ll share this chat with our support team so you won’t have to repeat yourself.',
        detail: 'Priya joined the chat', note: 'Customer support · Online',
        to: '/sigmo', action: 'Explore chatbots',
      },
    ],
  },
  sms: {
    title: 'When should you send a text?',
    preview: 'VM-SHOPIN · SMS',
    contact: 'Choose the right mix of login codes, payment alerts and reminders.',
    items: [
      {
        id: 'login', icon: KeyRound, question: 'How do customers sign in?',
        copy: 'Send a one-time code by SMS. Offer a voice call if the text doesn’t arrive.',
        reply: '482916 is your Urban Store login code. It expires in 5 minutes. Never share this code.',
        detail: 'Login code delivered', note: 'Valid for 5 minutes',
      },
      {
        id: 'payment', icon: ReceiptText, question: 'How do I confirm a payment?',
        copy: 'Send a receipt by text as soon as payment succeeds, even when customers are offline.',
        reply: 'Payment of ₹1,299 received for order #8421. Thank you for shopping with Urban Store.',
        detail: 'Payment received', note: 'Receipt #8421 · 10:24 AM',
      },
      {
        id: 'pickup', icon: ShoppingBag, question: 'How do I send pickup reminders?',
        copy: 'Text the pickup location, closing time and order number in a single reminder.',
        reply: 'Your order #8421 is ready. Pick it up at Urban Store, Indiranagar before 8 PM today.',
        detail: 'Ready for pickup', note: 'Indiranagar · Open until 8 PM',
      },
    ],
  },
  rcs: {
    title: 'What can customers do inside an RCS message?',
    preview: 'Urban Store · RCS',
    contact: 'Design messages with product photos, maps and quick replies.',
    items: [
      {
        id: 'route', icon: MapPin, question: 'Can buyers see a delivery route?',
        copy: 'Pair a delivery update with a map and a shortcut to live tracking.',
        reply: 'Your parcel is on its way. Follow the courier’s route to Indiranagar.',
        detail: 'Track my parcel', note: 'Estimated arrival · 2–4 PM',
      },
      {
        id: 'catalog', icon: ShoppingBag, question: 'Can shoppers browse products?',
        copy: 'Show products side by side in a carousel so shoppers can compare styles and prices.',
        reply: 'Our summer collection is here. Swipe through the new arrivals to find your size.',
        detail: 'Cotton shirt · ₹1,299', note: '1 of 3 · View sizes',
      },
      {
        id: 'reschedule', icon: CalendarDays, question: 'Can customers change a time slot?',
        copy: 'Offer available slots as suggested replies. Customers can pick one without typing.',
        reply: 'Need a later delivery? Choose a new time for order #8421.',
        detail: 'Choose a time', note: '4–6 PM  ·  6–8 PM today',
      },
    ],
  },
  voice: {
    title: 'What can an automated call handle?',
    preview: 'Sample call transcript',
    contact: 'Plan your call menu, appointment reminders and voice verification.',
    items: [
      {
        id: 'reminder', icon: CalendarDays, question: 'Can callers confirm appointments?',
        copy: 'Call before a booking and let the customer confirm or reschedule with a keypress.',
        reply: '“Your appointment is tomorrow at 11 AM. Press 1 to confirm or 2 to reschedule.”',
        detail: 'Caller pressed 1', note: 'Appointment confirmed', detailIcon: CircleCheck,
      },
      {
        id: 'menu', icon: Headphones, question: 'How do calls reach the right team?',
        copy: 'Use a short voice menu to route callers to sales, order tracking or support.',
        reply: '“Welcome to Urban Store. For sales, press 1. For help with an order, press 2.”',
        detail: 'Caller pressed 2', note: 'Connected to order support',
      },
      {
        id: 'voice-code', icon: PhoneCall, question: 'What if a login text never arrives?',
        copy: 'Offer an automated call that reads the one-time code aloud and lets the listener replay it.',
        reply: '“Your login code is 4, 8, 2, 9, 1, 6. Press 1 to hear it again.”',
        detail: 'Code read aloud', note: 'Voice verification · Call completed',
      },
    ],
  },
  email: {
    title: 'What happens after you send an email?',
    preview: 'Sample email report',
    contact: 'Talk to our team about email delivery, domain authentication and bounce reports.',
    items: [
      {
        id: 'email-delivery', icon: Mail, question: 'Was my email delivered?',
        copy: 'Check whether the receiving mail server accepted your message. Acceptance alone doesn’t tell you which inbox folder it reached.',
        reply: 'The receiving server accepted the receipt for order #8421 at 10:24 AM.',
        detail: 'Accepted by mail server', note: 'Receipt #8421 · Delivery event', detailIcon: CircleCheck,
        to: '/observability', action: 'Explore delivery reports',
      },
      {
        id: 'authentication', icon: ShieldCheck, question: 'How do I authenticate my domain?',
        copy: 'Use SPF to list allowed senders and DKIM to sign messages. DMARC checks that the sender matches your From domain and sets a policy for failures.',
        reply: 'Sender checks passed for receipts@urbanstore.example.',
        detail: 'Domain authentication', note: 'SPF · DKIM · DMARC',
      },
      {
        id: 'bounce', icon: MailWarning, question: 'Why did my email bounce?',
        copy: 'Check the reason before resending. A full mailbox may be temporary. An invalid address needs correction.',
        reply: 'The receiving server rejected this receipt because the mailbox could not be found.',
        detail: 'Hard bounce · Unknown recipient', note: 'Next step · Check the email address',
      },
    ],
  },
};
