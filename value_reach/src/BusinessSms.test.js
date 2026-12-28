import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BusinessSms from './BusinessSms';

test('SMS templates can be edited, previewed and reset locally', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <BusinessSms />
  </MemoryRouter>);
  const input = screen.getByRole('textbox', {name: /Message/});
  for (const label of ['Site visit', 'Instalment', 'EMI update', 'Order alert', 'Login OTP']) {
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(screen.getByText(input.value, { selector: '.sms-bubble' })).toBeVisible();
  }
  const preview = screen.getByRole('button', {name: 'Preview on phone'});
  fireEvent.change(input, {target:{value:'  '}});
  expect(preview).toBeDisabled();
  fireEvent.change(input, {target:{value:'Your visit is confirmed.'}});
  fireEvent.click(preview);
  expect(screen.getByText('Your visit is confirmed.', {selector: '.sms-bubble'})).toBeVisible();
  fireEvent.click(screen.getByRole('button', {name:'Reset'}));
  expect(input.value).toContain('login code');
});

test('campaign examples load in the editor and the simulated request reflects edits', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <BusinessSms />
  </MemoryRouter>);
  for (const [name, sample] of [['Bulk SMS','Tower B'],['Transactional SMS','instalment'],['Promotional SMS','WEEKEND15']]) {
    fireEvent.click(within(screen.getByRole('group', {name: 'SMS campaigns'})).getByRole('button', {name}));
    fireEvent.click(screen.getByRole('button', { name: 'Edit this message' }));
    expect(screen.getByRole('textbox', {name:/Message/}).value).toContain(sample);
  }
  const code = screen.getByLabelText('Sample code');
  const simulate = screen.getByRole('button', {name:'Simulate request'});
  fireEvent.change(code, {target:{value:'12'}});
  expect(simulate).toBeDisabled();
  fireEvent.change(code, {target:{value:'123456'}});
  expect(screen.getByText(/123456/, {selector:'pre'})).toBeVisible();
  fireEvent.click(simulate);
  expect(screen.getByRole('status')).toHaveTextContent('Delivery simulated');
});
