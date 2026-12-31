import { Flower, Sparkle } from 'lucide-react';

// Fixed positions so nothing jumps between renders.
const bits = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 37 + 5) % 100,
  size: 10 + ((i * 7) % 18),
  duration: 11 + ((i * 5) % 11),
  delay: -((i * 13) % 17),
  flower: i % 3 !== 0,
}));

export default function FloatingDecor() {
  return (
    <div className="floaters" aria-hidden="true">
      <span className="blob blob-a" />
      <span className="blob blob-b" />
      {bits.map((b, i) => {
        const Icon = b.flower ? Flower : Sparkle;
        return (
          <span
            key={i}
            className="floater"
            style={{ left: `${b.left}%`, animationDuration: `${b.duration}s`, animationDelay: `${b.delay}s` }}
          >
            <Icon size={b.size} strokeWidth={1.6} />
          </span>
        );
      })}
    </div>
  );
}
