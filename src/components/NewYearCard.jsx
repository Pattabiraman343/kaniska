import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import Fireworks from './Fireworks.jsx';
import { content } from '../data/content.js';
import { images } from '../data/images.js';
import { sfx } from '../utils/sound.js';

export default function NewYearCard({ go }) {
  const c = content.newYear;
  useEffect(() => {
    const t = setTimeout(sfx.chime, 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="card card-night">
      <Fireworks />
      <div className="art art-arch">
        <SmartImage src={images.newYear} alt="2027 among pink and gold fireworks" />
      </div>
      <h1>
        {c.title}
        <span className="year" aria-label={c.year}>
          {Array.from(c.year).map((ch, i) => (
            <motion.span aria-hidden="true" key={i} initial={{ opacity: 0, y: 30, rotate: -15 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.35 + i * 0.12, type: 'spring' }}>
              {ch === ' ' ? '\u00a0' : ch}
            </motion.span>
          ))}
        </span>
      </h1>
      <p className="hand">{c.subtitle}</p>
      <p>{c.description}</p>
      <dl className="forecast">
        {c.forecast.map(([k, v], i) => (
          <motion.div key={k} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.35 }}>
            <dt>{k}</dt><dd>{v}</dd>
          </motion.div>
        ))}
      </dl>
      <Button onClick={() => go('dreams')}>{c.button}</Button>
    </div>
  );
}
