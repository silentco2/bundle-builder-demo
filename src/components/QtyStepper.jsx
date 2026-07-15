import { MinusIcon, PlusIcon } from './icons.jsx'

// Shared by product cards (md) and review lines (sm); disabled entirely for required items.
export default function QtyStepper({ qty, onChange, disabled = false, size = 'md' }) {
  const btn =
    size === 'md'
      ? 'h-8 w-8 rounded-lg text-[13px]'
      : 'h-6 w-6 rounded-md text-[11px]'
  const base =
    'flex items-center justify-center border transition-colors select-none ' + btn

  const Button = ({ onClick, dis, children, label }) => (
    <button
      type="button"
      aria-label={label}
      disabled={dis}
      onClick={onClick}
      className={
        base +
        (dis
          ? ' border-line bg-white text-gray-300 cursor-default'
          : ' border-transparent bg-gray-100 text-ink hover:bg-gray-200 cursor-pointer')
      }
    >
      {children}
    </button>
  )

  return (
    <div className={'flex items-center ' + (size === 'md' ? 'gap-2.5' : 'gap-1.5')}>
      <Button label="Decrease quantity" dis={disabled || qty === 0} onClick={() => onChange(qty - 1)}>
        <MinusIcon />
      </Button>
      <span className={'font-semibold tabular-nums ' + (size === 'md' ? 'text-lg min-w-3.5' : 'text-sm min-w-3') + ' text-center'}>
        {qty}
      </span>
      <Button label="Increase quantity" dis={disabled} onClick={() => onChange(qty + 1)}>
        <PlusIcon />
      </Button>
    </div>
  )
}
