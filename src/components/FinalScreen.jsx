import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import Fireworks from './Fireworks.jsx';
import { content, personal } from '../data/content.js';
import { images } from '../data/images.js';
import { sfx } from '../utils/sound.js';

export default function FinalScreen({ restart }) {
  const c = content.final;
  useEffect(() => {
    const t = setTimeout(sfx.chime, 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="card card-night card-final">
      <Fireworks />
      <div className="art art-final">
        <SmartImage src={images.finalCelebration} alt="Pink and gold fireworks with flowers" />
      </div>
      <motion.h1 initial={{ opacity: 0, y: 20, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
        {c.title}
      </motion.h1>
      <p>{c.subtitle}</p>
      <p className="hand highlight">{c.highlight}</p>
      {personal.fromName && <p className="hand">— {personal.fromName}</p>}
      <p className="ps">{c.ps}</p>
      <Button onClick={restart}>{c.button}</Button>
      <p className="footer">{c.footer}</p>
    </div>
  );
}
