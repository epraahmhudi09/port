// Hudi Tech "Slash H" mark: two stems joined by a rising slash (code + growth).
const TONES = {
  light: { stem: '#FFFFFF', slash: '#60A5FA' },
  onBlue: { stem: '#FFFFFF', slash: '#93C5FD' },
  dark: { stem: '#0A0A12', slash: '#1D4ED8' },
}

export default function Logo({ className, tone = 'light' }) {
  const colors = TONES[tone] ?? TONES.light

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect x="18" y="14" width="15" height="72" rx="3" fill={colors.stem} />
      <rect x="67" y="14" width="15" height="72" rx="3" fill={colors.stem} />
      <path d="M33 54L67 30V46L33 70Z" fill={colors.slash} />
    </svg>
  )
}
