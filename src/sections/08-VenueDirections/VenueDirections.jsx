import { useState } from 'react';
import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { Pookalam, LotusBloom } from '../../components/motifs/Motifs';
import { CoconutFrond } from '../../components/motifs/Botanicals';
import { NalukettuScene } from './NalukettuScene';
import './VenueDirections.css';

/** Section 07 — Venue & Directions */
export function VenueDirections() {
  const { venue } = wedding;
  const q = encodeURIComponent(venue.mapQuery);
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
      {/* light backdrop: gold rules, a faint pookalam and palm fronds */}
      <Pookalam className="venue__pookalam" />
      <CoconutFrond className="venue__frond venue__frond--l" />
      <CoconutFrond className="venue__frond venue__frond--r" />

      <div className="container">
        <SectionHeading
          id="venue-title"
          eyebrow="Venue & Directions"
          title="Where we will be wed"
          intro="Your presence will make our celebration even more special."
        />

        {/* one card: photograph on the left, details on the right */}
        <Reveal className="venue__card">
          <div className="venue__photo">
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
          </div>

          <div className="venue__info">
            <LotusBloom tone="white" className="venue__lotus" />
            <h3 className="venue__name">{venue.name}</h3>
            <address className="venue__address">
              {venue.hall}, {venue.addressLines.join(', ')}
            </address>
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
            <div className="venue__actions">
              <a href={directionsUrl} className="venue__btn venue__btn--gold" target="_blank" rel="noopener noreferrer">
                Get Directions <span aria-hidden="true">→</span>
              </a>
              <button type="button" className="venue__btn" onClick={copyAddress} aria-live="polite">
                {copied ? 'Address copied' : 'Copy Address'}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
