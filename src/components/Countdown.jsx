import { useEffect, useState } from 'react';
import { EVENTS, EVENT_THEME, EVENT_VENUE } from '../data/events.js';
import { isUp } from '../utils.js';

const pad = n => String(n).padStart(2, "0");

export default function Countdown() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const next = EVENTS.filter(isUp).sort((a, b) => new Date(a.date) - new Date(b.date))[0];
  let s = next ? Math.max(0, Math.floor((new Date(next.date) - new Date()) / 1000)) : 0;
  const d = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;

  return (
    <div className="next">
      <div className="wrap">
        <h2><em>Sıradaki etkinlik</em><span id="nextTitle">{next ? `${EVENT_THEME} · 16 Ocak 2027 · Mekan: ${EVENT_VENUE}` : "Etkinlik tamamlandı"}</span></h2>
        {next && (
          <div className="clock" id="clock">
            <div><b id="cd">{d}</b><span>gün</span></div>
            <div><b id="ch">{pad(h)}</b><span>saat</span></div>
            <div><b id="cm">{pad(m)}</b><span>dakika</span></div>
            <div><b id="cs">{pad(s)}</b><span>saniye</span></div>
          </div>
        )}
      </div>
    </div>
  );
}
