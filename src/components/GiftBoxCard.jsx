import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import SmartImage from './SmartImage.jsx';
import { content } from '../data/content.js';
import { images } from '../data/images.js';
import { sfx, startAudio } from '../utils/sound.js';

export default function GiftBoxCard({ go }) {
  const c = content.gift;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const t = setTimeout(() => go('camera'), 2100);
    return () => clearTimeout(t);
  }, [open, go]);

  const handleOpen = () => {
    if (open) return;

    startAudio();
    sfx.chime();
    setOpen(true);
  };

  return (
    <div className="card card-gift">
      <h1>{c.title}</h1>
      <p className="hand">{c.subtitle}</p>

      <button
        type="button"
        className={`gift ${open ? 'is-open' : ''}`}
        onClick={handleOpen}
        aria-label="Open your gift"
      >
        <span className="glow" />

        <motion.div
          className="gift-custom"
          animate={
            open
              ? { scale: [1, 0.9, 1.25], opacity: [1, 1, 0] }
              : { scale: 1, opacity: 1 }
          }
          transition={{ duration: 1.2 }}
        >
          <SmartImage
            src="https://media1.tenor.com/m/MZB1EP2Lrk4AAAAd/cat-cats.gif"
            alt="Dancing celebration cat"
          />
        </motion.div>

        {open &&
          Array.from({ length: 18 }, (_, i) => {
            const a = (i / 18) * Math.PI * 2;

            return (
              <motion.span
                key={i}
                className="burst"
                initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                animate={{
                  x: Math.cos(a) * 140,
                  y: Math.sin(a) * 120 - 40,
                  opacity: [0, 1, 0],
                  scale: 1.3,
                }}
                transition={{ delay: 0.75, duration: 1.1 }}
              >
                {i % 2 ? '✦' : '✿'}
              </motion.span>
            );
          })}
      </button>

      <p>{open ? 'Opening... ✨' : c.description}</p>
    </div>
  );
}