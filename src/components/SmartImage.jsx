import { fallback } from '../data/images.js';

export default function SmartImage({ src, alt, className = '', style }) {
  return (
    <img
      className={`smart-img ${className}`}
      src={src}
      alt={alt}
      style={style}
      draggable="false"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = fallback;
      }}
    />
  );
}
