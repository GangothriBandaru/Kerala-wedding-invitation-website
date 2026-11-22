import { useState } from 'react';
import { asset } from '../../data/assets';
import { Lotus } from '../motifs/Motifs';

/**
 * Renders an image from the Assets/ folder if it exists, otherwise a
 * tasteful placeholder that names the asset still needed.
 *
 * - `path`     asset path relative to Assets/ (see src/data/assets.js)
 * - `label`    short description shown on the placeholder
 * - `fallback` optional custom React node to render instead of the default placeholder
 */
export function AssetImage({ path, alt = '', label, className = '', fallback, priority = false, ...rest }) {
  const src = path ? asset(path) : null;
  const [loaded, setLoaded] = useState(false);

  if (!src) {
    if (fallback !== undefined) return fallback;
    return (
      <div className={`asset-ph ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined}>
        <div className="asset-ph__inner">
          <Lotus className="asset-ph__icon" />
          {label && <span className="asset-ph__label">{label}</span>}
          {path && <span className="asset-ph__path">Assets/{path}</span>}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`asset-img ${loaded ? 'is-loaded' : ''} ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={priority ? 'high' : undefined}
      onLoad={() => setLoaded(true)}
      {...rest}
    />
  );
}
