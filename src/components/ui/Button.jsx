import { forwardRef } from 'react';

/** Button / link with shared styling. Renders <a> when `href` is given. */
export const Button = forwardRef(function Button(
  { href, variant = 'primary', size = 'md', className = '', children, icon, ...rest },
  ref,
) {
  const cls = `btn btn--${variant} btn--${size} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="btn__icon" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );
  if (href) {
    const external = /^https?:/.test(href);
    return (
      <a
        ref={ref}
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type="button" className={cls} {...rest}>
      {content}
    </button>
  );
});
