import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const chipText = "Email, teamwork, and optional local AI";
  const titleText = "Keep every conversation moving.";
  const subtitleText = "Bring Gmail conversations, shared inboxes, and follow-up tasks into one desktop workspace. Use optional on-device AI to help summarize email and suggest next actions.";

  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.5,
        staggerChildren: 0.03 // Faster stagger for word-by-word
      }
    }
  };

  const wordVariants = {
    hidden: { 
      opacity: 0,
      filter: "blur(10px)",
      y: 20
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };


  return (
    <section id="home" className="hero" aria-label="Hero section with main value proposition">
      <div className="hero-content">
        <motion.div 
          className="chip"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 0.6, 
            delay: 0.8,
            ease: "easeOut"
          }}
          aria-label="Modernize inbox management chip"
        >
          {chipText}
        </motion.div>
        
        <motion.h1
          variants={textContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {titleText.split(" ").map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              style={{ display: 'inline-block', whiteSpace: 'pre-wrap' }}
            >
              {word}{' '}
            </motion.span>
          ))}
        </motion.h1>
        
        <motion.p
          variants={textContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {subtitleText.split(" ").map((word, index) => (
            <motion.span
              key={index}
              variants={wordVariants}
              style={{ display: 'inline-block', whiteSpace: 'pre-wrap' }}
            >
              {word}{' '}
            </motion.span>
          ))}
        </motion.p>
        
        <div className="hero-buttons" role="group" aria-label="Call to action buttons">
          <a className="btn-primary" href="#contact">Request access</a>
          <a className="btn-secondary" href="#features">Explore the workflow</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
