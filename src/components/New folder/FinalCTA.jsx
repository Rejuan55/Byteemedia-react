import { useReveal } from '../hooks';
import { CALENDLY_URL } from '../data/content';

export default function FinalCTA() {
  const [h2Ref, h2In] = useReveal();
  const [pRef, pIn] = useReveal();
  const [aRef, aIn] = useReveal();

  return (
    <section className="ctasec">
      <h2 ref={h2Ref} className={`rv${h2In ? ' in' : ''}`}>
        Ready to build a<br /><span className="acc">content engine?</span>
      </h2>
      <p ref={pRef} className={`rv d1${pIn ? ' in' : ''}`}>
        Book a free 30-minute strategy call. We'll audit your content and map out exactly how to hit your goals.
      </p>
      <a ref={aRef} href={CALENDLY_URL} className={`btn-hero rv d2${aIn ? ' in' : ''}`} style={{ margin: '0 auto', display: 'inline-flex' }}>
        Book A Call <span className="barrow">↗</span>
      </a>
    </section>
  );
}
