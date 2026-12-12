import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0); // First question open by default

  const faqData = [
    { question: "What is Antboxx for?", answer: "Antboxx is a desktop email workspace that brings Gmail conversations, team collaboration, and follow-up tasks together, with optional local AI assistance." },
    { question: "Which email providers can I use?", answer: "Start with Gmail. Outlook and general IMAP/SMTP support are not available for this initial offering. Confirm your account and deployment requirements with us before switching." },
    { question: "Where is my email data processed and stored?", answer: "Antboxx services synchronize email and store encrypted message content in object storage using server-held encryption keys. The desktop also keeps an encrypted local cache. This is not end-to-end encryption or a zero-knowledge service; emails do not stay exclusively on your computer." },
    { question: "What does local AI mean?", answer: "When enabled and configured, Antboxx runs its email AI models on your device rather than sending email content to a cloud LLM. Generated summaries can sync through Antboxx services. Local processing applies to AI inference, not all synchronization, storage, or collaboration. Model downloads, setup, and available device resources are required." },
    { question: "Can I use email without local AI or Calendar?", answer: "Yes. Local AI is optional, and Google Calendar is connected separately. You can begin with email and confirm additional capabilities with the Antboxx team." },
    { question: "How do I get access or discuss a deployment?", answer: "Use the contact section to discuss access, pricing, supported devices, and deployment requirements. Availability and scope should be confirmed with the team." }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="faq-section">
      <div className="faq-content">
        <motion.h2
          className="faq-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Your Questions, Answered
        </motion.h2>
        
        <motion.p
          className="faq-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Understand the workflow, supported connections, and how your data is handled.
        </motion.p>
        
        <motion.div
          className="faq-items"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'open' : ''}`}
            >
              <button type="button" className="faq-question" onClick={() => toggleFAQ(index)} aria-expanded={openIndex === index} aria-controls={`faq-answer-${index}`}>
                <span className="faq-question-text">{item.question}</span>
                <span className="faq-icon">
                  {openIndex === index ? (
                    <ChevronUp size={20} color="#64748b" />
                  ) : (
                    <ChevronDown size={20} color="#64748b" />
                  )}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    className="faq-answer"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <p>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
