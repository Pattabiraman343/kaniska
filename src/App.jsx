import { useCallback, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import WelcomeCard from './components/WelcomeCard.jsx';
import FunnyNoScreen from './components/FunnyNoScreen.jsx';
import NewYearCard from './components/NewYearCard.jsx';
import DreamList from './components/DreamList.jsx';
import BoringLife from './components/BoringLife.jsx';
import GiftBoxCard from './components/GiftBoxCard.jsx';
import CameraCountdown from './components/CameraCountdown.jsx';
import PhotoReveal from './components/PhotoReveal.jsx';
import SecretNote from './components/SecretNote.jsx';
import PersonalMessage from './components/PersonalMessage.jsx';
import FinalScreen from './components/FinalScreen.jsx';
import FloatingDecor from './components/FloatingDecor.jsx';
import MusicToggle from './components/MusicToggle.jsx';
import ProgressIndicator from './components/ProgressIndicator.jsx';
import { setSoundEnabled } from './utils/sound.js';

const screens = {
  welcome: WelcomeCard,
  funny: FunnyNoScreen,
  newYear: NewYearCard,
  dreams: DreamList,
  boring: BoringLife,
  gift: GiftBoxCard,
  camera: CameraCountdown,
  photo: PhotoReveal,
  note: SecretNote,
  message: PersonalMessage,
  final: FinalScreen,
};

const order = ['welcome', 'newYear', 'dreams', 'boring', 'gift', 'camera', 'photo', 'note', 'message', 'final'];

// Where the back button goes. The photo screen skips the countdown on the way back.
const previous = {
  funny: 'welcome',
  newYear: 'welcome',
  dreams: 'newYear',
  boring: 'dreams',
  gift: 'boring',
  camera: 'gift',
  photo: 'gift',
  note: 'photo',
  message: 'note',
  final: 'message',
};

export default function App() {
  const [screen, setScreen] = useState('welcome');
  const [sound, setSound] = useState(true);
  const go = useCallback((next) => setScreen(next), []);
  const Screen = screens[screen];

  const toggleSound = () => {
    setSoundEnabled(!sound);
    setSound(!sound);
  };

  return (
    <MotionConfig reducedMotion="user">
      <FloatingDecor />
      <main className="app">
        <header className="topbar">
          {previous[screen] ? (
            <button type="button" className="icon-btn" onClick={() => go(previous[screen])} aria-label="Go back">
              <ChevronLeft size={22} />
            </button>
          ) : (
            <span className="icon-spacer" />
          )}
          <ProgressIndicator step={Math.max(order.indexOf(screen), 0)} total={order.length} />
          <MusicToggle on={sound} onToggle={toggleSound} />
        </header>
        <div className="stage">
          <AnimatePresence mode="wait">
            <motion.section
              key={screen}
              className="screen"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -20 }}
              transition={{ duration: 0.35 }}
            >
              <Screen go={go} restart={() => go('welcome')} />
            </motion.section>
          </AnimatePresence>
        </div>
      </main>
    </MotionConfig>
  );
}
