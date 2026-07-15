// Line icons redrawn from the Figma design (viewers can't export; recreated by eye).
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const CameraIcon = props => (
  <svg viewBox="0 0 24 24" width="26" height="26" {...stroke} {...props}>
    <rect x="6" y="3.5" width="12" height="14" rx="3.5" />
    <circle cx="12" cy="10" r="3" />
    <circle cx="12" cy="10" r="0.4" fill="currentColor" />
    <path d="M9 20.5h6" />
  </svg>
)

export const ShieldIcon = props => (
  <svg viewBox="0 0 24 24" width="26" height="26" {...stroke} {...props}>
    <path d="M12 3.5c2.6 1.3 5 1.9 7 2v7c0 4-3.1 6.9-7 8.5-3.9-1.6-7-4.5-7-8.5v-7c2-.1 4.4-.7 7-2z" />
  </svg>
)

export const SensorIcon = props => (
  <svg viewBox="0 0 24 24" width="26" height="26" {...stroke} {...props}>
    <rect x="8" y="3.5" width="8" height="6" rx="2" />
    <path d="M10.5 6.5h.01M13.5 6.5h.01" />
    <path d="M6.5 13.5a7.5 7.5 0 0 0 11 0" />
    <path d="M4.5 16.5a10.5 10.5 0 0 0 15 0" />
    <path d="M8.5 20.5h7" />
  </svg>
)

export const BuildingIcon = props => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" {...props}>
    {[0, 1, 2, 3].map(r =>
      [0, 1, 2].map(c => <circle key={`${r}${c}`} cx={7 + c * 5} cy={5 + r * 4.7} r="1.5" />),
    )}
  </svg>
)

export const Chevron = ({ up, ...props }) => (
  <svg viewBox="0 0 12 8" width="12" height="8" fill="currentColor" style={up ? { transform: 'rotate(180deg)' } : undefined} {...props}>
    <path d="M1.3 0.8 6 6.2 10.7 0.8c0.5-0.6 0.1-0.8-0.4-0.8H1.7C1.2 0 0.8 0.2 1.3 0.8z" />
  </svg>
)

export const TruckIcon = props => (
  <svg viewBox="0 0 32 32" width="30" height="30" {...stroke} strokeWidth="1.8" {...props}>
    <path d="M4 8.5h13v13H8" />
    <path d="M17 12.5h6l4 4.5v4.5h-3" />
    <circle cx="11.5" cy="22.5" r="2.3" />
    <circle cx="21.5" cy="22.5" r="2.3" />
    <path d="M2.5 12h5M1.5 15.5h5" />
  </svg>
)

export const WyzeShield = props => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...props}>
    <path
      d="M12 2.5c2.8 1.4 5.4 2 7.5 2.1v7.4c0 4.3-3.3 7.4-7.5 9.1-4.2-1.7-7.5-4.8-7.5-9.1V4.6c2.1-.1 4.7-.7 7.5-2.1z"
      fill="none" stroke="#5d2ee0" strokeWidth="1.5"
    />
    <text x="12" y="13.5" textAnchor="middle" fontSize="5.2" fontWeight="700" fill="#5d2ee0" fontFamily="inherit">
      wyze
    </text>
  </svg>
)

export const MinusIcon = props => (
  <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
    <path d="M1.5 6h9" />
  </svg>
)

export const PlusIcon = props => (
  <svg viewBox="0 0 12 12" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
    <path d="M1.5 6h9M6 1.5v9" />
  </svg>
)

export const stepIcons = { camera: CameraIcon, shield: ShieldIcon, sensor: SensorIcon, building: BuildingIcon }
