import { wedding } from '../../data/wedding';
import { ASSETS } from '../../data/assets';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/ui/Reveal';
import { AssetImage } from '../../components/ui/AssetImage';
import { Nilavilakku, BananaLeaf, LotusBloom } from '../../components/motifs/Motifs';
import { Kuruthola } from '../../components/motifs/Botanicals';
import './CeremonyDetails.css';

/** Section 07 — Wedding Ceremony Details */
export function CeremonyDetails() {
  const { ceremony } = wedding;
  const facts = [
    { label: 'Nakshatram', value: ceremony.nakshatram },
    { label: 'Guest arrival', value: ceremony.arrival },
    { label: 'Wedding sadya', value: ceremony.sadya },
    { label: 'Dress code', value: ceremony.dressCode },
  ];

  return (
    <section id="ceremony" className="section ceremony" aria-labelledby="ceremony-title">
      <Kuruthola className="ceremony__festoon" count={30} />
      <BananaLeaf className="ceremony__leaf ceremony__leaf--l" />
      <BananaLeaf className="ceremony__leaf ceremony__leaf--r" flip />

      <div className="container">
        <SectionHeading
          id="ceremony-title"
          number="07"
          eyebrow="Wedding Ceremony Details"
          title="The Muhurtham"
          intro="The sacred moments of the day, performed in the light of the nilavilakku."
        />

        <div className="ceremony__top">
          {/* Mandapam frame */}
          <Reveal variant="left" className="mandapam">
            <div className="mandapam__canopy" aria-hidden="true" />
            <span className="mandapam__pillar mandapam__pillar--l" aria-hidden="true" />
            <span className="mandapam__pillar mandapam__pillar--r" aria-hidden="true" />
            <div className="mandapam__inner">
              <div className="mandapam__lamps" aria-hidden="true">
                <Nilavilakku className="mandapam__lamp" />
              </div>
              <p className="eyebrow">Auspicious time</p>
              <p className="mandapam__time">{ceremony.muhurthamTime}</p>
              <p className="mandapam__date">{wedding.dateLabel}</p>
              <dl className="mandapam__facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal variant="right" className="ceremony__media">
            <div className="ceremony__frame">
              <AssetImage path={ASSETS.ceremonyMandapam} alt="The wedding mandapam" label="Kerala wedding mandapam — artwork or photo" />
            </div>
            <BananaLeaf className="ceremony__media-leaf" />
            <LotusBloom tone="pink" className="ceremony__media-lotus" />
          </Reveal>
        </div>

        <Reveal as="h3" className="ceremony__subhead">
          Rituals of the day
        </Reveal>
        <ol className="rituals">
          {ceremony.rituals.map((r, i) => (
            <Reveal as="li" key={r.name} delay={80} variant={i % 2 ? 'right' : 'left'} className="ritual">
              <span className="ritual__node" aria-hidden="true">
                <LotusBloom tone={i % 2 ? 'pink' : 'white'} />
              </span>
              <div className="ritual__card">
                <span className="ritual__num">{String(i + 1).padStart(2, '0')}</span>
                <h4 className="ritual__name">{r.name}</h4>
                <p className="ritual__text">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
