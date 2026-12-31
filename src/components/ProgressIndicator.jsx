import { Star } from 'lucide-react';

export default function ProgressIndicator({ step, total }) {
  return (
    <div className="progress" role="img" aria-label={`Step ${step + 1} of ${total}`}>
      {Array.from({ length: total }, (_, i) =>
        i === step ? (
          <Star key={i} size={14} fill="currentColor" className="progress-star" />
        ) : (
          <span key={i} className={`dot ${i < step ? 'done' : ''}`} />
        ),
      )}
    </div>
  );
}
