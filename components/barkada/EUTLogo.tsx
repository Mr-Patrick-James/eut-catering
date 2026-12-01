import React from 'react'

interface EUTLogoProps {
  size?: 'sm' | 'md' | 'lg'
}

export default function EUTLogo({ size = 'md' }: EUTLogoProps) {
  const scales = { sm: 0.5, md: 0.75, lg: 1 }
  const s = scales[size]

  const w = Math.round(180 * s)
  const h = Math.round(80 * s)

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 180 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="EUT CaterEase"
    >
      {/* ── E — Yellow ── */}
      {/* outer rect stroke */}
      <rect x="2" y="2" width="44" height="52" rx="2" stroke="#FFD54F" strokeWidth="5" fill="none" />
      {/* middle bar */}
      <rect x="2" y="22" width="30" height="5" fill="#FFD54F" rx="1" />

      {/* ── U — Black (with white fill so visible on light bg) ── */}
      {/* left leg */}
      <rect x="68" y="2" width="6" height="42" rx="2" fill="#000" />
      {/* right leg */}
      <rect x="92" y="2" width="6" height="42" rx="2" fill="#000" />
      {/* bottom curve connector */}
      <rect x="68" y="38" width="30" height="6" rx="3" fill="#000" />

      {/* ── T — Red ── */}
      {/* top bar */}
      <rect x="130" y="2" width="48" height="6" rx="2" fill="#D32F2F" />
      {/* stem */}
      <rect x="150" y="2" width="8" height="52" rx="2" fill="#D32F2F" />

      {/* ── "Eat  Unwind  Tea" tagline ── */}
      <text x="4" y="72" fontFamily="Georgia, serif" fontStyle="italic" fontSize="10" fill="#FFD54F">Eat</text>
      <text x="66" y="72" fontFamily="Georgia, serif" fontStyle="italic" fontSize="10" fill="#222">Unwind</text>
      <text x="148" y="72" fontFamily="Georgia, serif" fontStyle="italic" fontSize="10" fill="#D32F2F">Tea</text>
    </svg>
  )
}
