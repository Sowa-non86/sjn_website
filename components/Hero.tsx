'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="hero">
      {/* Multiple layered spotlights for epic effect */}
      <div className="center-spotlight"></div>
      <div className="side-spotlight-left"></div>
      <div className="side-spotlight-right"></div>
      <div className="ambient-glow"></div>
      
      {/* Floating particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${(i * 13.7) % 100}%`,
            animationDelay: `${(i * 0.27) % 3}s`,
            animationDuration: `${3 + ((i * 0.41) % 4)}s`
          }}></div>
        ))}
      </div>

      {/* Animated clapperboard with realistic clapping */}
      <motion.div 
        className="clapperboard-container"
        initial={{ scale: 0, rotateY: -180, opacity: 0 }}
        animate={{ scale: 1, rotateY: 0, opacity: 1 }}
        transition={{ 
          duration: 1.2, 
          delay: 0.5,
          type: "spring",
          stiffness: 100
        }}
      >
        <div className="clapperboard">
          <motion.div 
            className="clapper-top"
            animate={{ 
              rotateX: [0, -30, 6, -16, 0],
            }}
            transition={{ 
              duration: 0.9,
              delay: 1.2,
              times: [0, 0.2, 0.42, 0.7, 1],
              ease: "easeOut",
              repeat: Infinity,
              repeatDelay: 2.8
            }}
          >
            <div className="clapper-stripes"></div>
          </motion.div>
          <div className="clapper-body">
            <div className="clapper-info">
              <span className="clapper-text-small">PRODUCTION</span>
              <span className="clapper-text-large">SRUJAN AWALGAONKAR</span>
              <span className="clapper-text-small">SCENE 001 • TAKE 01</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Epic title WITHOUT box */}
      <motion.div
        className="hero-title-container"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ 
          duration: 1.2,
          delay: 0.8,
          type: "spring",
          stiffness: 80
        }}
      >
        <motion.p
          className="hero-kicker"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.05 }}
        >
          CINEMATIC STORY DIRECTION
        </motion.p>

        <motion.h1
          className="hero-title"
          animate={{
            textShadow: [
              "0 0 30px rgba(255,255,255,0.4), 0 0 60px rgba(255,255,255,0.2), 0 10px 40px rgba(0,0,0,0.5)",
              "0 0 50px rgba(255,255,255,0.6), 0 0 100px rgba(255,255,255,0.3), 0 10px 40px rgba(0,0,0,0.5)",
              "0 0 30px rgba(255,255,255,0.4), 0 0 60px rgba(255,255,255,0.2), 0 10px 40px rgba(0,0,0,0.5)",
            ]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <span className="hero-title-line">SRUJAN</span>
          <span className="hero-title-line">EPOCH FILMS</span>
        </motion.h1>
        
        <motion.div 
          className="title-underline"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
        />
      </motion.div>

      {/* Animated subtitle with reveal effect */}
      <motion.div 
        className="subtitle"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.4 }}
      >
        <span className="subtitle-copy">WRITER • DIRECTOR • STORYTELLER</span>
      </motion.div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <motion.div
          className="scroll-indicator-inner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 2.5, duration: 1 },
            y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <div className="scroll-line"></div>
          <span className="scroll-text">SCROLL TO EXPLORE</span>
        </motion.div>
      </div>
    </section>
  );
}
