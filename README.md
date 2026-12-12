# Antboxx landing page

React landing page for the Antboxx desktop email workspace: Gmail conversations, team follow-up, and optional local AI.

## Development and checks

```sh
npm ci
npm start
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

Set `REACT_APP_CONTACT_URL` to a verified HTTPS contact/signup URL or `mailto:` address before building. See `.env.example`. Without a configured destination, the contact section explicitly links to the project maintainer's public GitHub profile; it does not claim to submit an access request.

## Content boundaries

- Gmail is the initial email connection; do not advertise Outlook or general IMAP/SMTP availability before acceptance.
- AI inference runs on-device when enabled and configured. Email sync, encrypted server storage, collaboration, and summary synchronization still use Antboxx services with server-held keys.
- Do not claim end-to-end encryption, zero knowledge, device-only storage, exclusive market capabilities, or measured productivity improvements without evidence.
- Confirm pricing and deployment scope with the team; unrelated prospecting/warmup quotas and unverified testimonials are not published.
