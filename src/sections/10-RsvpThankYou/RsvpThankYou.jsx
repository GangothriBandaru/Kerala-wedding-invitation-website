import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { KasavuDivider } from '../../components/ui/KasavuDivider';
import { Nilavilakku, Lotus, LotusCluster, Jasmine } from '../../components/motifs/Motifs';
import { CoconutFrond, LotusPond } from '../../components/motifs/Botanicals';
import { RsvpForm } from './RsvpForm';
import './RsvpThankYou.css';

/** Section 10 — RSVP & Thank You */
export function RsvpThankYou() {
  return (
    <section id="rsvp" className="rsvp" aria-labelledby="rsvp-title">
      {/* ---------- RSVP ---------- */}
      <div className="section rsvp__top">
        <div className="container">
          <SectionHeading
            id="rsvp-title"
            number="10"
            eyebrow="RSVP"
            title="Will you join us?"
            intro="Kindly let us know if you can attend, so we can welcome you with all our warmth."
          />
          <div className="rsvp__layout">
            <Reveal variant="left" className="rsvp__aside">
              <Jasmine className="rsvp__aside-jasmine" />
              <p className="eyebrow">Kindly respond by</p>
              <p className="rsvp__deadline-big">{wedding.rsvp.deadline}</p>
              <p className="rsvp__aside-text">
                Your reply helps us prepare the sadya and welcome every guest with care.
              </p>
              <div className="rsvp__contacts">
                <p className="eyebrow">For any queries</p>
                <ul>
                  {wedding.rsvp.contacts.map((c, i) => (
                    <li key={i}>
                      <span>{c.name}</span>
                      <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>{c.phone}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <LotusPond className="rsvp__aside-pond" seed={3} density={14} blooms={5} width={600} height={180} />
            </Reveal>
            <Reveal delay={120} className="rsvp__card">
              <RsvpForm />
            </Reveal>
          </div>
        </div>
      </div>

      {/* ---------- Thank you ---------- */}
      <div className="thanks">
        <AssetImage path={ASSETS.rsvpBackdrop} className="thanks__backdrop" fallback={null} />
        <CoconutFrond className="thanks__frond thanks__frond--l" />
        <CoconutFrond className="thanks__frond thanks__frond--r" />
        <Nilavilakku className="thanks__lamp thanks__lamp--l" />
        <Nilavilakku className="thanks__lamp thanks__lamp--r" />

        <div className="container--narrow thanks__inner">
          <Reveal variant="fade">
            <LotusCluster className="thanks__lotus" />
          </Reveal>
          <Reveal variant="fade" delay={100}>
            <p className="thanks__blessing script">{wedding.closingBlessing}</p>
            <p className="thanks__meaning">{wedding.closingBlessingMeaning}</p>
          </Reveal>
          <Reveal delay={200}>
            <h2 className="thanks__title">Thank you</h2>
          </Reveal>
          <Reveal delay={300}>
            <p className="thanks__message">{wedding.thankYouMessage}</p>
          </Reveal>
          <Reveal delay={400}>
            <KasavuDivider className="thanks__divider" />
            <p className="thanks__sign">With love,</p>
            <p className="thanks__families">{wedding.signedBy}</p>
          </Reveal>
        </div>

        <LotusPond className="thanks__pond" seed={17} density={34} blooms={12} height={240} />
      </div>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <p className="site-footer__names">
            {wedding.groom.firstName}
            <Lotus className="site-footer__lotus" />
            {wedding.bride.firstName}
          </p>
          <p className="site-footer__meta">
            {wedding.dateLabel} · <span className="site-footer__hashtag">{wedding.hashtag}</span>
          </p>
          <a href="#hero" className="site-footer__top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
