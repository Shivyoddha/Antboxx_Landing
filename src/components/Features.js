import React from 'react';
import { motion } from 'framer-motion';

const features = [
  { title: 'Conversations in context', description: 'Read and reply to Gmail conversations from your desktop workspace.', type: 'leads-database', label: 'Conversation', lines: ['Customer: Can we confirm the next step?', 'Team: Here is the latest update.'] },
  { title: 'Shared inboxes and ownership', description: 'Work together on shared inboxes, discuss messages, and assign follow-up tasks.', type: 'email-accounts', label: 'Team follow-up', lines: ['Owner: Account team', 'Next action: Confirm the proposal'] },
  { title: 'Optional local AI', description: 'Use on-device models for email summaries and task suggestions. Review suggestions before acting on them; availability depends on your device and model setup.', type: 'mail-summary', label: 'Suggested next action', lines: ['Review the customer request', 'Confirm the deadline before saving'] },
  { title: 'Labels and rules', description: 'Organize conversations with labels and configured rules, with local AI matching available as an optional aid.', type: 'analytics', label: 'Inbox organization', lines: ['Label: Needs follow-up', 'Keep related work easy to find'] },
];

export default function Features() {
  return <section id="features" className="features-section">
    <div className="features-content">
      <h2 className="features-title1">From incoming email to the next action</h2>
      <p className="features-subtitle">Keep conversation context and team follow-up together. Local AI is optional; email synchronization and collaboration use Antboxx services.</p>
      <div className="features-showcase"><div className="features-grid">
        {features.map(feature => <motion.article key={feature.title} className="feature-card workflow-card" initial={{opacity: 0, y: 15}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}}>
          <div className="feature-card-inner">
            <div className="feature-visual workflow-example">
              <span className="example-caption">Illustrative workflow</span>
              <h3>{feature.label}</h3>
              {feature.lines.map(line => <p key={line}>{line}</p>)}
            </div>
            <div className="feature-content"><h3 className="feature-title">{feature.title}</h3><p className="feature-description">{feature.description}</p></div>
          </div>
        </motion.article>)}
      </div></div>
    </div>
  </section>;
}
