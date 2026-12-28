import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CommunicationHome from './CommunicationHome';

test('homepage introduces ValueReach first and lets visitors explore messaging options', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <CommunicationHome />
  </MemoryRouter>);

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('One platform for every conversation.');
  expect(screen.getByText(/ValueReach helps businesses/)).toBeVisible();
  expect(screen.queryByText(/\bAPIs?\b/i)).not.toBeInTheDocument();
  const examples = screen.getByRole('link', { name: 'See examples' });
  expect(examples).toHaveAttribute('href', '#examples');
  for (const [question, action, route] of [
    [/confirm my booking/i, 'Learn about WhatsApp', '/whatsapp-business-api'],
    [/speak to someone/i, 'Explore chatbots', '/sigmo'],
    [/where is my order/i, 'Explore order updates', '/automation'],
  ]) {
    const button = screen.getByRole('button', { name: question });
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: action })).toHaveAttribute('href', route);
  }

  for (const [channel, headline] of [
    ['RCS', 'Show the route with RCS.'],
    ['Voice', 'Remind customers by phone.'],
    ['Email', 'Send order receipts by email.'],
    ['WhatsApp', 'Share order updates on WhatsApp.'],
    ['SMS', 'Send login codes by SMS.'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: new RegExp(channel, 'i') }));
    const title = screen.getByRole('heading', { level: 1 });
    expect(title).toHaveTextContent(headline);

  }

  expect(screen.getByRole('link', { name: 'Explore SMS' })).toHaveAttribute('href', '/sms-api');
  fireEvent.click(screen.getByRole('button', { name: 'Overview' }));
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('One platform for every conversation.');
});

test('each channel has three matching examples and resets to its first example', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <CommunicationHome />
  </MemoryRouter>);
  for (const [channel, first] of [
    ['Email', 'Was my email delivered?'],
    ['SMS', 'How do customers sign in?'],
    ['Voice', 'Can callers confirm appointments?'],
    ['RCS', 'Can buyers see a delivery route?'],
    ['WhatsApp', 'Where is my order?'],
    ['Email', 'Was my email delivered?'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: channel }));
    const questions = screen.getAllByRole('button', { expanded: true });
    expect(questions).toHaveLength(1);
    expect(questions[0]).toHaveTextContent(first);
    expect(screen.getByText('Need help with ' + channel + '?')).toBeVisible();
    const others = screen.getAllByRole('button', { expanded: false });
    expect(others).toHaveLength(2);
    for (const button of others) {
      fireEvent.click(button);
      expect(button).toHaveAttribute('aria-expanded', 'true');
    }
  }
  fireEvent.click(screen.getByRole('button', { name: /authenticate my domain/i }));
  expect(screen.getByText('DMARC passed')).toBeVisible();
});

test('industry examples and preparation guide follow the visitor’s choices', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <CommunicationHome />
  </MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Healthcare' }));
  expect(screen.getByText('From booking to check-in')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Email' }));
  expect(screen.getByText('Prepare for Email')).toBeVisible();
  expect(screen.getByText('From booking to check-in')).toBeVisible();
});

test('industry and team changes reset the customer reply and show the right owner', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <CommunicationHome />
  </MemoryRouter>);
  const choose = name => fireEvent.click(screen.getByRole('button', { name }));
  expect(screen.getByText('Loan coordinator')).toBeVisible();
  choose('Already paid');
  expect(screen.getByText('Accounts team')).toBeVisible();
  choose('Sales');
  expect(screen.getByText('From the first enquiry to a site visit')).toBeVisible();
  choose('Fintech');
  expect(screen.getByText('From a loan enquiry to a completed application')).toBeVisible();
  choose('Collections');
  choose('Debit failed');
  expect(screen.getByText(/Check for a pending retry/)).toBeVisible();
  choose('Real Estate');
  expect(screen.getByText('Loan coordinator')).toBeVisible();
});
