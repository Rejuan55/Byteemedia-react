import { useEffect, useState } from 'react';
import { useReveal } from '../hooks';
import { processSteps } from '../data/content';

const PHRASES = [
  'How do you do it?',
  'What services do you offer?',
  'Can you handle my brand?',
  'How fast is turnaround?',
];

function useTypewriter() {
  const [text, setText] = useState('How do you do it?');

  useEffect(() => {
    let pi = 0, ci = 0, deleting = false, paused = false;
    let timeoutId;

    const type = () => {
      if (paused) {
        paused = false;
        timeoutId = setTimeout(type, 1800);
        return;
      }
      const phrase = PHRASES[pi];
      if (!deleting) {
        ci++;
        setText(phrase.slice(0, ci));
        if (ci === phrase.length) {
          deleting = true;
          paused = true;
        }
      } else {
        ci--;
        setText(phrase.slice(0, ci));
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % PHRASES.length;
        }
      }
      timeoutId = setTimeout(type, deleting ? 45 : 90);
    };

    const startId = setTimeout(type, 1200);
    return () => {
      clearTimeout(startId);
      clearTimeout(timeoutId);
    };
  }, []);

  return text;
}

export default function ProcessSection() {
  const [wrapRef, wrapIn] = useReveal();
  const [searchRef, searchIn] = useReveal();
  const [stepsRef, stepsIn] = useReveal();
  const typed = useTypewriter();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="ai-process" id="process">
      <div className="sw">
        <span ref={wrapRef} className={`stag center rv${wrapIn ? ' in' : ''}`}>HOW IT WORKS</span>
        <h2 className={`stitle center rv${wrapIn ? ' in' : ''}`} style={{ marginBottom: 48 }}>
          <span className="d">From raw idea to</span>
          <span className="b"><span className="acc">revenue-driving</span> content</span>
        </h2>

        <div ref={searchRef} className={`ai-search-box rv${searchIn ? ' in' : ''}`}>
          <span className="search-icon">🔍</span>
          <input className="ai-input" id="aiInput" value={typed} readOnly />
          <button className="ai-ask-btn"><span className="sparkle">✦</span> Ask</button>
        </div>

        <div ref={stepsRef} className={`ai-steps rv${stepsIn ? ' in' : ''}`}>
          {processSteps.map((step, i) => (
            <div
              className={`ai-step${openIndex === i ? ' open' : ''}`}
              key={step.title}
              onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
            >
              <div className="step-badge">{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div className="step-title">{step.title}</div>
                <div className="step-detail">{step.detail}</div>
              </div>
              <span className="step-expand">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
