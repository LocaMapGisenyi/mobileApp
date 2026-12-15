import type { ReactNode } from 'react';

type IconProps = { className?: string };

function Icon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function IconArrowRight({ className }: IconProps) {
  return <Icon className={className}><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></Icon>;
}

export function IconArrowLeft({ className }: IconProps) {
  return <Icon className={className}><path d="M20 12H5" /><path d="m11 6-6 6 6 6" /></Icon>;
}

export function IconArrowDown({ className }: IconProps) {
  return <Icon className={className}><path d="M12 4v15" /><path d="m6 13 6 6 6-6" /></Icon>;
}

export function IconArrowUp({ className }: IconProps) {
  return <Icon className={className}><path d="M12 20V5" /><path d="m6 11 6-6 6 6" /></Icon>;
}

export function IconMenu({ className }: IconProps) {
  return <Icon className={className}><path d="M4 7h16M4 12h16M4 17h11" /></Icon>;
}

export function IconClose({ className }: IconProps) {
  return <Icon className={className}><path d="m6 6 12 12M18 6 6 18" /></Icon>;
}

export function IconCheck({ className }: IconProps) {
  return <Icon className={className}><path d="m5 12.5 4.5 4.5L19 7.5" /></Icon>;
}

export function IconPin({ className }: IconProps) {
  return <Icon className={className}><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.4" /></Icon>;
}

export function IconGlobe({ className }: IconProps) {
  return <Icon className={className}><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.2 3.6 5.1 3.6 8.5s-1.2 6.3-3.6 8.5c-2.4-2.2-3.6-5.1-3.6-8.5S9.6 5.7 12 3.5Z" /></Icon>;
}

export function IconHome({ className }: IconProps) {
  return <Icon className={className}><path d="M3.5 10.8 12 3.8l8.5 7" /><path d="M5.5 9.6V20h13V9.6" /><path d="M9.5 20v-5.2h5V20" /></Icon>;
}

export function IconKey({ className }: IconProps) {
  return <Icon className={className}><circle cx="8" cy="15.5" r="3.5" /><path d="m10.7 13 8-8M16 7.5l2.2 2.2M18.3 5.2l2.2 2.2" /></Icon>;
}

export function IconUserPlus({ className }: IconProps) {
  return <Icon className={className}><circle cx="10" cy="8" r="3.5" /><path d="M3.5 20c.6-3.5 3.1-5.5 6.5-5.5 1.4 0 2.7.3 3.8 1" /><path d="M18.5 14v6M15.5 17h6" /></Icon>;
}

export function IconCompass({ className }: IconProps) {
  return <Icon className={className}><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></Icon>;
}

export function IconCalendarCheck({ className }: IconProps) {
  return <Icon className={className}><rect x="4" y="5.5" width="16" height="15" rx="3" /><path d="M8 3.5v4M16 3.5v4M4 10h16" /><path d="m9 15 2 2 4-4" /></Icon>;
}

export function IconShieldCheck({ className }: IconProps) {
  return <Icon className={className}><path d="M12 3.5 19 6v5.4c0 4.5-2.8 7.6-7 9.1-4.2-1.5-7-4.6-7-9.1V6l7-2.5Z" /><path d="m8.8 12 2.2 2.2 4.3-4.4" /></Icon>;
}

export function IconChat({ className }: IconProps) {
  return <Icon className={className}><path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4.6 3.5V16H6.5A2.5 2.5 0 0 1 4 13.5v-7Z" /><path d="M8.5 9h7M8.5 12.2h4.5" /></Icon>;
}

export function IconTag({ className }: IconProps) {
  return <Icon className={className}><path d="M20 12.8 12.8 20a2 2 0 0 1-2.8 0L4 13.9V4h9.9l6.1 6a2 2 0 0 1 0 2.8Z" /><circle cx="8.5" cy="8.5" r="1.3" /></Icon>;
}

export function IconMail({ className }: IconProps) {
  return <Icon className={className}><rect x="3.5" y="5" width="17" height="14" rx="3" /><path d="m4.5 7.5 7.5 5.5 7.5-5.5" /></Icon>;
}

export function IconEye({ className }: IconProps) {
  return <Icon className={className}><path d="M2.8 12S6.3 5.8 12 5.8 21.2 12 21.2 12 17.7 18.2 12 18.2 2.8 12 2.8 12Z" /><circle cx="12" cy="12" r="3" /></Icon>;
}

export function IconEyeOff({ className }: IconProps) {
  return <Icon className={className}><path d="m4 4 16 16" /><path d="M9.9 6.2c.7-.2 1.4-.3 2.1-.3 5.7 0 9.2 6.1 9.2 6.1a17 17 0 0 1-2.7 3.4M6.4 8A16.6 16.6 0 0 0 2.8 12s3.5 6.2 9.2 6.2c1.2 0 2.3-.3 3.4-.7" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></Icon>;
}

export function IconAlert({ className }: IconProps) {
  return <Icon className={className}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.8v5M12 16.1h.01" /></Icon>;
}

export function BrandMark({ className, ringColor = '#fff' }: IconProps & { ringColor?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M24 2C13.5 2 5 10.5 5 21c0 13.4 19 25 19 25s19-11.6 19-25C43 10.5 34.5 2 24 2Z" />
      <circle cx="24" cy="21" r="7" fill="none" stroke={ringColor} strokeWidth="3" />
    </svg>
  );
}
