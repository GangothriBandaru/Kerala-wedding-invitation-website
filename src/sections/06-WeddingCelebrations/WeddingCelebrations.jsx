import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { MehendiArt, HaldiSangeetArt, MuhurthamArt, ReceptionArt } from './EventArt';
import './WeddingCelebrations.css';

/* Each celebration: image slot and artwork stand-in. Cards alternate forest green / ivory. */
const IDENTITY = {
  mehendi: { tone: 'mehendi', image: ASSETS.eventMehendi, Art: MehendiArt, label: 'Mehendi artwork' },
  'haldi-sangeet': { tone: 'haldi', image: ASSETS.eventHaldiSangeet, Art: HaldiSangeetArt, label: 'Haldi & Sangeet artwork' },
  muhurtham: { tone: 'feature', image: ASSETS.eventMuhurtham, Art: MuhurthamArt, label: 'Muhurtham artwork' },
  reception: { tone: 'reception', image: ASSETS.eventReception, Art: ReceptionArt, label: 'Reception artwork' },
};

function Meta({ event }) {
  return (
    <dl className="event__meta">
      <div>
        <dt>Date</dt>
        <dd>{event.date}</dd>
      </div>
      <div>
        <dt>Time</dt>
        <dd>{event.time}</dd>
      </div>
      <div>
        <dt>Venue</dt>
        <dd>{event.place}</dd>
      </div>
    </dl>
  );
}

function EventCard({ event, index }) {
  const id = IDENTITY[event.id] ?? IDENTITY.reception;
  const { Art } = id;
  const feature = id.tone === 'feature';
  return (
    <Reveal delay={index * 90} className="event-slot">
      <article className={`event ${index % 2 ? 'event--light' : 'event--dark'}${feature ? ' event--feature' : ''}`}>
        <div className={`event__media event__media--${event.id}`}>
          <AssetImage
            path={id.image}
            alt={event.name}
            fallback={
              <div className="event__art">
                <Art className="event__art-svg" />
                <span className="ph-tag event__ph">Placeholder · {id.label}</span>
              </div>
            }
          />
          {feature && <span className="event__badge">Main Ceremony</span>}
        </div>
        <div className="event__body">
          <p className="eyebrow event__eyebrow">{event.subtitle}</p>
          <h3 className="event__name">{event.name}</h3>
          <p className="event__desc">{event.description}</p>
          <Meta event={event} />
        </div>
      </article>
    </Reveal>
  );
}

/** Section 04 — Wedding Celebrations */
export function WeddingCelebrations() {
  return (
    <section id="celebrations" className="section celebrations" aria-labelledby="celebrations-title">
      <div className="container">
        <SectionHeading
          id="celebrations-title"
          eyebrow="Wedding Celebrations"
          title="Moments we will celebrate together"
          intro="From henna and haldi to the sacred Muhurtham — we would love for you to join us."
        />
        <div className="celebrations__grid">
          {wedding.events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
