import { useEffect, useRef } from 'react';
import { useReveal } from '../hooks';
import { CALENDLY_URL } from '../data/content';

export default function FinalCTA() {
  const [tagRef, tagIn] = useReveal();
  const [h2Ref, h2In] = useReveal();
  const [pRef, pIn] = useReveal();
  const [calRef, calIn] = useReveal();
  const [emailRef, emailIn] = useReveal();

  const widgetRef = useRef(null);

  useEffect(() => {
    if (!widgetRef.current) return;

    widgetRef.current.className = 'cal-embed calendly-inline-widget';
    widgetRef.current.setAttribute('data-url', CALENDLY_URL);

    if (!document.querySelector('script[src="https://assets.calendly.com/assets/external/widget.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://assets.calendly.com/assets/external/widget.js';
      script.async = true;
      document.body.appendChild(script);
    } else if (window.Calendly) {
      window.Calendly.initInlineWidget({
        url: CALENDLY_URL,
        parentElement: widgetRef.current,
      });
    }
  }, []);

  return (
    <section id="book-a-call" className="ctasec2">
      {/* Soft top spotlight */}
      <div aria-hidden className="ctasec2-spotlight" />
      {/* Faint masked grid texture */}
      <div aria-hidden className="ctasec2-grid" />
      {/* Cinematic fade to black at the bottom */}
      <div aria-hidden className="ctasec2-fade" />

      <div className="sw" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <span ref={tagRef} className={`stag center rv${tagIn ? ' in' : ''}`}>WORK WITH US</span>

        <h2 ref={h2Ref} className={`ctasec2-title rv${h2In ? ' in' : ''}`}>
          <span className="ctasec2-title-dim">Let's Level Up</span><br />
          Your Business
        </h2>

        <p ref={pRef} className={`ctasec2-sub rv${pIn ? ' in' : ''}`}>
          Book a free 30-minute strategy call. Pick a time that works — we'll handle the rest.
        </p>

        <div ref={calRef} className={`cal-card rv${calIn ? ' in' : ''}`}>
          <div aria-hidden className="cal-aura" />
          <div ref={widgetRef} className="cal-embed" style={{ minWidth: 320, height: 700, width: '100%', display: 'block' }} />
        </div>

        <p ref={emailRef} className={`ctasec2-email rv${emailIn ? ' in' : ''}`}>
          Prefer email? <a href="mailto:hello@byteemedia.com">hello@byteemedia.com</a>
        </p>
      </div>
    </section>
  );
}
