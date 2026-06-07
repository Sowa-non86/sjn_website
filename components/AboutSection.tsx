'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { SiImdb } from 'react-icons/si';
import { HiOutlineFilm } from 'react-icons/hi';

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="about-section" id="about" ref={ref}>
      <div className="about-container">
        {/* Left side - Photo */}
        <motion.div 
          className="about-image-container"
          initial={{ opacity: 0, x: -100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="image-frame">
            <div className="frame-corner tl"></div>
            <div className="frame-corner tr"></div>
            <div className="frame-corner bl"></div>
            <div className="frame-corner br"></div>
            
            {/* Placeholder for director's photo */}
            <div className="director-photo">
              <div className="photo-placeholder">
                <HiOutlineFilm className="photo-icon" />
                <p className="photo-text">DIRECTOR PHOTO</p>
              </div>
            </div>
            
            <div className="film-strip-border top"></div>
            <div className="film-strip-border bottom"></div>
          </div>

          {/* IMDB Badge */}
          <motion.a
            href="https://www.imdb.com/name/nm13214062/?ref_=fn_t_1"
            target="_blank"
            rel="noopener noreferrer"
            className="imdb-badge"
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="imdb-badge-inner">
              <SiImdb className="imdb-icon" />
              <div className="imdb-text">
                <span className="imdb-label">VIEW PROFILE</span>
                <span className="imdb-title">IMDb</span>
              </div>
            </div>
            <div className="imdb-shine"></div>
          </motion.a>
        </motion.div>

        {/* Right side - Info */}
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <h2 className="about-title">
              <span className="title-line"></span>
              SRUJAN AWALGAONKAR
              <span className="title-line"></span>
            </h2>
            <p className="about-role">Writer & Director</p>
          </motion.div>

          <motion.div
            className="about-bio"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
          >
            <p>
              A visionary storyteller who crafts narratives that resonate beyond the screen. 
              With a keen eye for detail and a passion for authentic character development, 
              every project is an exploration of the human experience.
            </p>
            <p>
              From concept to final cut, the journey is one of discovery, collaboration, 
              and the relentless pursuit of cinematic excellence. Each frame tells a story, 
              each scene breathes life into imagination.
            </p>
          </motion.div>

          <motion.div
            className="about-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            <div className="stat-item">
              <div className="stat-number">4+</div>
              <div className="stat-label">Major Projects</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">2+</div>
              <div className="stat-label">Platforms</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Dedication</div>
            </div>
          </motion.div>

          <motion.div
            className="about-highlights"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1 }}
          >
            <div className="highlight-item">
              <div className="highlight-icon" aria-hidden="true">
                <span className="highlight-marker"></span>
              </div>
              <div className="highlight-text">
                <h4>Amazon Prime Video</h4>
                <p>Multiple feature films</p>
              </div>
            </div>
            <div className="highlight-item">
              <div className="highlight-icon" aria-hidden="true">
                <span className="highlight-marker"></span>
              </div>
              <div className="highlight-text">
                <h4>Netflix Original</h4>
                <p>Documentary series</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
