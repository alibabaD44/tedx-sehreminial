import { speakerCount, upcomingCount } from '../utils.js';

export default function About() {
  return (
    <main id="top">
  <section className="page-head about-page">
    <div className="wrap">
      <p className="eyebrow">Re:Verse · 16 Ocak 2027</p>
      <h1 className="page-title">Kendi evrenini<br />yeniden kur.</h1>

      <div className="about-grid">
        <div>
          <p>16 Ocak 2027 tarihinde <strong>“Re:Verse”</strong> temasıyla düzenleyeceğimiz etkinliğimizde; bilim, teknoloji, tıp, girişimcilik ve sanat dünyasından uzman isimleri gençlerle buluşturuyoruz.</p>
          <p>Amacımız, pek çok farklı alandan konuşmacılarımızın paylaşımlarıyla teknolojik gelişmelerle birlikte gittikçe hızlanan bu değişim çağında gençlere kendi evrenlerini tema adımızda da geçtiği gibi yeniden kurma yolunda ilham verebilmek. Köklü bir eğitim kurumu olan Şehremini Anadolu Lisesinin vizyonunu küresel TEDx kültürüyle birleştirdiğimiz bu organizasyonda, Mekan: Pertevniyal Lisesi Konferans Salonu sahnesinde buluşuyoruz.</p>
          <div className="stats">
            <div><b id="sEv">16</b><span>Ocak</span></div>
            <div><b id="sSp">{speakerCount}</b><span>konuşmacı</span></div>
            <div><b id="sUp">{upcomingCount()}</b><span>oturum</span></div>
          </div>
        </div>

        <aside className="info-card">
          <h3>Etkinlik Bilgileri</h3>
          <dl>
            <dt>Tarih</dt><dd>16 Ocak 2027</dd>
            <dt>Tema</dt><dd>Re:Verse</dd>
            <dt>Mekan</dt><dd>Pertevniyal Lisesi Konferans Salonu</dd>
            <dt>Lisans</dt><dd>TEDxŞehremini Anadolu Lisesi Youth</dd>
          </dl>
          <a className="btn primary" href="konusmacilar.html">Konuşmacıları İncele</a>
        </aside>
      </div>
    </div>
  </section>
</main>
  );
}
