export const fmt = n => '$' + n.toFixed(2)

// Compare-at price struck through above/next to the active price.
export default function Price({ compareAt, price, freeLabel = 'FREE', per, align = 'right', compareClass = 'text-sale', priceClass = 'text-ink' }) {
  const suffix = per ? <span className="font-normal">/{per}</span> : null
  return (
    <div className={'leading-snug ' + (align === 'right' ? 'text-right' : '')}>
      {compareAt != null && (
        <div className={'line-through text-[15px] ' + compareClass}>
          {fmt(compareAt)}
          {suffix}
        </div>
      )}
      <div className={'text-[17px] font-semibold ' + priceClass}>
        {price === 0 ? freeLabel : fmt(price)}
        {price !== 0 && suffix}
      </div>
    </div>
  )
}
