'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function ScriptSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="script-section" id="work" ref={ref}>
      <motion.div 
        className="script-header"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2>FADE IN:</h2>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div className="script-line" variants={itemVariants}>
          <h3>INT. CINEMA - NIGHT</h3>
          <p>
            Stories that breathe. Characters that live beyond the screen. 
            Every script is a journey into the human condition, crafted with precision 
            and passion. From the first FADE IN to the final CUT TO BLACK.
          </p>
        </motion.div>

        <motion.div className="script-line" variants={itemVariants}>
          <h3>THE CRAFT</h3>
          <p>
            Writing is rewriting. Directing is discovery. Each frame is deliberate, 
            each word purposeful. The camera becomes an extension of narrative, 
            movement tells what dialogue cannot.
          </p>
        </motion.div>

        <motion.div className="script-line" variants={itemVariants}>
          <h3>THE VISION</h3>
          <p>
            Cinema is not about what you show, but what you make the audience feel. 
            It&apos;s the silence between lines, the shadow across a face, the moment 
            before everything changes.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
