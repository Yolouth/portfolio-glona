import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight, ArrowRight, Check, Globe2, LayoutDashboard, LockKeyhole, Maximize2, X, Lightbulb, Info, Copy } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { safeDemoUrl } from '../data/validation';

function Preview({project}: {project: Project}) {
  const p = project.preview;
  const colors = project.themeColors;
  const palette = {"--mini-bg": colors[0], "--mini-surface": colors.length === 3 ? colors[1] : colors[0], "--mini-accent": colors[colors.length - 1]} as CSSProperties;
  return <div className={`browser-preview preview-${project.accentTheme}`} style={palette} aria-hidden="true">
    <div className="browser-bar"><div className="browser-dots"><i/><i/><i/></div><span><LockKeyhole size={9}/> <span className="live-preview-label">{safeDemoUrl(project.liveUrl) ? "Podgląd na żywo" : "Podgląd projektu"}</span></span><Maximize2 size={10}/></div>
    <div className="mini-site"><div className="mini-nav"><strong>{project.title}<b>.</b></strong><div>Oferta &nbsp; O nas &nbsp; Kontakt</div><span>Umów wizytę</span></div>
      <div className="mini-content"><div className="mini-copy"><small>{p.kicker}</small><strong>{p.headline}</strong><p>{p.description}</p><span className="mini-cta">{p.cta} <ArrowRight size={9}/></span></div><img src={p.image} alt="" width="330" height="235" loading="lazy" decoding="async"/></div>
    </div>
  </div>;
}

function DemoLink({url, children, primary = false}: {url: string; children: string; primary?: boolean}) {
  const href = safeDemoUrl(url);
  const className = `button ${primary?'button-primary':'button-secondary'} demo-link`;
  return href ? <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children} <ArrowUpRight size={17}/></a> : <button type="button" className={className} disabled title="Adres demonstracyjny nie został jeszcze udostępniony">{children} <ArrowUpRight size={17}/></button>;
}

function AdminAccess({project}: {project: Project}) {
  const [feedback, setFeedback] = useState('');
  const passwordInput = useRef<HTMLInputElement>(null);
  async function copyPassword() {
    if (!project.adminDemoPassword) return;
    try {
      await navigator.clipboard.writeText(project.adminDemoPassword);
      setFeedback('Skopiowano hasło demo.');
    } catch {
      passwordInput.current?.focus();
      passwordInput.current?.select();
      setFeedback('Nie udało się automatycznie skopiować hasła. Zaznaczono je — możesz je skopiować ręcznie.');
    }
  }
  return <div className="admin-callout"><LockKeyhole size={23} aria-hidden="true"/><div className="admin-access-content">
    <h3>Jak zalogować się do panelu demo?</h3><p>{project.adminAccessNote}</p>
    {project.adminDemoPassword && <div className="password-access">
      <label htmlFor={`demo-password-${project.id}`}>Hasło demonstracyjne</label>
      <div className="password-row"><input id={`demo-password-${project.id}`} ref={passwordInput} value={project.adminDemoPassword} readOnly autoComplete="off" spellCheck={false}/><button type="button" className="button button-secondary" onClick={copyPassword}><Copy size={16} aria-hidden="true"/> Kopiuj hasło</button></div>
      <p className="copy-feedback" role="status" aria-live="polite">{feedback}</p>
    </div>}
    <small>Korzystaj wyłącznie z konta demonstracyjnego. Nie wpisuj prawdziwych danych klientów, pacjentów ani informacji poufnych.</small>
  </div></div>;
}

