'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const words = ['LIGHTS', 'CAMERA', 'ACTION'];
  const stages = ['PHASE 01 / ILLUMINATION', 'PHASE 02 / COMPOSITION', 'PHASE 03 / IMPACT'];

  useEffect(() => {
    const timers = [
      setTimeout(() => setCurrentIndex(0), 500),
      setTimeout(() => setCurrentIndex(1), 2500),
      setTimeout(() => setCurrentIndex(2), 4500),
      setTimeout(() => onComplete(), 6800),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div className="loading-screen">
      <div className="loading-vignette"></div>
      <div className="loading-beams"></div>
      <div className="loading-content">
        <div className="loading-signature">SRUJAN EPOCH FILMS</div>

        <div className="loading-mark" aria-hidden="true">
          <div className="mark-ring">
            {[...Array(8)].map((_, index) => (
              <span key={index} className="mark-blade"></span>
            ))}
          </div>
          <div className="mark-core">
            <span className="mark-core-text">EPOCH</span>
          </div>
          <div className="mark-scanline"></div>
        </div>

        <div className={`loading-text ${currentIndex >= 0 ? 'active' : ''}`}>
          {words[currentIndex]}
        </div>

        <div className="loading-subtext">{stages[currentIndex]}</div>

        <div className="film-reel-progress">
          <div className="reel-holes-left"></div>
          <div className="reel-holes-right"></div>
          <div className="progress-fill"></div>
          <div className="progress-frames">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="frame-line"></div>
            ))}
          </div>
        </div>

        <div className="loading-footer">A CINEMATIC STATEMENT IN MOTION</div>
      </div>
    </div>
  );
}
