import { useState } from 'react';
import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { Button } from '../../components/ui/Button';
import { NalukettuScene } from './NalukettuScene';
import './VenueDirections.css';

/** Section 07 — Venue & Directions */
export function VenueDirections() {
  const { venue } = wedding;
  const q = encodeURIComponent(venue.mapQuery);
  const embedUrl = `https://maps.google.com/maps?q=${q}&z=${venue.mapZoom}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  const [copied, setCopied] = useState(false);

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
    <section id="venue" className="section venue" aria-labelledby="venue-title">
      <div className="container">
        <SectionHeading
          id="venue-title"
          eyebrow="Venue & Directions"
          title="Where we will be wed"
          intro="We look forward to welcoming you. Here is everything you need to find your way."
        />

        <div className="venue__grid">
          <Reveal variant="left" className="venue__photo">
            <AssetImage
              path={ASSETS.venuePhoto}
              alt={`The wedding venue, ${venue.name}`}
              fallback={
                <>
                  <NalukettuScene className="venue__scene" />
                  <span className="ph-tag venue__ph">Placeholder · venue photograph</span>
                </>
              }
            />
          </Reveal>

          <Reveal variant="right" delay={120} className="venue__card">
            <div>
              <h3 className="venue__name">{venue.name}</h3>
              <address className="venue__address">
                {venue.hall}, {venue.addressLines.join(', ')}
              </address>
            </div>
            <dl className="venue__when">
              <div>
                <dt>Muhurtham</dt>
                <dd>{wedding.muhurthamLabel}</dd>
              </div>
              <div>
                <dt>Celebrations</dt>
                <dd>{wedding.celebrationsLabel}</dd>
              </div>
            </dl>
            <div className="venue__map">
              <iframe title={`Map showing ${venue.name}`} src={embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
            <div className="venue__actions">
              <Button href={directionsUrl} variant="primary" icon="→">
                Get Directions
              </Button>
              <Button variant="outline" onClick={copyAddress} aria-live="polite">
                {copied ? 'Copied' : 'Copy Address'}
              </Button>
            </div>
          </Reveal>
        </div>

        <dl className="venue__notes">
          {venue.notes.map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>{n.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
