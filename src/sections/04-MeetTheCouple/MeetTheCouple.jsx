import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { Jasmine, LotusBloom } from '../../components/motifs/Motifs';
import { CoconutFrond } from '../../components/motifs/Botanicals';
import './MeetTheCouple.css';

function Profile({ role, person, image, side }) {
  return (
    <article className={`profile profile--${side}`}>
      <Reveal variant={side === 'left' ? 'left' : 'right'} className="profile__media">
        <div className="profile__backdrop" aria-hidden="true" />
        <div className="profile__arch">
          <AssetImage path={image} alt={`Portrait of ${person.firstName}`} label={`${role} — portrait or 3D illustration`} />
        </div>
        <Jasmine className="profile__jasmine" />
        <LotusBloom tone={side === 'left' ? 'white' : 'pink'} className="profile__lotus" />
      </Reveal>
      <Reveal delay={150} className="profile__body">
        <p className="eyebrow">{role}</p>
        <h3 className="profile__name">{person.fullName}</h3>
        <p className="profile__bio">{person.bio}</p>
        <dl className="profile__facts">
          <div>
            <dt>Parents</dt>
            <dd>{person.parents}</dd>
          </div>
          <div>
            <dt>Hometown</dt>
            <dd>{person.hometown}</dd>
          </div>
          <div>
            <dt>Profession</dt>
            <dd>{person.profession}</dd>
          </div>
        </dl>
      </Reveal>
    </article>
  );
}

/** Section 04 — Meet the Couple */
export function MeetTheCouple() {
  return (
    <section id="couple" className="section couple" aria-labelledby="couple-title">
      <CoconutFrond className="couple__frond couple__frond--tl" />
      <CoconutFrond className="couple__frond couple__frond--br" />
      <div className="container">
        <SectionHeading
          id="couple-title"
          number="04"
          eyebrow="Meet the Couple"
          title="The Bride & The Groom"
          intro="Two souls, blessed by their families, beginning a lifetime together."
        />
        <div className="couple__stack">
          <Profile role="The Groom" person={wedding.groom} image={ASSETS.groomPortrait} side="left" />
          <span className="couple__amp" aria-hidden="true">
            &amp;
          </span>
          <Profile role="The Bride" person={wedding.bride} image={ASSETS.bridePortrait} side="right" />
        </div>
      </div>
    </section>
  );
}
