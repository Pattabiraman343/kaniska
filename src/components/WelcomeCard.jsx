import { motion } from 'framer-motion';
import Button from './Button.jsx';
import SmartImage from './SmartImage.jsx';
import { content } from '../data/content.js';
import { images } from '../data/images.js';

export default function WelcomeCard({ go }) {
  const c = content.welcome;
  return (
    <div className="card card-welcome">
      <motion.div className="art art-envelope" initial={{ scale: 0.7, rotate: -8 }} animate={{ scale: 1, rotate: -2 }} transition={{ type: 'spring', stiffness: 140, damping: 9 }}>
        <SmartImage src={images.welcome} alt="A pink envelope with little flowers" />
      </motion.div>
      <h1>{c.title}</h1>
      <p className="hand">{c.subtitle}</p>
      <p>{c.description}</p>
      <div className="row">
        <Button onClick={() => go('newYear')}>{c.yes}</Button>
        <Button variant="ghost" onClick={() => go('funny')}>{c.no}</Button>
      </div>
    </div>
  );
}
