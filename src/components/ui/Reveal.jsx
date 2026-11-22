import { useInView } from '../../hooks/useInView';

/**
 * Fades/slides its children in when scrolled into view.
 * variant: 'up' (default) | 'fade' | 'zoom' | 'left' | 'right'
 */
export function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView();
  const cls = ['reveal', variant !== 'up' && `reveal--${variant}`, inView && 'is-visible', className]
    .filter(Boolean)
    .join(' ');
  return (
    <Tag ref={ref} className={cls} style={{ '--reveal-delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
