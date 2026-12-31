import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import { content } from '../data/content.js';
import { images, imageSettings } from '../data/images.js';

export default function PhotoReveal({ go }) {
  const c = content.photo;
  return (
    <div className="card card-scrapbook">
      <div className="flash" />
      <h1>{c.title}</h1>
      <p className="hand">{c.subtitle}</p>
      <motion.figure className="polaroid" initial={{ rotate: -18, scale: 0.6, y: 40 }} animate={{ rotate: -3, scale: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 11, delay: 0.15 }}>
        <span className="tape tape-l" />
        <span className="tape tape-r" />
        <div className="polaroid-window">
          <SmartImage src={images.surprisePhoto} alt="The surprise photo" className="develop" style={{ objectPosition: imageSettings.surprisePhotoPosition }} />
        </div>
        <figcaption>{c.caption}</figcaption>
        <Star className="sticker s1" fill="currentColor" size={34} />
        <Star className="sticker s2" fill="currentColor" size={24} />
      </motion.figure>
      <p>{c.description}</p>
      <Button onClick={() => go('note')}>{c.button}</Button>
    </div>
  );
}
