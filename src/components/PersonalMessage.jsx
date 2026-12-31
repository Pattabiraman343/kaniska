import { motion } from 'framer-motion';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import { content } from '../data/content.js';
import { images } from '../data/images.js';

export default function PersonalMessage({ go }) {
  const c = content.message;
  return (
    <div className="card card-dream">
      <div className="art art-sky">
        <SmartImage src={images.dreamySky} alt="A pink evening sky with a crescent moon, stars and hearts" />
        <span className="twinkle t1">✦</span><span className="twinkle t2">✦</span><span className="twinkle t3">✦</span><span className="twinkle t4">✦</span>
      </div>
      <h1>{c.title}</h1>
      <p className="hand">{c.subtitle}</p>
      <p className="slow-words">
        {c.description.split(' ').map((w, i) => (
          <motion.span key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 + i * 0.13 }}>
            {w}{' '}
          </motion.span>
        ))}
      </p>
      <motion.blockquote className="glow-quote" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.4 }}>
        {c.highlight}
      </motion.blockquote>
      <Button onClick={() => go('final')}>{c.button}</Button>
    </div>
  );
}
