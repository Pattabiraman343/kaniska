import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import { content, personal } from '../data/content.js';
import { images } from '../data/images.js';
import { sfx } from '../utils/sound.js';

export default function SecretNote({ go }) {
  const c = content.note;
  const [open, setOpen] = useState(false);

  return (
    <div className="card card-note">
      <h1>{c.title}</h1>
      <p className="hand">{c.subtitle}</p>
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.div key="closed" className="stack" exit={{ rotateX: 80, opacity: 0, scale: 1.1 }} transition={{ duration: 0.45 }}>
            <div className="art art-letter">
              <SmartImage src={images.secretLetter} alt="A sealed letter in a pink envelope" />
            </div>
            <Button onClick={() => { sfx.chime(); setOpen(true); }}>{c.open}</Button>
          </motion.div>
        ) : (
          <motion.div key="open" className="stack" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="envelope-slot">
              <motion.div className="letter" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }}>
                {c.letter.map((line, i) => (
                  <motion.p key={line} initial={{ clipPath: 'inset(0 100% 0 0)' }} animate={{ clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: 0.9 + i * 1.1, duration: 1.1, ease: 'linear' }}>
                    {line}
                  </motion.p>
                ))}
                {personal.fromName && <p className="sign">— {personal.fromName}</p>}
              </motion.div>
              <span className="envelope-lip" />
              <span className="rise r1">✿</span><span className="rise r2">✦</span><span className="rise r3">✿</span>
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
              <Button onClick={() => go('message')}>{c.next}</Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
