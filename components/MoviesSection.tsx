'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

const movies = [
  {
    title: 'DURGAMATI',
    platform: 'AMAZON PRIME VIDEO',
    image: 'https://m.media-amazon.com/images/M/MV5BMDg2ZWI1NjQtY2E4My00ZjAzLTgwOTQtMTcyNTRkYzJmYjFhXkEyXkFqcGc@._V1_.jpg',
    link: 'https://www.primevideo.com/detail/Durgamati---The-Myth/0IR1LBAIUHQKPPI2IGDL2ZHGT0'
  },
  {
    title: 'RUNWAY 34',
    platform: 'AMAZON PRIME VIDEO',
    image: 'https://m.media-amazon.com/images/M/MV5BNGRiNWFiZWMtYWViMi00MjcyLWEyNTUtNTJlMTM4Zjg3OTIzXkEyXkFqcGc@._V1_.jpg',
    link: 'https://www.primevideo.com/detail/Runway-34/0IJ8D8SL1AK5UAJB8GDABXW914'
  },
  {
    title: 'BA***DS OF BOLLYWOOD',
    platform: 'NETFLIX ORIGINAL',
    image: 'https://m.media-amazon.com/images/M/MV5BOGJlYjliMGMtYTAxOC00YWU4LWE1NTktM2NhMDdmZTcxOTk2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    link: 'https://www.netflix.com/title/81975483'
  },
  {
    title: 'BHOLAA',
    platform: 'AMAZON PRIME VIDEO',
    image: 'https://preview.redd.it/bholaa-new-poster-v0-mu5dlae8wcda1.jpg?auto=webp&s=6dc8cbf00fafaa769622456d7f5c57717ff288dc',
    link: 'https://www.primevideo.com/detail/Bholaa/0JK1EWNIBX6BYI4TSQC94TXS3F'
  }
];

export default function MoviesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  return (
    <section className="movies-section" id="movies" ref={ref}>
      <motion.div 
        className="movies-header"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2>PROJECTS</h2>
      </motion.div>
      
      <motion.div 
        className="movies-grid"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {movies.map((movie, index) => (
          <motion.div 
            key={index}
            className="movie-card" 
            variants={cardVariants}
            whileHover={{ 
              scale: 1.05,
              transition: { duration: 0.3 }
            }}
            onClick={() => window.open(movie.link, '_blank')}
          >
            <Image 
              src={movie.image} 
              alt={movie.title} 
              className="movie-poster"
              width={400}
              height={600}
              unoptimized
            />
            <motion.div 
              className="movie-info"
              initial={{ opacity: 0.92 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="movie-title">{movie.title}</h3>
              <p className="movie-platform">{movie.platform}</p>
              <a 
                href={movie.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="movie-link" 
                onClick={(e) => e.stopPropagation()}
              >
                WATCH NOW
              </a>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
