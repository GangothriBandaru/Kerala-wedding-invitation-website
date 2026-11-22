import { Reveal } from './Reveal';
import { Flourish } from '../motifs/Motifs';

/** Consistent section header: eyebrow (with section number), title, optional intro. */
export function SectionHeading({ number, eyebrow, title, intro, align = 'center', light = false, id }) {
  return (
    <header className={`section-heading section-heading--${align} ${light ? 'section-heading--light' : ''}`}>
      <Reveal variant="fade">
        <p className="eyebrow section-heading__eyebrow">
          {number && <span className="section-heading__num">{number}</span>}
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="section-heading__title" id={id}>
          {title}
        </h2>
      </Reveal>
      <Reveal variant="fade" delay={200}>
        <Flourish className="section-heading__flourish" />
      </Reveal>
      {intro && (
        <Reveal delay={260}>
          <p className="lede section-heading__intro">{intro}</p>
        </Reveal>
      )}
    </header>
  );
}
