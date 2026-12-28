export const realEstate = {
  Collections: {
    title: 'From a construction milestone to a payment receipt',
    intro: 'A missed instalment could mean the bank hasn’t released funds, the buyer has a question or the payment hasn’t been matched. Find out which before sending another reminder.',
    steps: [
      ['email', 'Share the demand letter', 'After the milestone is confirmed, send the payment schedule, due date and a link to the buyer portal.', 'Project accounts'],
      ['whatsapp', 'Ask what’s pending', 'Check the ledger first. If the instalment is still open, ask whether the buyer needs bank documents or help with the amount.', 'Collections team'],
      ['email', 'Close the loop', 'Match the payment to the unit, send the receipt and stop reminders for this instalment. Assign unresolved cases to a named owner.', 'Finance team'],
    ],
    message: 'Your next instalment is due on 15 June. You can review the demand letter in your buyer portal. Do you need help?',
    replies: [
      ['Bank release pending', 'Loan coordinator', 'Check which milestone certificate the lender needs. Share it through the agreed channel and confirm the next update date with the buyer.'],
      ['Already paid', 'Accounts team', 'Pause reminders while accounts checks the bank reference against the unit ledger. Send the receipt once the payment matches.'],
      ['Amount looks wrong', 'Relationship manager', 'Review the payment plan and previous receipts with the buyer. Resolve the difference before resuming follow-ups.'],
    ],
  },
  Sales: {
    title: 'From the first enquiry to a site visit',
    intro: 'A buyer comparing projects needs the right floor plan, a convenient visit and a clear cost breakdown. Keep their preferences with the team at every step.',
    steps: [
      ['whatsapp', 'Understand the enquiry', 'Ask about location, budget and move-in date. Share matching floor plans instead of the entire catalogue.', 'Sales coordinator'],
      ['voice', 'Arrange a site visit', 'Call at the requested time, confirm who will attend and agree on a meeting point.', 'Site sales team'],
      ['email', 'Send a personalised quote', 'After the visit, share the chosen unit, itemised costs, payment milestones and the next agreed follow-up.', 'Relationship manager'],
    ],
    message: 'Hi Aisha, the two-bedroom homes you asked about are available to view this weekend. What would help you decide?',
    replies: [
      ['Book a visit', 'Site sales team', 'Offer two slots. Once the buyer picks one, send the map, meeting point and sales adviser’s number.'],
      ['Send the cost sheet', 'Sales adviser', 'Share a unit-specific cost sheet and payment schedule. Ask whether the buyer wants a call to go through it.'],
      ['Looking elsewhere', 'Sales coordinator', 'Close this enquiry and stop visit reminders. Record any preferences the buyer chooses to share.'],
    ],
  },
};

export const fintech = {
  Sales: {
    title: 'From a loan enquiry to a completed application',
    intro: 'A person who asks about a loan may need a cost breakdown, help with documents or a callback. Give each enquiry a clear next step.',
    steps: [
      ['whatsapp', 'Understand the request', 'Ask which product the customer is interested in and how they prefer to be contacted.', 'Sales adviser'],
      ['email', 'Explain the application', 'Share the product details, applicable costs, document checklist and a link to the application portal.', 'Onboarding team'],
      ['sms', 'Confirm submission', 'Send an application reference and explain where to check progress. Keep submission and approval messages distinct.', 'Application support'],
    ],
    message: 'Thanks for asking about our loan options. Would you like to review the costs or get help completing the application?',
    replies: [
      ['Show me the costs', 'Product adviser', 'Share the applicable rate, fees and repayment illustration for review before the customer proceeds.'],
      ['Help with documents', 'Onboarding team', 'Point the customer to the missing item in the application portal. Keep personal documents out of chat.'],
      ['Call me later', 'Sales adviser', 'Ask for a preferred time and assign one adviser to call, so the customer doesn’t receive duplicate calls.'],
    ],
  },
  Collections: {
    title: 'From an EMI reminder to a confirmed repayment',
    intro: 'A failed debit and a repayment that hasn’t appeared on the account need different follow-ups. Check the payment status before contacting the borrower.',
    steps: [
      ['sms', 'Send a due-date reminder', 'Direct the borrower to the app to review the upcoming instalment and payment method.', 'Loan servicing'],
      ['voice', 'Offer a callback', 'If payment is unresolved, offer a conversation with a support agent. Verify identity before discussing account details.', 'Collections team'],
      ['email', 'Confirm the outcome', 'After the payment is matched, send a receipt and stop reminders. If a review is open, share its reference and next update date.', 'Payment operations'],
    ],
    message: 'Your repayment status is available in the app. If you need help, choose an option below.',
    replies: [
      ['Already debited', 'Payment operations', 'Pause repeat reminders and check the debit against settlement records before requesting another payment.'],
      ['Debit failed', 'Loan servicing', 'Check for a pending retry. Explain the available payment options in the app so the borrower can avoid a duplicate debit.'],
      ['Need assistance', 'Customer support', 'Arrange a private callback to understand the situation, explain available support and agree on a follow-up date.'],
    ],
  },
};
