import React from 'react';
import { Link } from 'react-router-dom';
import icon from '../../../Image/SandTales.webp';
import { SANDTALES_STORE, copy, sandTalesPath, support } from './content';
import './sandtales.scss';

export function SandTalesPage({ language, policy = false, children }) {
  const t = copy[language];
  const page = sandTalesPath(language);
  return (
    <div className={policy ? 'sandtales' : 'sandtales st-marketing'} lang={language}>
      <header>
        <Link className="st-brand" to={page}><img src={icon} alt="" width="46" height="46" />SandTales</Link>
        <nav aria-label={t.languages}>
          {['en', 'vi'].map(code => <Link key={code} lang={code} hrefLang={code} to={sandTalesPath(code, policy)}
            aria-current={code === language ? 'page' : undefined}>{code === 'en' ? 'English' : 'Tiếng Việt'}</Link>)}
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        <Link to="/">© James Thang</Link>
        <Link to={policy ? page : sandTalesPath(language, true)}>{policy ? t.home : t.privacy}</Link>
        <a href={`mailto:${support}?subject=SandTales`}>{t.support}</a>
      </footer>
    </div>
  );
}

export default function SandTales({ location }) {
  const language = location.pathname.startsWith('/vi/') ? 'vi' : 'en';
  const t = copy[language];
  return (
    <SandTalesPage language={language}>
      <a className="st-download-qr" href={SANDTALES_STORE}>
        <span>
          <img src="/sandtales/download-qr.svg" width="180" height="180" alt="" />
          <img src={icon} width="34" height="34" alt="" />
        </span>
        {t.scan}
      </a>
      <section className="st-hero">
        <div>
          <p className="st-kicker">{t.availability}</p>
          <h1>{t.headline}</h1>
          <p>{t.intro}</p>
          <a className="st-brush" href={SANDTALES_STORE}>{t.download}<span aria-hidden="true">↗</span></a>
        </div>
        <img src="/sandtales/butterfly.webp" width="1050" height="700" alt={t.butterfly} />
      </section>
      <section id="sketchbook">
        <h2>{t.gallery}</h2>
        <ol>{t.steps.map(([id, name, text, alt]) => (
          <li key={id}>
            <img src={`/sandtales/${language}-${id}.webp`} alt={alt} width="540" height="1174" loading="lazy" />
            <h3>{name}</h3>
            <p>{text}</p>
          </li>
        ))}</ol>
      </section>
      <section className="st-help" id="support">
        <h2>{t.help}</h2>
        <p>{t.contact}</p>
        <a href={`mailto:${support}?subject=SandTales`}>{support}</a>
        <p className="st-kicker">{t.requirements}</p>
      </section>
    </SandTalesPage>
  );
}
