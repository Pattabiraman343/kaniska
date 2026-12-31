import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import { content } from '../data/content.js';
import { images } from '../data/images.js';

export default function BoringLife({ go }) {
  const c = content.boring;
  const [count, setCount] = useState(0);
  const all = count === c.reasons.length;
  return (
    <div className="card card-boring">
      <div className="art art-small"><SmartImage src={images.boring} alt="A sleepy face beside a rainbow" /></div>
      <h1>{c.title}</h1>
      <p className="hand">{c.subtitle}</p>
      <motion.p key={count} className="reason" initial={{ rotate: -3, scale: 0.85, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} aria-live="polite">
        {count === 0 ? c.start : c.reasons[count - 1]}
      </motion.p>
      <div className="meter" role="img" aria-label={`${count} of ${c.reasons.length} reasons`}>
        {c.reasons.map((r, i) => <span key={r} className={i < count ? 'on' : ''} />)}
      </div>
      {all && <p className="hand">{c.done}</p>}
      {all ? <Button onClick={() => go('gift')}>{c.button}</Button> : <Button onClick={() => setCount(count + 1)}>{c.more}</Button>}
    </div>
  );
}
