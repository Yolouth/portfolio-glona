import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X, Code2 } from 'lucide-react';

const links = [['Realizacje','#realizacje'],['Dlaczego bez WordPressa','#dlaczego'],['Proces — 7 dni','#proces'],['Cennik','#cennik'],['FAQ','#faq']];

export default function Navigation({brand}: {brand: string}) {
  const [dark, setDark] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const hamburger = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const destination = useRef<string | null>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const desktop = window.matchMedia('(min-width: 1024px)');
    const sync = () => setDark(document.documentElement.dataset.theme === 'dark');
    const system = () => {
      let stored: string | null = null;
      try { stored = localStorage.getItem('webstudio-theme'); } catch {}
      document.documentElement.dataset.theme = stored === 'dark' || stored === 'light' ? stored : media.matches ? 'dark' : 'light';
      sync();
    };
    const resize = () => { if (desktop.matches) setIsMenuOpen(false); };
    sync();
    media.addEventListener('change', system);
    desktop.addEventListener('change', resize);
    window.addEventListener('storage', system);
    window.addEventListener('webstudio:theme', sync);
    return () => {
      media.removeEventListener('change', system);
      desktop.removeEventListener('change', resize);
      window.removeEventListener('storage', system);
      window.removeEventListener('webstudio:theme', sync);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) {
      if (wasOpen.current) {
        wasOpen.current = false;
        const target = destination.current;
        destination.current = null;
        if (target) {
          const section = document.getElementById(target.slice(1));
          if (section) { section.setAttribute('tabindex', '-1'); section.focus({preventScroll:true}); section.scrollIntoView({block:'start'}); }
        } else if (!window.matchMedia('(min-width: 1024px)').matches) hamburger.current?.focus({preventScroll:true});
        else header.current?.querySelector<HTMLElement>('.desktop-nav a')?.focus({preventScroll:true});
      }
      return;
    }
    wasOpen.current = true;
    document.body.classList.add('nav-open');
    // Zablokuj interakcję z treścią pod menu, zachowując poprzedni stan inert.
    const background = [...document.querySelectorAll<HTMLElement>('main, footer, .skip-link')].map(el => ({el, inert:el.inert}));
    background.forEach(({el}) => { el.inert = true; });
    drawer.current?.querySelector<HTMLElement>('a')?.focus({preventScroll:true});
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setIsMenuOpen(false); }
      if (event.key === 'Tab') {
        const items = [...(header.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])].filter(el => el.getClientRects().length && !el.closest('[inert]') && getComputedStyle(el).visibility === 'visible');
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('nav-open');
      background.forEach(({el, inert}) => { el.inert = inert; });
      window.removeEventListener('keydown', onKey);
    };
  }, [isMenuOpen]);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('webstudio-theme', next); } catch {}
    setDark(next === 'dark');
    window.dispatchEvent(new Event('webstudio:theme'));
  }
  function goTo(href: string) {
    destination.current = href;
    setIsMenuOpen(false);
  }
  const themeLabel = dark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw';

  return <header ref={header} className="nav-shell z-50">
    <div className="nav-bar"><div className="wrap nav-inner">
      <a className="brand" href="#top" aria-label={`${brand} — początek strony`} onClick={e => {if(isMenuOpen){e.preventDefault();history.pushState(null,'','#top');goTo('#top');}}}><span className="brand-icon"><Code2 size={22} strokeWidth={2.6}/></span><span>{brand}<span className="brand-dot">.</span></span></a>
      <nav className="desktop-nav" aria-label="Menu główne">{links.map(([name,href]) => <a key={href} href={href}>{name}</a>)}</nav>
      <div className="nav-actions">
        <button type="button" className="icon-button theme-button" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}><Sun className="theme-sun" size={19}/><Moon className="theme-moon" size={19}/></button>
        <a className="button button-primary nav-cta" href="#kontakt">Zamów stronę <ArrowUpRight size={16}/></a>
        <button ref={hamburger} id="mobile-toggle" className="icon-button mobile-toggle" type="button" onClick={() => setIsMenuOpen(value => !value)} aria-label={isMenuOpen?'Zamknij menu':'Otwórz menu'} aria-expanded={isMenuOpen} aria-controls="mobile-nav">{isMenuOpen?<X size={23}/>:<Menu size={23}/>}</button>
      </div>
    </div></div>
    <div className={`mobile-backdrop ${isMenuOpen?'is-open':''}`} aria-hidden="true" onClick={() => setIsMenuOpen(false)}/>
    <div ref={drawer} id="mobile-nav" className={`mobile-nav ${isMenuOpen?'is-open':''}`} inert={!isMenuOpen}>
      <nav className="wrap" aria-label="Menu mobilne i tabletowe">
        <p className="mobile-menu-label">MENU</p>
        {links.map(([name,href]) => <a key={href} href={href} onClick={e => {e.preventDefault();history.pushState(null,'',href);goTo(href);}}>{name}<ArrowUpRight size={17}/></a>)}
        <button type="button" className="mobile-theme-row" onClick={toggleTheme}><span>{dark?<Sun size={20}/>:<Moon size={20}/>} {themeLabel}</span><span className="theme-indicator">{dark?'Ciemny':'Jasny'}</span></button>
        <a className="button button-primary" href="#kontakt" onClick={e => {e.preventDefault();history.pushState(null,'','#kontakt');goTo('#kontakt');}}>Zamów stronę <ArrowUpRight size={17}/></a>
      </nav>
    </div>
  </header>;
}
