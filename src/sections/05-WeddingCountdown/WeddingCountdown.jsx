import { Fragment } from 'react';
import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { useCountdown } from '../../hooks/useCountdown';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { AddToCalendar } from '../../components/ui/AddToCalendar';
import { KasavuEdge } from '../../components/ui/KasavuDivider';
import { Pookalam, Chenda, LotusBloom } from '../../components/motifs/Motifs';
import { CoconutFrond } from '../../components/motifs/Botanicals';
import './WeddingCountdown.css';

const UNITS = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
];

/** Section 05 — Wedding Countdown */
export function WeddingCountdown() {
  const time = useCountdown(wedding.dateISO);

  return (
    <section id="countdown" className="section countdown" aria-labelledby="countdown-title">
      <KasavuEdge position="top" />
      <AssetImage path={ASSETS.countdownBackdrop} className="countdown__backdrop" fallback={null} />
      <Pookalam className="countdown__pookalam" />
      <CoconutFrond className="countdown__frond countdown__frond--l" />
      <CoconutFrond className="countdown__frond countdown__frond--r" />
      <Chenda className="countdown__chenda countdown__chenda--l" />
      <Chenda className="countdown__chenda countdown__chenda--r" />

      <div className="container countdown__inner">
        <Reveal variant="fade">
          <p className="eyebrow countdown__eyebrow">
            <span className="countdown__num">05</span> Wedding Countdown
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 id="countdown-title" className="countdown__title">
            {time.done ? 'The auspicious day is here' : 'Until the Muhurtham'}
          </h2>
        </Reveal>
        <Reveal delay={180}>
          <p className="countdown__lede script">…when the chenda melam announces the auspicious hour</p>
        </Reveal>

        {!time.done && (
          <Reveal delay={250} className="countdown__row" role="timer" aria-live="off" aria-label="Time remaining until the wedding">
            {UNITS.map((u, i) => (
              <Fragment key={u.key}>
                {i > 0 && (
                  <span className="countdown__sep" aria-hidden="true">
                    <LotusBloom tone={i === 2 ? 'pink' : 'white'} />
                  </span>
                )}
                <div className="countdown__unit">
                  <span className="countdown__value" key={time[u.key]}>
                    {String(time[u.key]).padStart(2, '0')}
                  </span>
                  <span className="countdown__label">{u.label}</span>
                </div>
              </Fragment>
            ))}
          </Reveal>
        )}

        <Reveal delay={350} className="countdown__foot">
          <p className="countdown__date">{wedding.dateLabel}</p>
          <AddToCalendar variant="ghost-light" />
        </Reveal>
      </div>
      <KasavuEdge position="bottom" />
    </section>
  );
}
