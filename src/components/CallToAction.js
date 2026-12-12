import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/antboxx-logo.jpeg';

const CallToAction = () => {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <motion.div
          className="cta-logo"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <img src={logo} alt="Antboxx Logo" className="cta-logo-image" />
        </motion.div>
        
        <motion.h2
          className="cta-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Let’s talk about your inbox workflow
        </motion.h2>
        
        <motion.p
          className="cta-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Tell us how you handle email today and what your team needs from Antboxx.
        </motion.p>
        
        <motion.div
          className="cta-buttons"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <a className="cta-btn-primary" href="#contact">Request access</a>
          <a className="cta-btn-secondary" href="#faq">Read the FAQ</a>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
