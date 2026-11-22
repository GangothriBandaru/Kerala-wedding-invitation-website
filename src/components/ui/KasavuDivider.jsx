import { LotusBloom } from '../motifs/Motifs';

/** Kasavu-inspired divider: gold zari bands with a lotus at the centre. */
export function KasavuDivider({ className = '' }) {
  return (
    <div className={`kasavu-divider ${className}`} role="presentation">
      <span className="kasavu-divider__band" />
      <LotusBloom tone="white" className="kasavu-divider__lotus" />
      <span className="kasavu-divider__band" />
    </div>
  );
}

/** Full-width Kasavu edge, like the border of a mundu / saree */
export function KasavuEdge({ position = 'top', className = '' }) {
  return <div className={`kasavu-edge kasavu-edge--${position} ${className}`} role="presentation" />;
}
