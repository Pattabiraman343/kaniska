import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SmartImage from './SmartImage.jsx';
import { content } from '../data/content.js';
import { images } from '../data/images.js';
import { sfx } from '../utils/sound.js';

export default function CameraCountdown({ go }) {
  const c = content.camera;
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('count'); // count -> captured
  const goRef = useRef(go);
  goRef.current = go;

  // Runs once when the screen opens. Cleanup prevents duplicate timers.
  useEffect(() => {
    const timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const lead = 600;
    c.sequence.forEach((_, i) =>
      at(lead + i * c.stepMs, () => {
        setIndex(i);
        if (i < c.sequence.length - 1) sfx.tick();
      }),
    );
    const snap = lead + c.sequence.length * c.stepMs;
    at(snap, () => {
      setPhase('captured');
      sfx.shutter();
    });
    at(snap + 1100, () => goRef.current('photo'));
    return () => timers.forEach(clearTimeout);
  }, [c]);

  const captured = phase === 'captured';
  const label = c.sequence[index];

  return (
    <div className="card card-camera">
      <h1>{c.title}</h1>
      <p className="hand">{c.subtitle}</p>
      <div className="viewfinder">
        <SmartImage src={images.cameraFrame} alt="" className={captured ? '' : 'focusing'} />
        {!captured && (
          <>
            <span className="rec">● REC</span>
            <span className="focus-box" />
            <span className="corner tl" /><span className="corner tr" />
            <span className="corner bl" /><span className="corner br" />
            <motion.strong key={label} className={`count ${label.length > 2 ? 'count-word' : ''}`} initial={{ scale: 2.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} aria-live="assertive">
              {label}
            </motion.strong>
          </>
        )}
        {captured && <span className="developing">developing...</span>}
        {captured && <span className="shutter top" />}
        {captured && <span className="shutter bottom" />}
      </div>
      <span className="shutter-button" aria-hidden="true" />
      {captured && <div className="flash" />}
    </div>
  );
}
