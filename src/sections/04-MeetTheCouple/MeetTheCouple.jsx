import { useEffect, useRef, useState } from 'react';
import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { LotusBloom } from '../../components/motifs/Motifs';
import { CoconutFrond } from '../../components/motifs/Botanicals';
import './MeetTheCouple.css';

function Profile({ role, person, image, side }) {
  return (
    <Reveal variant={side} className="couple__slot">
      <article className={`profile profile--${side}`}>
        <div className="profile__media">
          <AssetImage path={image} alt={`Portrait of ${person.firstName}`} label={`${role} portrait`} />
        </div>
        <div className="profile__body">
          <p className="eyebrow profile__role">{role}</p>
          <h3 className="profile__name">{person.firstName}</h3>
          <p className="profile__family">{person.family}</p>
          <span className="profile__rule" aria-hidden="true">
            <LotusBloom tone={side === 'left' ? 'white' : 'pink'} />
          </span>
          <p className="profile__intro">{person.intro}</p>
        </div>
      </article>
    </Reveal>
  );
}

/** Section 03 — Meet the Couple: two matching cards, portraits on the outer sides */
export function MeetTheCouple() {
  /* the corner fronds fade in as the section scrolls into view, and out as it leaves */
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="couple" ref={ref} className={`section couple ${inView ? 'is-in-view' : ''}`} aria-labelledby="couple-title">
      <CoconutFrond className="couple__frond couple__frond--tl" />
      <CoconutFrond className="couple__frond couple__frond--br" />
      <div className="container">
        <SectionHeading
          id="couple-title"
          eyebrow="Meet the Couple"
          title="The Groom & The Bride"
          intro="Two souls, blessed by their families, beginning a lifetime together."
        />
        <div className="couple__cards">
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
