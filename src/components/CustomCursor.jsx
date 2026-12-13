import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const curRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const cur = curRef.current;
    const ring = ringRef.current;
    if (!cur || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      cur.style.left = mx + 'px';
      cur.style.top = my + 'px';
    };
    document.addEventListener('mousemove', onMove);

    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      raf = requestAnimationFrame(animRing);
    };
    animRing();

    const grow = () => {
      cur.style.width = '20px';
      cur.style.height = '20px';
      ring.style.width = '60px';
      ring.style.height = '60px';
      ring.style.borderColor = 'rgba(75,122,254,.8)';
    };
    const shrink = () => {
      cur.style.width = '12px';
      cur.style.height = '12px';
      ring.style.width = '38px';
      ring.style.height = '38px';
      ring.style.borderColor = 'rgba(75,122,254,.5)';
    };

    const attachHoverListeners = () => {
      const els = document.querySelectorAll('a,button,.vcard,.bcard,.step-item,.ttc,.fi');
      els.forEach((el) => {
        el.addEventListener('mouseenter', grow);
        el.addEventListener('mouseleave', shrink);
      });
      return els;
    };

    // Elements render asynchronously across components, so (re)attach
    // shortly after mount to make sure everything is in the DOM.
    let els = attachHoverListeners();
    const t = setTimeout(() => {
      els.forEach((el) => {
        el.removeEventListener('mouseenter', grow);
        el.removeEventListener('mouseleave', shrink);
      });
      els = attachHoverListeners();
    }, 300);

    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
      clearTimeout(t);
      els.forEach((el) => {
        el.removeEventListener('mouseenter', grow);
        el.removeEventListener('mouseleave', shrink);
      });
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={curRef}></div>
      <div id="cursor-ring" ref={ringRef}></div>
    </>
  );
}
