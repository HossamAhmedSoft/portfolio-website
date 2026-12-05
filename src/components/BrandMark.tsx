interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = "" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 72 72"
      width="40"
      height="40"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`obs-brand-mark shrink-0 ${className}`}
    >
      <rect x="1" y="1" width="70" height="70" rx="15" fill="currentColor" />
      <g stroke="var(--bg-primary, #08090d)" strokeWidth="5.5" strokeLinejoin="round">
        <path d="M14 20v32m0-16h16m0-16v32" />
        <path d="m37 52 11-32 11 32M41 41h14" />
      </g>
    </svg>
  );
}
