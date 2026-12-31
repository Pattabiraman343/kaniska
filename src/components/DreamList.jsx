import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import { content } from '../data/content.js';
import { images } from '../data/images.js';
import { sfx, startAudio } from '../utils/sound.js';

export default function DreamList({ go }) {
  const c = content.dreams;
  const [ticked, setTicked] = useState([]);
  const tick = (i) => {
    if (ticked.includes(i)) return;
    startAudio();
    sfx.tick();
    setTicked([...ticked, i]);
  };
  const all = ticked.length === c.items.length;
  return (
    <div className="card card-dreams">
      {!all && <div className="art art-small"><SmartImage src={images.dreams} alt="A phone, a plane and a work bag" /></div>}
      <h1>{c.title}</h1>
      {!all && <p className="hand">{c.subtitle}</p>}
      <ul className="wishlist">
        {c.items.map((item, i) => (
          <li key={item.label}>
            <button type="button" className={ticked.includes(i) ? 'wish done' : 'wish'} onClick={() => tick(i)} aria-expanded={ticked.includes(i)}>
              <span className="box">{ticked.includes(i) ? '✓' : ''}</span>
              <span>{item.icon} {item.label}</span>
              {ticked.includes(i) && (
                <motion.em initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>{item.reply}</motion.em>
              )}
            </button>
          </li>
        ))}
      </ul>
      {all && <p className="hand">{c.done}</p>}
      {all && <Button onClick={() => go('boring')}>{c.button}</Button>}
    </div>
  );
}
