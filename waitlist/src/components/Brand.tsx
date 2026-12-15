import { BrandMark } from './Icons';

type Props = {
  href?: string;
  ariaLabel: string;
  className?: string;
  tagline?: string;
};

export function Brand({ href = '#top', ariaLabel, className = '', tagline }: Props) {
  return (
    <a className={`brand ${className}`.trim()} href={href} aria-label={ariaLabel}>
      <BrandMark className="brand__mark" />
      <span className="brand__text">
        <span className="brand__name">LocaMap<span className="brand__dot">.</span></span>
        {tagline && <span className="brand__tagline">{tagline}</span>}
      </span>
    </a>
  );
}
