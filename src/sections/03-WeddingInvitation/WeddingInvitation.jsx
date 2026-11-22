import { wedding } from '../../data/wedding';
import { ASSETS, asset } from '../../data/assets';
import { Reveal } from '../../components/ui/Reveal';
import { AddToCalendar } from '../../components/ui/AddToCalendar';
import { AssetImage } from '../../components/ui/AssetImage';
import { Lotus, LotusBloom, LotusCluster, OmEmblem, Jasmine, BananaLeaf, Flourish, Nilavilakku } from '../../components/motifs/Motifs';
import './WeddingInvitation.css';

/** Small ornamental tier divider: line · lotus · line */
const TierDivider = () => (
  <div className="tier-divider" aria-hidden="true">
    <span />
    <LotusBloom tone="white" />
    <span />
  </div>
);

/** Section 03 — Formal Wedding Invitation (traditional stationery) */
export function WeddingInvitation() {
  const { groom, bride, families, ceremony, venue, dateParts } = wedding;
  const texture = asset(ASSETS.invitationTexture);

  return (
    <section id="invitation" className="section invite" aria-labelledby="invite-title">
      <div className="invite__stage container">
        {/* Flat-lay props */}
        <div className="invite__envelope" aria-hidden="true">
          <span className="invite__envelope-seal">
            <Lotus />
          </span>
        </div>
        <BananaLeaf className="invite__banana" />
        <Jasmine className="invite__jasmine-garland" />

        <Reveal variant="zoom" className="invite__card" style={texture ? { '--paper': `url(${texture})` } : undefined}>
          <p className="visually-hidden" id="invite-title">
            Formal wedding invitation
          </p>
          <div className="invite__frame">
            {/* 1 · Ganesha blessing */}
            <div className="tier tier--blessing">
              <span className="invite__medallion">
                <AssetImage path={ASSETS.ganesha} alt="Lord Ganesha" className="invite__ganesha" fallback={<OmEmblem className="invite__ganesha" />} />
              </span>
              <p className="invite__blessing script">॥ {wedding.blessing} ॥</p>
              <p className="eyebrow invite__subhead">Shubha Vivaham</p>
            </div>

            <TierDivider />

            {/* 2 · Family invitation message */}
            <div className="tier tier--message">
              <p className="invite__intro script">{wedding.invitationIntro},</p>
              <div className="invite__families">
                <div className="invite__family">
                  <p className="invite__parents">{families.groom.parents}</p>
                  <p className="invite__house">
                    {families.groom.house} · {families.groom.place}
                  </p>
                </div>
                <span className="invite__and script" aria-hidden="true">
                  &amp;
                </span>
                <div className="invite__family">
                  <p className="invite__parents">{families.bride.parents}</p>
                  <p className="invite__house">
                    {families.bride.house} · {families.bride.place}
                  </p>
                </div>
              </div>
              <p className="invite__request script">{wedding.invitationRequest}</p>
            </div>

            {/* 3 · Bride & groom */}
            <div className="tier tier--names">
              <h3 className="invite__name">{groom.fullName}</h3>
              <span className="invite__amp" aria-hidden="true">
                <LotusCluster />
              </span>
              <span className="visually-hidden">and</span>
              <h3 className="invite__name">{bride.fullName}</h3>
            </div>

            {/* 4 + 5 · Date band beside the ceremony details (stacked on mobile) */}
            <div className="invite__row">
            <div className="tier tier--date">
              <div className="date-band">
                <span className="date-band__side">{dateParts.weekday}</span>
                <span className="date-band__main">
                  <span className="date-band__day">{dateParts.day}</span>
                  <span className="date-band__month">{dateParts.month}</span>
                </span>
                <span className="date-band__side">{dateParts.year}</span>
              </div>
              <p className="invite__malayalam">{wedding.malayalamDateLabel}</p>
            </div>

            {/* 5 · Ceremony details */}
            <div className="tier tier--ceremony">
              <div className="detail">
                <Nilavilakku className="detail__icon" />
                <div>
                  <p className="detail__label">Muhurtham</p>
                  <p className="detail__value">{ceremony.muhurthamTime}</p>
                </div>
              </div>
              <div className="detail">
                <LotusBloom tone="pink" className="detail__icon detail__icon--lotus" />
                <div>
                  <p className="detail__label">Nakshatram</p>
                  <p className="detail__value">{ceremony.nakshatram}</p>
                </div>
              </div>
            </div>
            </div>

            <TierDivider />

            {/* 6 + 7 · Venue beside the closing blessing (stacked on mobile) */}
            <div className="invite__row invite__row--close">
            {/* 6 · Venue */}
            <div className="tier tier--venue">
              <p className="detail__label">Venue</p>
              <p className="invite__venue">{venue.name}</p>
              <p className="invite__address">{venue.addressLines.slice(0, 2).join(', ')}</p>
              <a className="invite__directions" href="#venue">
                Venue &amp; directions ↓
              </a>
            </div>

            <div className="tier tier--close">
              <Flourish className="invite__flourish" />
              <p className="invite__closing script">Your presence and blessings are our greatest gift.</p>
              <AddToCalendar />
            </div>
            </div>
          </div>

          {/* Floral ornaments on the card */}
          <LotusBloom tone="pink" className="invite__corner invite__corner--bl" />
          <LotusBloom tone="white" className="invite__corner invite__corner--br" />
        </Reveal>
      </div>
    </section>
  );
}
