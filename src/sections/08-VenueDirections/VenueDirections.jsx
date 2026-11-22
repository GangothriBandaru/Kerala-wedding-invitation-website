import { useState } from 'react';
import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { Button } from '../../components/ui/Button';
import { LotusBloom } from '../../components/motifs/Motifs';
import { useParallax } from '../../hooks/useParallax';
import { NalukettuScene } from './NalukettuScene';
import './VenueDirections.css';

/** Section 08 — Venue & Directions */
export function VenueDirections() {
  const { venue } = wedding;
  const q = encodeURIComponent(venue.mapQuery);
  const embedUrl = `https://maps.google.com/maps?q=${q}&z=14&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  const [copied, setCopied] = useState(false);
  const bandRef = useParallax(0.1);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText([venue.name, ...venue.addressLines].join(', '));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="venue" className="venue" aria-labelledby="venue-title">
      <div className="venue__head container">
        <SectionHeading
          id="venue-title"
          number="08"
          eyebrow="Venue & Directions"
          title="Where we will be wed"
          intro="We look forward to welcoming you. Here is everything you need to find your way."
        />
      </div>

      <div className="venue__band">
        <div className="venue__band-media" ref={bandRef}>
          <AssetImage
            path={ASSETS.venuePhoto}
            alt={venue.name}
            fallback={
              <>
                <NalukettuScene className="venue__scene" />
                <span className="ph-tag venue__ph">Placeholder · venue photograph</span>
              </>
            }
          />
        </div>
      </div>

      <div className="venue__cards container">
        <Reveal className="venue__card">
          <LotusBloom tone="pink" className="venue__card-lotus" />
          <p className="eyebrow">{venue.hall}</p>
          <h3 className="venue__name">{venue.name}</h3>
          <address className="venue__address">
            {venue.addressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <dl className="venue__notes">
            {venue.notes.map((n) => (
              <div key={n.label}>
                <dt>{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
          <div className="venue__actions">
            <Button href={directionsUrl} variant="primary" icon="→">
              Get Directions
            </Button>
            <Button variant="outline" onClick={copyAddress} aria-live="polite">
              {copied ? 'Address Copied' : 'Copy Address'}
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150} className="venue__map">
          <div className="venue__map-frame">
            <iframe
              title={`Map showing ${venue.name}`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <p className="venue__map-caption script">Find us amidst the coconut groves</p>
        </Reveal>
      </div>
    </section>
  );
}
