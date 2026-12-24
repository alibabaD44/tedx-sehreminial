import Logo from './Logo.jsx';
import { EVENT_NAME, base } from '../utils.js';

export default function Footer() {
  return (
    <footer className="sfoot">
      <div className="wrap">
        <div className="sfoot-top">
          <div>
            <Logo />
          </div>

          <nav aria-label="Alt menü">
            <h4>Menü</h4>
            <a href={base() + "index.html"}>Ana Sayfa</a>
            <a href={base() + "konusmacilar.html"}>Konuşmacılar</a>
            <a href={base() + "hakkinda.html"}>Hakkında</a>
          </nav>

          <div>
            <h4>Etkinlik</h4>
            <span>16 Ocak 2027</span>
            <span>Pertevniyal Lisesi Konferans Salonu</span>
          </div>

          <div>
            <h4>İletişim</h4>
            <a href="mailto:tedxsehreminiyouth@gmail.com">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              E-posta
            </a>
            <a href="https://www.instagram.com/tedxsehreminial/" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
              Instagram
            </a>
          </div>
        </div>

        <div className="sfoot-bottom">
          <span>{`© 2027 ${EVENT_NAME}`}</span>
          <p>
            This independent TEDx event is operated under license from TED.<br />
            TEDx, TED’den bağımsız olarak yerel topluluklar tarafından düzenlenen TED benzeri bir etkinliktir; TED etkinliği değildir.
          </p>
        </div>
      </div>
    </footer>
  );
}