import { Volume2, VolumeX } from 'lucide-react';

export default function MusicToggle({ on, onToggle }) {
  return (
    <button type="button" className="icon-btn" onClick={onToggle} aria-pressed={on} aria-label={on ? 'Turn music and sounds off' : 'Turn music and sounds on'}>
      {on ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
}
