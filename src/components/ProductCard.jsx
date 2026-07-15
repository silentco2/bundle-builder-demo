import { useBuilder } from '../context/BuilderContext.jsx'
import QtyStepper from './QtyStepper.jsx'
import Price from './Price.jsx'
import { productImage } from './images.js'

export default function ProductCard({ product }) {
  const { qtyOf, setQty, activeVariant, setActiveVariant } = useBuilder()
  const variants = product.variants ?? null
  const active = variants ? (activeVariant[product.id] ?? variants[0].id) : null
  const activeData = variants?.find(v => v.id === active) ?? variants?.[0]
  const qty = qtyOf(product.id, active)
  const selected = (variants ?? [null]).some(v => qtyOf(product.id, v?.id) > 0)

  return (
    <div
      className={
        'relative rounded-xl bg-white p-4 pt-5 transition-colors ' +
        (selected ? 'border-2 border-brand' : 'border border-transparent')
      }
    >
      {product.badge && (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-brand px-3 py-1 text-[13px] font-semibold text-white">
          {product.badge}
        </span>
      )}
      <div className="flex gap-4">
        <div className="flex w-[27%] max-w-28 shrink-0 items-center justify-center">
          <img
            src={productImage(activeData?.image ?? product.image)}
            alt={product.name}
            className={'w-full object-contain ' + (product.badge ? 'mt-6' : '')}
          />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[19px] font-bold text-ink">{product.name}</h3>
          <p className="mt-1 text-[15px] leading-snug text-body">
            {product.description}{' '}
            <a href="#" onClick={e => e.preventDefault()} className="font-semibold text-brand underline whitespace-nowrap">
              Learn More
            </a>
          </p>

          {variants && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {variants.map(v => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveVariant(product.id, v.id)}
                  className={
                    'flex cursor-pointer items-center gap-1 rounded-md border px-1.5 py-1 text-[13px] font-medium text-ink transition-colors ' +
                    (v.id === active ? 'border-chip bg-chip/10' : 'border-line hover:border-gray-300')
                  }
                >
                  <img src={productImage(v.image)} alt="" className="h-[18px] w-[18px] object-contain" />
                  {v.label}
                </button>
              ))}
            </div>
          )}

          <div className="mt-4 flex items-end justify-between gap-2">
            <QtyStepper qty={qty} onChange={n => setQty(product.id, active, n)} disabled={product.required} />
            <Price compareAt={product.compareAt} price={product.price} priceClass="text-ink" />
          </div>
        </div>
      </div>
    </div>
  )
}
