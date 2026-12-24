import { useEffect, useRef, useState } from 'react';
import Logo from './Logo.jsx';
import { base } from '../utils.js';

function toggleTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("tedx-theme", root.dataset.theme); } catch (e) {}
}

export default function Header({ page }) {
  const current = name => (page === name ? "page" : undefined);
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const onClick = e => {
      if (!menu.current.contains(e.target) && !toggle.current.contains(e.target)) setOpen(false);
    };
    const onKey = e => { if (e.key === "Escape") setOpen(false); };
    const mq = matchMedia("(min-width: 769px)");
    const onChange = e => { if (e.matches) setOpen(false); };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  const close = () => setOpen(false);

  return (
    <header>
      <div className="wrap">
        <Logo />
        <button ref={toggle} id="nav-toggle" className="nav-toggle" type="button"
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"} aria-expanded={open}
          aria-controls="nav-menu" onClick={() => setOpen(o => !o)}>
          <span></span><span></span><span></span>
        </button>
        <nav ref={menu} id="nav-menu" className={`site-nav${open ? " is-open" : ""}`} aria-label="Ana menü">
          <a href={base() + "index.html"} aria-current={current("home")} onClick={close}>Ana Sayfa</a>
          <a href={base() + "konusmacilar.html"} aria-current={current("speakers") || current("speaker")} onClick={close}>Konuşmacılar</a>
          <a href={base() + "hakkinda.html"} aria-current={current("about")} onClick={close}>Hakkında</a>
          <button id="theme" type="button" aria-label="Temayı değiştir" onClick={toggleTheme}>Tema</button>
        </nav>
      </div>
    </header>
  );
}
