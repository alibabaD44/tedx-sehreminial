import Photo from '../components/Photo.jsx';
import { SPEAKERS } from '../data/speakers.js';

export default function Speaker({ slug }) {
  const s = SPEAKERS[slug];
  return (
    <main id="top">
      <section className="page-head">
        <div className="wrap">
          <a className="back-link" href="../konusmacilar.html">← Tüm Konuşmacılar</a>
          <div className="speaker-grid">
            <Photo className="speaker-photo" src={`../${s.image}`} alt={s.name} init={s.init} />
            <div className="speaker-meta">
              <p className="eyebrow">{s.eyebrow}</p>
              <h1>{s.name}</h1>
              <p className="speaker-role">{s.role}</p>
              <div className="speaker-talk">
                <span className="label">Konuşma Başlığı &amp; Tema</span>
                <h2>{s.talkTitle}</h2>
                <p>{s.talkText}</p>
              </div>
              <div className="speaker-section">
                <h3>Hakkında</h3>
                <p>{s.about}</p>
              </div>
              <dl className="speaker-details">
                <dt>Tarih</dt><dd>{s.date}</dd>
                <dt>Mekan</dt><dd>{s.venue}</dd>
                <dt>Konu</dt><dd>{s.topic}</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
