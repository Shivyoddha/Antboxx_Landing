import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

// Render animation wrappers as elements so these tests focus on content and navigation.
jest.mock('framer-motion', () => {
  const React = require('react');
  const wrappers = {};
  return {
    motion: new Proxy({}, { get: (_, tag) => {
      if (!wrappers[tag]) wrappers[tag] = React.forwardRef(({initial, animate, exit, transition, variants, whileInView, viewport, ...props}, ref) => React.createElement(tag, {...props, ref}));
      return wrappers[tag];
    }}),
    AnimatePresence: ({children}) => children,
  };
});

test('describes the email workspace without unsupported marketing claims', () => {
  render(<App />);
  expect(screen.getByRole('heading', {level: 1})).toHaveTextContent('Keep every conversation moving.');
  expect(document.body).not.toHaveTextContent(/10x|lead enrichment|phone lookups|warmup|Logoipsum|Microsoft Teams Integration|JIRA Project Management/i);
  fireEvent.click(screen.getByRole('button', {name: 'Where is my email data processed and stored?'}));
  expect(screen.getByText(/server-held encryption keys/)).toBeVisible();
  expect(screen.getByText(/not end-to-end encryption or a zero-knowledge service/)).toBeVisible();
});

test('every internal navigation link has a destination and every request action is a link', () => {
  render(<App />);
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    expect(document.getElementById(link.getAttribute('href').slice(1))).not.toBeNull();
  });
  expect(screen.getAllByRole('link', {name: 'Request access'})).toHaveLength(2);
  const contact = document.querySelector('#contact a');
  expect(contact.href).toMatch(/^(https:|mailto:)/);
  expect(screen.queryByRole('button', {name: /request access/i})).not.toBeInTheDocument();
});

test('FAQ supports button interaction and exposes expanded state', () => {
  render(<App />);
  const question = screen.getByRole('button', {name: 'What does local AI mean?'});
  expect(question).toHaveAttribute('aria-expanded', 'false');
  fireEvent.click(question);
  expect(question).toHaveAttribute('aria-expanded', 'true');
  expect(document.getElementById(question.getAttribute('aria-controls'))).toHaveTextContent(/Generated summaries can sync/);
});
