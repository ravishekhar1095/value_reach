import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PlatformPage from './PlatformPage';
import AutomationPage from './AutomationPage';
import ObservabilityPage from './ObservabilityPage';
import ContactPage from './ContactPage';
import { Questions } from './Resources';
import PricingPage from './PricingPage';

function show(Page) {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Page />
    </MemoryRouter>,
  );
}
function choose(name) {
  fireEvent.click(screen.getByRole('button', { name }));
}

test('switching a journey updates the messages and outcome', () => {
  show(PlatformPage);
  choose('Payment');
  expect(screen.getByText(/Reminder stopped/)).toBeVisible();
  expect(screen.queryByText(/Visit confirmed/)).not.toBeInTheDocument();
});

test('a pending result does not trigger a second message', () => {
  show(AutomationPage);
  choose('Pending');
  expect(screen.getByText('Wait for an update')).toBeVisible();
  choose('Delivered');
  expect(screen.getByText('Stop the backup')).toBeVisible();
});

test('the failed filter only shows the two failed examples', () => {
  show(ObservabilityPage);
  choose(/Failed/);
  expect(screen.getByText('Payment receipt')).toBeVisible();
  expect(screen.getByText('Property brochure')).toBeVisible();
  expect(screen.queryByText('Visit confirmation')).not.toBeInTheDocument();
});

test('a search with no matches can be cleared by the topic controls', () => {
  show(Questions);
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzzzzz' } });
  expect(screen.getByText(/No matching questions/)).toBeVisible();
  choose('All questions');
  expect(screen.getByText('Does delivered mean read?')).toBeVisible();
});

test('editing a prepared enquiry invalidates its email draft', () => {
  show(ContactPage);
  fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Test' } });
  fireEvent.change(screen.getByLabelText('Work email'), { target: { value: 'test@example.com' } });
  choose('Prepare email');
  expect(screen.getByRole('link', { name: 'Open email app' }).getAttribute('href')).toContain(
    'mailto:info@valuereach.in?',
  );
  fireEvent.click(screen.getByLabelText('SMS'));
  expect(screen.queryByText('Open email app')).not.toBeInTheDocument();
});

test('monthly price uses the selected volume, channel and currency', () => {
  show(PricingPage);
  choose('100K');
  choose(/Transactional email/);
  choose(/USD/);
  expect(screen.getByText('$60', { selector: 'strong' })).toBeVisible();
});

test('voice estimates are charged per minute without message discounts', () => {
  show(PricingPage);
  choose(/Automated calls/);
  choose('10M');
  expect(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '1,00,00,000 minutes');
  expect(screen.getByText('₹45,00,000', { selector: 'strong' })).toBeVisible();
  expect(screen.queryByText(/Volume discount/)).not.toBeInTheDocument();
});
