const colors = ['#FFD9A0', '#FFB3C6', '#FFFFFF', '#E8A6B4'];
const spots = [
  [18, 22], [80, 16], [62, 48], [28, 58], [88, 62],
];

export default function Fireworks() {
  return (
    <div className="fireworks" aria-hidden="true">
      {spots.map(([x, y], i) => (
        <span key={i} className="firework" style={{ left: `${x}%`, top: `${y}%`, color: colors[i % 4] }}>
          {Array.from({ length: 14 }, (_, k) => (
            <i key={k} style={{ '--a': `${(360 / 14) * k}deg`, animationDelay: `${i * 0.55}s` }} />
          ))}
        </span>
      ))}
    </div>
  );
}
