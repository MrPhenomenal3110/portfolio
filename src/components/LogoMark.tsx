export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect
        width="64"
        height="64"
        rx="14"
        className="fill-[#111110] dark:fill-[#2b2a25]"
      />
      <rect x="17" y="14" width="9" height="38" fill="#f3efe6" />
      <circle
        cx="32"
        cy="28"
        r="9.5"
        fill="none"
        stroke="#f3efe6"
        strokeWidth="9"
      />
      <circle cx="48.5" cy="46.5" r="5.5" fill="#ff4d17" />
    </svg>
  )
}
