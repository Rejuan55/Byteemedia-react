import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks';
import { testimonials } from '../data/content';

const T_DELAY = 5000;

const MOBILE_CSS = `
@media (max-width: 767px) {
  .testis { padding: 60px 0; overflow: hidden; }
  .testi-outer { padding: 0 16px; }
  .t-arrow-btn { display: none; }
  .t-viewport { overflow: hidden; }
  .t-slide { flex: 0 0 100%; width: 100%; box-sizing: border-box; }
  .testi-inner { max-width: 100%; }
  .tvcard { max-width: 280px; margin: 0 auto 20px; border-radius: 16px; }
  .tvscreen { aspect-ratio: 3/4; }
  .tv-av { width: 64px; height: 64px; font-size: 18px; margin-bottom: 10px; }
  .tv-tag { font-size: 12px; padding: 5px 12px; max-width: 92%; text-align: center; }
  .tquote { font-size: clamp(14px, 4vw, 18px); padding: 0 6px; text-align: center; }
  .t-author { text-align: center; }
  .t-counter { font-size: 12px; margin-bottom: 12px; }
  .t-dots-row { gap: 6px; }
  .t-dot-btn { width: 8px; height: 8px; padding: 8px; background-clip: content-box; border-radius: 50%; }
  .t-dot-btn.on { width: 20px; border-radius: 5px; }
}
@media (max-width: 390px) {
  .tvcard { max-width: 100%; }
}
`;

export default function Testimonials() {
  const [headerRef, headerIn] = useReveal();
  const [outerRef, outerIn] = useReveal();
  const [cur, setCur] = useState(0);
  const [entering, setEntering] = useState(null); // 'right' | 'left' | null
  const [progress, setProgress] = useState(0);

  const total = testimonials.length;
  const autoTimerRef = useRef(null);
  const progTimerRef = useRef(null);
  const touchStartX = useRef(0);
  const viewportRef = useRef(null);

  const goTo = (i, dir) => {
    if (i < 0 || i >= total) return;
    const goRight = dir !== undefined ? dir > 0 : i > cur;
    setCur(i);
    setEntering(goRight ? 'right' : 'left');
    setProgress(0);
  };

  const change = (dir) => goTo((cur + dir + total) % total, dir);

  // Progress bar ticker
  useEffect(() => {
    clearInterval(progTimerRef.current);
    setProgress(0);
    progTimerRef.current = setInterval(() => {
      setProgress((p) => {
        const next = p + 100 / (T_DELAY / 80);
        if (next >= 100) clearInterval(progTimerRef.current);
        return Math.min(next, 100);
      });
    }, 80);
    return () => clearInterval(progTimerRef.current);
  }, [cur]);

  // Auto-advance
  const startAuto = () => {
    clearInterval(autoTimerRef.current);
    autoTimerRef.current = setInterval(() => {
      setCur((c) => {
        const next = (c + 1) % total;
        setEntering('right');
        setProgress(0);
        return next;
      });
    }, T_DELAY);
  };

  useEffect(() => {
    startAuto();
    return () => clearInterval(autoTimerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Touch swipe
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const onStart = (e) => { touchStartX.current = e.touches[0].clientX; };
    const onEnd = (e) => {
      const dx = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(dx) > 40) change(dx > 0 ? 1 : -1);
    };
    vp.addEventListener('touchstart', onStart, { passive: true });
    vp.addEventListener('touchend', onEnd, { passive: true });
    return () => {
      vp.removeEventListener('touchstart', onStart);
      vp.removeEventListener('touchend', onEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cur]);

  const pauseAuto = () => clearInterval(autoTimerRef.current);
  const resumeAuto = () => startAuto();

  return (
    <section className="testis" id="testimonials">
      <style>{MOBILE_CSS}</style>
      <div className="sw">
        <span ref={headerRef} className={`stag center rv${headerIn ? ' in' : ''}`}>CLIENT TESTIMONIALS</span>
        <h2 className={`stitle center rv${headerIn ? ' in' : ''}`}>
          <span className="d">Hear What They're</span>
          <span className="b">Saying About Us</span>
        </h2>
      </div>

      <div ref={outerRef} className={`testi-outer rv${outerIn ? ' in' : ''}`} onMouseEnter={pauseAuto} onMouseLeave={resumeAuto}>
        <div className="t-progress-bar" id="tProgBar" style={{ width: progress + '%' }}></div>
        <div className="t-counter"><span id="tSlideNum">{cur + 1}</span> / {total}</div>

        <button className={`t-arrow-btn t-arrow-prev${cur === 0 ? ' t-disabled' : ''}`} onClick={() => change(-1)}>&#8249;</button>
        <button className={`t-arrow-btn t-arrow-next${cur === total - 1 ? ' t-disabled' : ''}`} onClick={() => change(1)}>&#8250;</button>

        <div className="t-viewport" ref={viewportRef}>
          <div className="t-track" id="tTrack" style={{ transform: `translateX(-${cur * 100}%)` }}>
            {testimonials.map((t, i) => (
              <div
                className={`t-slide${i === cur && entering === 'right' ? ' entering' : ''}${i === cur && entering === 'left' ? ' entering-left' : ''}`}
                id={`tSlide${i}`}
                key={i}
              >
                <div className="testi-inner">
                  <div className="tvcard">
                    <div className="tvscreen">
                      <div className="tv-person">
                        <div className="tv-av" style={{ background: t.gradient }}>{t.initials}</div>
                        <div className="tv-tag">{t.tag}</div>
                      </div>
                    </div>
                    <div className="tvbar">
                      <div className="tvplay">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 2L12 7L3 12V2Z" fill="white" /></svg>
                      </div>
                      <div className="tvpw"><div className="tvp" style={{ width: t.progress + '%' }}></div></div>
                      <span className="tvts">{t.time}</span>
                      <div className="tvex">⤢</div>
                    </div>
                  </div>
                  <p className="tquote"><span className="qd">"</span>{t.quote}<span className="qd">"</span></p>
                  <div className="t-author">
                    <div className="t-author-name">{t.name}</div>
                    <div className="t-author-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="t-dots-row">
          {testimonials.map((_, i) => (
            <button key={i} className={`t-dot-btn${i === cur ? ' on' : ''}`} onClick={() => goTo(i)}></button>
          ))}
        </div>

        <p className="t-swipe-hint">Swipe to browse</p>
      </div>
    </section>
  );
}
