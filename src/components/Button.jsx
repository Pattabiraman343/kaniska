import { motion } from 'framer-motion';
import { sfx, startAudio } from '../utils/sound.js';

export default function Button({ children, onClick, variant = 'primary' }) {
  return (
    <motion.button
      type="button"
      className={`btn btn-${variant}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => {
        startAudio();
        sfx.tap();
        onClick();
      }}
    >
      {children}
    </motion.button>
  );
}
