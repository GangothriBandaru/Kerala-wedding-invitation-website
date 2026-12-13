import { useEffect, useRef } from 'react';
import { AssetImage } from '../../components/ui/AssetImage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const COPIES = 3; // the photos repeat so the loop never shows a gap
const SPEED = 40; // px per second

/**
 * Photos glide sideways along a gentle concave curve: cards near the edges
 * turn towards the centre and grow slightly, as if on the inside of a ring.
 * Pauses on hover/focus; with reduced motion it becomes a plain scroll row.
 */
export function CurvedCarousel({ items, onOpen, triggers }) {
  const viewport = useRef(null);
  const track = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const vp = viewport.current;
    const tr = track.current;
    if (!vp || !tr) return undefined;
    let x = 0;
    let last = performance.now();
    let paused = false;
    let raf;

    const pause = () => (paused = true);
    const resume = () => (paused = false);
    vp.addEventListener('pointerenter', pause);
    vp.addEventListener('pointerleave', resume);
    vp.addEventListener('focusin', pause);
    vp.addEventListener('focusout', resume);

    const frame = (now) => {
      const dt = Math.min(64, now - last);
      last = now;
      const loop = tr.scrollWidth / COPIES;
      if (!reduced && !paused && loop > 0) x = (x + (SPEED * dt) / 1000) % loop;
      tr.style.transform = `translateX(${-x}px)`;

      // bend each card by its distance from the centre of the viewport
      const box = vp.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      const half = box.width / 2;
      const bend = box.width < 720 ? 16 : 30; // a gentler curve on phones
      for (const card of tr.children) {
        const r = card.getBoundingClientRect();
        const d = Math.max(-1.25, Math.min(1.25, (r.left + r.width / 2 - mid) / half));
        const k = Math.abs(d);
        card.style.transform = `perspective(1200px) rotateY(${(-d * bend).toFixed(2)}deg) scale(${(1 + k * k * (bend / 150)).toFixed(3)})`;
        card.style.zIndex = String(Math.round(k * 10));
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      vp.removeEventListener('pointerenter', pause);
      vp.removeEventListener('pointerleave', resume);
      vp.removeEventListener('focusin', pause);
      vp.removeEventListener('focusout', resume);
    };
  }, [reduced]);

  return (
    <div className={`carousel ${reduced ? 'carousel--static' : ''}`} ref={viewport}>
      <ul className="carousel__track" ref={track}>
        {Array.from({ length: COPIES }, (_, c) =>
          items.map((item, i) => {
            const first = c === 0;
            return (
              <li key={`${c}-${item.path}`} className="carousel__card" aria-hidden={first ? undefined : true}>
                <button
                  ref={first ? (el) => (triggers.current[i] = el) : undefined}
                  type="button"
                  className="carousel__btn"
                  tabIndex={first ? 0 : -1}
                  onClick={() => onOpen(i)}
                  aria-label={`Open photo ${i + 1}: ${item.caption}`}
                >
                  <AssetImage path={item.path} alt="" label={`Photo ${i + 1}`} />
                </button>
              </li>
            );
          }),
        )}
      </ul>
    </div>
  );
}
