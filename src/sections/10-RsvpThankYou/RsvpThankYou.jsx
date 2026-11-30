import { wedding } from '../../data/wedding';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { LotusCluster, Pookalam } from '../../components/motifs/Motifs';
import { RsvpForm } from './RsvpForm';
import './RsvpThankYou.css';

/** Section 08 — RSVP */
export function RsvpThankYou() {
  return (
    <section id="rsvp" className="section rsvp" aria-labelledby="rsvp-title">
      <Pookalam className="rsvp__pookalam" />
      <div className="container rsvp__inner">
        <SectionHeading
          id="rsvp-title"
          eyebrow="RSVP"
          title="Will you join us?"
          intro="Please let us know if you can be with us. Your presence and blessings would mean the world to our families."
        />
        <Reveal className="rsvp__card">
          <LotusCluster className="rsvp__lotus" />
          <RsvpForm />
        </Reveal>
        <div className="rsvp__contacts">
          <p className="eyebrow">For any queries</p>
          <ul>
            {wedding.rsvp.contacts.map((c, i) => (
              <li key={i}>
                <span>{c.name}</span> <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>{c.phone}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
