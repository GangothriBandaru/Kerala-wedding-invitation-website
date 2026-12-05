import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { useScrollLock } from '../../hooks/useScrollLock';
import { LotusCluster } from '../../components/motifs/Motifs';
import { CurvedCarousel } from './CurvedCarousel';
import './WeddingGallery.css';

/* Descriptions for the photos in ASSETS.gallery, in order. The first is the tall portrait. */
const CAPTIONS = [
  'The couple in wedding garlands',
  'Smiling together outdoors',
  'Tying the thali',
  'Hand in hand',
  'Laughing together at the celebration',
];
const ITEMS = ASSETS.gallery.map((path, i) => ({ path, caption: CAPTIONS[i] ?? `Wedding photograph ${i + 1}` }));

function Lightbox({ index, onClose, onStep }) {
  const closeRef = useRef(null);
  const item = ITEMS[index];
  useScrollLock(true);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, onStep]);

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--prev"
        onClick={(e) => {
          e.stopPropagation();
          onStep(-1);
        }}
        aria-label="Previous photo"
      >
        ‹
      </button>
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()} key={index}>
        <div className="lightbox__media">
          <AssetImage path={item.path} alt={item.caption} label="Gallery photograph" priority />
        </div>
        <figcaption className="lightbox__caption">
          <span>{item.caption}</span>
          <span className="lightbox__count">
            {index + 1} / {ITEMS.length}
          </span>
        </figcaption>
      </figure>
      <button
        type="button"
        className="lightbox__nav lightbox__nav--next"
        onClick={(e) => {
          e.stopPropagation();
          onStep(1);
        }}
        aria-label="Next photo"
      >
        ›
      </button>
    </div>
  );
}

/** Section 06 — Wedding Gallery */
export function WeddingGallery() {
  const [open, setOpen] = useState(null);
  const triggers = useRef([]);
  const lastOpened = useRef(null);

  useEffect(() => {
    if (open !== null) lastOpened.current = open;
    else if (lastOpened.current !== null) triggers.current[lastOpened.current]?.focus({ preventScroll: true });
  }, [open]);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d) => setOpen((i) => (i + d + ITEMS.length) % ITEMS.length), []);

  return (
    <section id="gallery" className="section gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="gallery__head">
          <SectionHeading id="gallery-title" eyebrow="Wedding Gallery" title="Moments to cherish" align="left" />
          <Reveal delay={200} className="gallery__intro">
            <p className="lede">A few glimpses of the joy we are about to share. Hover to pause, tap any photograph to view it in full.</p>
            <LotusCluster className="gallery__lotus" />
          </Reveal>
        </div>
      </div>
      <Reveal variant="fade" className="gallery__stage">
        <CurvedCarousel items={ITEMS} onOpen={setOpen} triggers={triggers} />
      </Reveal>
      {open !== null && <Lightbox index={open} onClose={close} onStep={step} />}
    </section>
  );
}
