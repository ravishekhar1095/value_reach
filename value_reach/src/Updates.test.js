import { act, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Updates from './Updates';

test('featured links follow playback, pause and manual navigation', () => {
  jest.useFakeTimers();
  try {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Updates />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'Browse the carousel' })).toHaveAttribute(
      'href',
      '/rcs-messaging',
    );
    act(() => jest.advanceTimersByTime(8000));
    expect(screen.getByRole('link', { name: 'Try a conversation' })).toHaveAttribute(
      'href',
      '/whatsapp-business-api',
    );
    fireEvent.click(screen.getByRole('button', { name: 'Pause slideshow' }));
    act(() => jest.advanceTimersByTime(9000));
    expect(screen.getByRole('link', { name: 'Try a conversation' })).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Next update' }));
    expect(screen.getByRole('link', { name: 'Try the SMS editor' })).toHaveAttribute('href', '/sms-api');
  } finally {
    jest.useRealTimers();
  }
});
