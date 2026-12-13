import { useState } from 'react';
import { useReveal } from '../hooks';
import { youtubeVideos, shorts, saasVideos, adCreatives } from '../data/portfolio';

const PlayIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 3L17 10L5 17V3Z" fill="white" /></svg>
);

function StandardGrid({ items }) {
  return (
    <div className="vgrid rv in">
      {items.map((v, i) => (
        <div className="vcard" key={i}>
          <div className={`vthumb ${v.thumbClass}`}>
            <div className="vthumb-overlay"><div className="vplay-btn"><PlayIcon /></div></div>
            <div className="vthumb-cat">{v.cat}</div>
            <div className="vthumb-dur">{v.dur}</div>
          </div>
          <div className="vcard-body">
            <div className="vcard-title">{v.title}</div>
            <div className="vcard-meta">
              <span className="vcard-tag">{v.tag}</span>
              <div className="vcard-prog"><div className="vcard-prog-fill" style={{ width: v.prog + '%' }}></div></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ShortsGrid({ items }) {
  return (
    <div className="vgrid-shorts rv in">
      {items.map((v, i) => (
        <div className="vcard" key={i}>
          <div className={`vthumb-short ${v.thumbClass}`}>
            <div className="vthumb-overlay"><div className="vplay-btn"><PlayIcon /></div></div>
            <div className="vthumb-cat">{v.cat}</div>
            <div className="vthumb-dur">{v.dur}</div>
            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: 16, pointerEvents: 'none' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{v.emoji}</div>
              <div style={{ fontSize: 'clamp(11px,1.4vw,15px)', fontWeight: 800, color: '#fff', lineHeight: 1.25, textShadow: '0 2px 8px rgba(0,0,0,.8)' }}>
                {v.lines.map((line, li) => (
                  <span key={li}>{line}{li < v.lines.length - 1 && <br />}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="vcard-body">
            <div className="vcard-title">{v.title}</div>
            <div className="vcard-meta">
              <span className="vcard-tag">{v.tag}</span>
              <div className="vcard-prog"><div className="vcard-prog-fill" style={{ width: v.prog + '%' }}></div></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const TABS = [
  { id: 'yt', label: 'Youtube Videos' },
  { id: 'sh', label: 'Shorts' },
  { id: 'sv', label: 'SAAS Videos' },
  { id: 'ad', label: 'Ad Creatives & VSL' },
];

export default function Portfolio() {
  const [headerRef, headerIn] = useReveal();
  const [tabRowRef, tabRowIn] = useReveal();
  const [active, setActive] = useState('yt');

  return (
    <section className="portfolio" id="portfolio">
      <div className="sw">
        <span ref={headerRef} className={`stag center rv${headerIn ? ' in' : ''}`}>OUR WORK</span>
        <h2 className={`stitle center rv${headerIn ? ' in' : ''}`}>
          <span className="d">Some Of Our</span>
          <span className="b">Featured Projects</span>
        </h2>

        <div ref={tabRowRef} className={`tab-row rv${tabRowIn ? ' in' : ''}`}>
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`tbtn${active === t.id ? ' on' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {active === 'yt' && <StandardGrid items={youtubeVideos} />}
        {active === 'sh' && <ShortsGrid items={shorts} />}
        {active === 'sv' && <StandardGrid items={saasVideos} />}
        {active === 'ad' && <StandardGrid items={adCreatives} />}
      </div>
    </section>
  );
}
