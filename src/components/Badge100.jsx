// "100% Wyze satisfaction guarantee" stamp, recreated as SVG from the design.
export default function Badge100({ size = 96 }) {
  const scallops = 24
  const r = 46
  const pts = Array.from({ length: scallops * 2 }, (_, i) => {
    const a = (i * Math.PI) / scallops
    const rad = i % 2 ? r : r - 3.5
    return `${50 + rad * Math.cos(a)},${50 + rad * Math.sin(a)}`
  }).join(' ')

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-label="100% Wyze satisfaction guarantee">
      <polygon points={pts} fill="#5d2ee0" opacity="0.9" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#fff" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
      <defs>
        <path id="b100-top" d="M50,50 m-30,0 a30,30 0 1,1 60,0" />
        <path id="b100-bottom" d="M50,50 m-30,0 a30,30 0 1,0 60,0" />
      </defs>
      <text fontSize="6" fill="#fff" opacity="0.85" fontFamily="inherit">
        <textPath href="#b100-top" startOffset="12%">Try worry-free for 30 days</textPath>
      </text>
      <text fontSize="6" fill="#fff" opacity="0.85" fontFamily="inherit">
        <textPath href="#b100-bottom" startOffset="14%">shop 30 day free trial</textPath>
      </text>
      <text x="50" y="47" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff" fontFamily="inherit">100%</text>
      <text x="50" y="57" textAnchor="middle" fontSize="8" fill="#fff" fontFamily="inherit">Wyze</text>
      <text x="50" y="65" textAnchor="middle" fontSize="7" fill="#fff" fontFamily="inherit">satisfaction</text>
      <text x="50" y="73" textAnchor="middle" fontSize="7" fill="#fff" fontFamily="inherit">guarantee</text>
    </svg>
  )
}
