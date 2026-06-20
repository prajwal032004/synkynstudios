import { ArrowIcon, PlayIcon, EnvelopeIcon } from './Icons';

const iconMap = {
  arrow: ArrowIcon,
  play: PlayIcon,
  envelope: EnvelopeIcon,
};

/**
 * Shared CTA. Renders an <a> when `href` is given, otherwise a <button>.
 * Styling uses the global `.btn` / `.btn-ghost` classes so it stays consistent
 * everywhere. Icons can lead or trail the label.
 *
 * @param {object}   props
 * @param {string}   [props.href]
 * @param {'solid'|'ghost'} [props.variant]
 * @param {'arrow'|'play'|'envelope'} [props.icon]
 * @param {'leading'|'trailing'} [props.iconPosition]
 */
export function Button({
  href,
  variant = 'solid',
  icon,
  iconPosition = 'trailing',
  children,
  className = '',
  ...rest
}) {
  const Icon = icon ? iconMap[icon] : null;
  const cls =
    (variant === 'ghost' ? 'btn-ghost' : 'btn') +
    (className ? ` ${className}` : '');

  const content = (
    <>
      {Icon && iconPosition === 'leading' ? <Icon /> : null}
      <span>{children}</span>
      {Icon && iconPosition === 'trailing' ? <Icon /> : null}
    </>
  );

  if (href) {
    // Open external links safely; internal hashes behave normally.
    const external = /^https?:\/\//.test(href);
    const externalProps = external
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {};
    return (
      <a className={cls} href={href} {...externalProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...rest}>
      {content}
    </button>
  );
}
