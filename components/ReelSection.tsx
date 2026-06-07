'use client';

const reelFrames = [
  {
    number: '01',
    title: 'CONCEPT',
    desc: 'Every film begins with a single image, a moment, a question that demands to be explored.'
  },
  {
    number: '02',
    title: 'SCRIPT',
    desc: 'Words become worlds. Dialogue becomes truth. Structure becomes rhythm.'
  },
  {
    number: '03',
    title: 'DIRECTION',
    desc: 'Translating vision to screen. Guiding performance. Shaping reality frame by frame.'
  },
  {
    number: '04',
    title: 'FINAL CUT',
    desc: 'Every cut is a choice. Every frame is a painting. The film finds its final form.'
  }
];

export default function ReelSection() {
  return (
    <section className="reel-section" id="process">
      <div className="reel-container">
        <div className="reel-track">
          {/* First Set */}
          {reelFrames.map((frame, index) => (
            <div key={`frame-${index}`} className="reel-frame">
              <div className="frame-content">
                <div className="frame-number">{frame.number}</div>
                <h3 className="frame-title">{frame.title}</h3>
                <p className="frame-desc">{frame.desc}</p>
              </div>
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {reelFrames.map((frame, index) => (
            <div key={`frame-duplicate-${index}`} className="reel-frame">
              <div className="frame-content">
                <div className="frame-number">{frame.number}</div>
                <h3 className="frame-title">{frame.title}</h3>
                <p className="frame-desc">{frame.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