export default function Projects({projects}: {projects: Project[]}) {
  const [active,setActive] = useState<Project|null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const previous = useRef<HTMLElement|null>(null);
  const contactAfterClose = useRef(false);
  useEffect(() => {
    if (active && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      document.body.classList.add('modal-open');
      dialog.current.scrollTop = 0;
      closeButton.current?.focus({preventScroll:true});
    }
  }, [active]);
  useEffect(() => () => {document.body.classList.remove('modal-open');}, []);
  function open(p: Project, trigger: HTMLElement) {previous.current = trigger; contactAfterClose.current = false; setActive(p);}
  function close() {dialog.current?.close();}
  function onClosed() {
    setActive(null);
    document.body.classList.remove('modal-open');
    if (contactAfterClose.current) {
      contactAfterClose.current = false;
      history.pushState(null,'','#kontakt');
      const target = document.getElementById('kontakt');
      target?.setAttribute('tabindex','-1');
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:'start'});
    } else previous.current?.focus({preventScroll:true});
  }
  return <>
    <div className="project-grid">{projects.map(p => <article className="project-card" key={p.id}>
      {safeDemoUrl(p.liveUrl) ? <a className="preview-trigger" href={safeDemoUrl(p.liveUrl)} target="_blank" rel="noopener noreferrer" aria-label={`Zobacz stronę ${p.title} na żywo (nowa karta)`}><Preview project={p}/><span className="preview-expand"><ArrowUpRight size={17}/></span></a> : <button type="button" className="preview-trigger" aria-label={`Szczegóły projektu ${p.title}`} onClick={e => open(p,e.currentTarget)}><Preview project={p}/><span className="preview-expand"><Maximize2 size={17}/></span></button>}
      <div className="project-body">
        <h3>{p.title}</h3><p className="project-subtitle">{p.subtitle}</p><p className="project-description">{p.shortSummary}</p>
        <div className="project-actions"><DemoLink url={p.liveUrl} primary>Zobacz stronę na żywo</DemoLink><button type="button" className="button button-secondary" onClick={e => open(p,e.currentTarget)}>Panel /admin i opis <ArrowRight size={17}/></button></div>
        {!safeDemoUrl(p.liveUrl)&&<p className="demo-note">Adres strony demo nie został jeszcze udostępniony. Pełny opis projektu znajdziesz w szczegółach.</p>}
      </div>
    </article>)}</div>
    {projects.length===0&&<p className="empty-projects">Wkrótce pojawią się tutaj realizacje.</p>}
    <dialog className="project-dialog case-dialog" ref={dialog} onClose={onClosed} onClick={e => {if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}}} aria-labelledby="project-dialog-title">
      {active&&<>
        <div className="case-header"><div><p className="eyebrow">STUDIUM PRZYPADKU</p><h2 id="project-dialog-title">{active.title}</h2><p>{active.subtitle}</p></div><button ref={closeButton} className="icon-button" type="button" onClick={close} aria-label="Zamknij szczegóły projektu"><X size={23}/></button></div>
        <div className="case-content">
          <div className="case-actions"><DemoLink primary url={active.liveUrl}>Otwórz stronę demo</DemoLink><DemoLink url={active.adminUrl}>Otwórz panel /admin</DemoLink></div>
          {(!safeDemoUrl(active.liveUrl)||!safeDemoUrl(active.adminUrl))&&<p className="demo-note"><Info size={16}/> {(!safeDemoUrl(active.liveUrl)&&!safeDemoUrl(active.adminUrl))?'Adresy strony i panelu demo nie zostały jeszcze udostępnione.':!safeDemoUrl(active.liveUrl)?'Adres strony demo nie został jeszcze udostępniony.':'Adres panelu demo nie został jeszcze udostępniony.'}</p>}
          <AdminAccess key={active.id} project={active}/>
          <Preview project={active}/><p className="preview-caption">Ilustracja poglądowa projektu — nie jest zrzutem działającej strony.</p>
          <section className="case-section"><p className="eyebrow">01 · O PROJEKCIE</p><h3>Co to za projekt</h3><p>{active.whatItIs}</p></section>
          <section className="case-section"><p className="eyebrow">02 · DZIAŁANIE</p><h3>Jak to działa w praktyce</h3><div className="case-flow"><div><h4><Globe2 size={20}/> Z perspektywy klienta</h4><ol>{active.howItWorks.customer.map(s => <li key={s}>{s}</li>)}</ol></div><div><h4><LayoutDashboard size={20}/> Z perspektywy właściciela</h4><ol>{active.howItWorks.owner.map(s => <li key={s}>{s}</li>)}</ol></div></div></section>
          <section className="case-section"><p className="eyebrow">03 · UZASADNIENIE</p><h3>Dlaczego takie rozwiązanie</h3><ul className="case-reasons">{active.whyThisApproach.map(s => <li key={s}><Lightbulb size={19}/><span>{s}</span></li>)}</ul></section>
          <section className="case-section"><p className="eyebrow">04 · FUNKCJONALNOŚCI</p><h3>Najważniejsze funkcje</h3><div className="case-features">{active.keyFeatures.map(f => <div key={f.title}><Check size={19}/><div><h4>{f.title}</h4><p>{f.description}</p></div></div>)}</div></section>
          <div className="case-bottom"><div><h3>Chcesz podobną stronę dla swojej firmy?</h3><p>Dopasuję rozwiązanie do Twojej branży i potrzeb.</p></div><a className="button button-primary" href="#kontakt" onClick={e => {e.preventDefault();contactAfterClose.current=true;close();}}>Porozmawiajmy o projekcie <ArrowRight size={17}/></a></div>
        </div>
      </>}
    </dialog>
  </>;
}
