import { useState } from 'react';
import Avatar from '../components/Photo.jsx';
import { EVENTS } from '../data/events.js';
import { isUp } from '../utils.js';

const FILTERS = [["all", "Hepsi"], ["up", "Yaklaşan"], ["past", "Geçmiş"]];
const fmtTime = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" });
const initials = name => name.split(" ").map(w => w[0]).slice(0, 2).join("");

export default function Speakers() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const q = query.trim().toLocaleLowerCase("tr");
  const items = EVENTS
    .filter(e => filter === "all" || (filter === "up") === isUp(e))
    .filter(e => !q || (e.title + e.speaker + e.role + e.cat).toLocaleLowerCase("tr").includes(q))
    .sort((a, b) => a.id - b.id);

  return (
    <main id="top">
    <section className="page-head">
    <div className="wrap">
      <div className="sec-head">
        <div>
          <p className="eyebrow">16 Ocak 2027 · Mekan: Pertevniyal Lisesi Konferans Salonu</p>
          <h1>Konuşmacılar</h1>
        </div>
        <div className="tools">
          {FILTERS.map(([f, label]) => (
            <button key={f} className="pill" data-f={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{label}</button>
          ))}
          <input id="q" type="search" placeholder="Konuşmacı veya konu ara" aria-label="Konuşmacı ara"
            value={query} onChange={e => setQuery(e.target.value)} />
        </div>
      </div>
      <div id="list">
        {items.length ? items.map(e => (
          <a key={e.id} className={`row ${isUp(e) ? "" : "past"}`} href={`konusmacilar/${e.slug}.html`}>
            <Avatar className="avatar" src={e.photo} alt={e.speaker} init={initials(e.speaker)} />
            <div className="info"><h3>{e.speaker}</h3><p>{`${e.role} · ${e.title}`}</p></div>
            <span className={`tag ${isUp(e) ? "live" : ""}`}>{fmtTime.format(new Date(e.date))}</span>
          </a>
        )) : <p className="empty">Eşleşen konuşmacı yok. Filtreyi değiştirip tekrar dene.</p>}
      </div>
    </div>
  </section>
    </main>
  );
}
