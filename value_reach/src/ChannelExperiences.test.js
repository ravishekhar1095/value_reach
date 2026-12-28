import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { WhatsAppPage, VoicePage, RcsPage, EmailPage } from './ChannelExperiences';
import ChatbotPage from './ChatbotPage';

function show(Component) {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Component/></MemoryRouter>);
}
function press(name) {
  fireEvent.click(screen.getByRole('button', {name}));
}

test('WhatsApp changes the reply options when switching teams', () => {
  show(WhatsAppPage);
  press('Collections');
  press('Already paid');
  expect(screen.getByText(/Accounts will check/)).toBeVisible();
  press('Support');
  expect(screen.queryByText(/Accounts will check/)).not.toBeInTheDocument();
});
test('RCS changes the property and clears the last action', () => {
  show(RcsPage);
  press('Directions');
  expect(screen.getByText(/Meet the adviser/)).toBeVisible();
  press('Next property');
  expect(screen.getByText('Garden Terraces')).toBeVisible();
  expect(screen.queryByText(/Meet the adviser/)).not.toBeInTheDocument();
});
test('voice keypad branches and restarts', () => {
  show(VoicePage);
  press('Sales');
  press(/Book a tour/);
  expect(screen.getByText(/request is with the site team/)).toBeVisible();
  press('End call');
  press('Restart demo');
  expect(screen.getByText(/Thanks for calling/)).toBeVisible();
});
test('email selection and delivery report respond independently', () => {
  show(EmailPage);
  press('Newsletter');
  press('Bounced');
  expect(screen.getByText('Mailbox not found')).toBeVisible();
  expect(screen.getByText('A first look at Garden Terraces')).toBeVisible();
});
test('chatbot routes payment questions to accounts', () => {
  show(ChatbotPage);
  press('I already paid');
  expect(screen.getByRole('heading',{name:/Accounts team/})).toBeVisible();
});
