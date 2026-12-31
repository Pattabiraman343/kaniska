import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import { content } from '../data/content.js';
import { images } from '../data/images.js';
import { sfx } from '../utils/sound.js';

export default function FunnyNoScreen({ go }) {
  const c = content.funny;
  useEffect(() => {
    const t = setTimeout(sfx.grumpy, 150);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="card card-funny shake">
      <span className="angry" aria-hidden="true">😤</span>
      <motion.div className="art art-round" initial={{ y: -40, scale: 0.6 }} animate={{ y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 8 }}>
        <SmartImage src={images.funny} alt="A very grumpy little pink character" />
      </motion.div>
      <h1>{c.title}</h1>
      <p className="hand">{c.subtitle}</p>
      <p>{c.description}</p>
      <Button onClick={() => go('welcome')}>{c.button}</Button>
    </div>
  );
}
