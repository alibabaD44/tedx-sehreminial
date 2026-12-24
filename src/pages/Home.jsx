import Logo from '../components/Logo.jsx';
import Countdown from '../components/Countdown.jsx';
import useSpotlight from '../hooks/useSpotlight.js';
import { EVENT_THEME } from '../data/events.js';
import { EVENT_NAME, speakerCount, upcomingCount } from '../utils.js';

const marquee = (EVENT_NAME + "  •  " + EVENT_THEME + "  •  16 Ocak 2027  •  ").repeat(8);

export default function Home() {
  const { heroRef, stageRef } = useSpotlight();
  return (
    <main id="top">
      <div className="hero" id="hero" ref={heroRef}>
        <div className="wrap">
          <Logo as="div" className="hero-logo" />

          <h1 ref={stageRef} className="stage" aria-label="Re:Verse. Kendi evrenini yeniden kur.">
            <span className="outline" aria-hidden="true">Re:Verse.</span>
            <span className="outline" aria-hidden="true">Evrenini kur.</span>
            <span className="lit" aria-hidden="true">Re:Verse.<br />Evrenini kur.</span>
          </h1>

          <div className="hero-copy">
            <p>16 Ocak 2027 tarihinde <strong>“Re:Verse”</strong> temasıyla <strong>Mekan: Pertevniyal Lisesi Konferans Salonu</strong> sahnesindeyiz. Teknolojik gelişmelerle hızlanan bu değişim çağında gençlere kendi evrenlerini yeniden kurma yolunda ilham veriyoruz.</p>

            <div className="hero-actions">
              <a
                className="btn primary"
                href="https://forms.gle/xmw7swRfsaW9KvdZA"
                target="_blank"
                rel="noopener noreferrer"
              >
                Başvur!
              </a>
              

              <a className="btn" href="hakkinda.html">
                Etkinlik Hakkında
              </a>

              <a className="btn primary" href="konusmacilar.html">
                Konuşmacıları Gör
              </a>

              
            </div>

          </div>
        </div>
      </div>

      <Countdown />

      <div className="marquee" aria-hidden="true"><div id="mq">{marquee}</div></div>

      <section className="about">
        <div className="wrap">
          <h2>Re:Verse:<br />Kendi evrenini yeniden kur.</h2>
          <div>
            <p>Bilim, teknoloji, tıp, girişimcilik ve sanat dünyasından uzman isimleri gençlerle buluşturduğumuz bu organizasyonda amacımız; teknolojik gelişmelerle birlikte gittikçe hızlanan bu değişim çağında gençlere kendi evrenlerini tema adımızda da geçtiği gibi yeniden kurma yolunda ilham verebilmek.</p>
            <div className="stats">
              <div><b id="sEv">16</b><span>Ocak</span></div>
              <div><b id="sSp">{speakerCount}</b><span>konuşmacı</span></div>
              <div><b id="sUp">{upcomingCount()}</b><span>oturum</span></div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
