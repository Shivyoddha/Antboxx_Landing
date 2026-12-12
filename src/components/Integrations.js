import React from 'react';
import { motion } from 'framer-motion';

const Integrations = () => {
  const integrations = [
    { id: 1, title: "Start with Gmail", description: "Connect a Gmail account and choose how much email history to import. Access depends on your Google permissions and workspace configuration.", icon: "01" },
    { id: 2, title: "Connect Google Calendar separately", description: "Calendar access is an optional connection with its own permissions. You can start with email alone.", icon: "02" },
    { id: 3, title: "Check provider availability", description: "Outlook and general IMAP/SMTP support are not available for this initial offering. Ask us about your provider before planning a switch.", icon: "03" }
  ];

  return (
    <section id="connections" className="integrations-section">
      <div className="integrations-content">
        <motion.h2 
          className="integrations-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Connections with clear boundaries
        </motion.h2>
        
        <motion.p 
          className="integrations-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Start with the connections supported by the current desktop workflow.
        </motion.p>

        <motion.div 
          className="integrations-cards"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {integrations.map((integration) => (
            <div key={integration.id} className="integration-card">
              <div className="integration-icon">
                <span className="icon-symbol">{integration.icon}</span>
              </div>
              <h3 className="integration-title">{integration.title}</h3>
              <p className="integration-description">{integration.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Integrations;
