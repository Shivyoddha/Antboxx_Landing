import React from 'react';

// Configure a verified contact destination at build time when one is available.
const configuredContactUrl = process.env.REACT_APP_CONTACT_URL || '';
const contactUrl = /^(https:\/\/|mailto:)[^\s]+$/i.test(configuredContactUrl)
  ? configuredContactUrl
  : 'https://github.com/Shivyoddha';

export default function Contact() {
  return <section id="contact" className="footer-contact" aria-labelledby="contact-title">
    <h2 id="contact-title" className="footer-column-title">Discuss access</h2>
    <p>Share your email workflow, team size, and device requirements with the Antboxx team.</p>
    <a href={contactUrl}>{contactUrl.startsWith('mailto:') ? 'Email the Antboxx team' : contactUrl === 'https://github.com/Shivyoddha' ? 'Find the project maintainer on GitHub' : 'Contact the Antboxx team'}</a>
    {contactUrl === 'https://github.com/Shivyoddha' && <p>This opens the maintainer’s public profile. Avoid posting private mailbox or customer data publicly.</p>}
  </section>;
}
