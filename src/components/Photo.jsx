import { useState } from 'react';

// Fotoğraf yüklenemezse baş harfleri gösterir
export default function Photo({ className, src, alt, init }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={failed ? `${className} no-img` : className} data-init={failed ? init : undefined}>
      <img src={src} alt={alt} style={failed ? { display: 'none' } : undefined} onError={() => setFailed(true)} />
    </div>
  );
}
