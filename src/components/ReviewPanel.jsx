import { useState } from 'react'
import { useBuilder } from '../context/BuilderContext.jsx'
import QtyStepper from './QtyStepper.jsx'
import Price, { fmt } from './Price.jsx'
import Badge100 from './Badge100.jsx'
import { TruckIcon, WyzeShield } from './icons.jsx'
import { productImage } from './images.js'

const GROUPS = ['Cameras', 'Sensors', 'Accessories']

function Line({ line }) {
  const { setQty } = useBuilder()
  const { product, variant, qty } = line
  return (
    <div className="flex items-center gap-2 py-2.5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
        <img src={productImage(line.image)} alt="" className="h-9 w-9 object-contain" />
      </div>
      <p className="min-w-0 flex-1 text-[15px] leading-tight font-medium text-ink">{line.name}</p>
      <QtyStepper size="sm" qty={qty} disabled={product.required} onChange={n => setQty(product.id, variant?.id, n)} />
      <div className="w-16 shrink-0">
        <Price
          compareAt={product.compareAt != null ? product.compareAt * qty : null}
          price={product.price * qty}
          compareClass="text-body/70"
          priceClass={product.price === 0 ? 'text-good' : 'text-brand'}
        />
      </div>
    </div>
  )
}

export default function ReviewPanel() {
  const { data, lines, planData, total, compareTotal, savings, save } = useBuilder()
  const [note, setNote] = useState(null)
  const flash = msg => {
    setNote(msg)
    setTimeout(() => setNote(null), 2500)
  }

  return (
    <aside className="rounded-xl border border-panel-border bg-panel p-6">
      <p className="text-[13px] font-medium tracking-[0.2em] text-ink/70 uppercase">Review</p>
      <h2 className="mt-3 text-[26px] font-bold text-ink">Your security system</h2>
      <p className="mt-1 text-[15px] leading-snug text-body">
        Review your personalized protection system designed to keep what matters most safe.
      </p>

      {GROUPS.map(group => {
        const groupLines = lines.filter(l => l.product.category === group)
        if (!groupLines.length) return null
        return (
          <div key={group} className="mt-4 border-t border-line pt-3">
            <p className="text-[13px] tracking-[0.15em] text-label uppercase">{group}</p>
            {groupLines.map(l => (
              <Line key={l.product.id + (l.variant?.id ?? '')} line={l} />
            ))}
          </div>
        )
      })}

      {planData && (
        <div className="mt-4 border-t border-line pt-3">
          <p className="text-[13px] tracking-[0.15em] text-label uppercase">Plan</p>
          <div className="flex items-center justify-between py-2.5">
            <div className="flex items-center gap-1.5">
              <WyzeShield />
              <p className="text-[17px] font-bold text-ink">
                Cam <span className="text-brand">{planData.name.replace('Cam ', '')}</span>
              </p>
            </div>
            <Price compareAt={planData.compareAt} price={planData.price} per="mo" compareClass="text-body/70" priceClass="text-brand" />
          </div>
        </div>
      )}

      <div className="mt-2 flex items-center gap-3 border-t border-line pt-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-good">
          <TruckIcon />
        </div>
        <p className="flex-1 text-[15px] font-medium text-ink">{data.shipping.label}</p>
        <Price compareAt={data.shipping.compareAt} price={data.shipping.price} compareClass="text-body/70" priceClass="text-good" />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Badge100 size={92} />
        <div className="min-w-0 flex-1 text-right">
          <span className="inline-block rounded-md bg-brand px-3 py-1 text-[14px] font-medium whitespace-nowrap text-white">
            {data.financing}
          </span>
          <div className="mt-2 flex flex-wrap items-baseline justify-end gap-x-2">
            <span className="text-[19px] text-body/80 line-through">{fmt(compareTotal)}</span>
            <span className="text-[27px] font-bold text-brand">{fmt(total)}</span>
          </div>
        </div>
      </div>

      {savings > 0 && (
        <p className="mt-2 text-center text-[15px] font-semibold text-good">
          Congrats! You're saving {fmt(savings)} on your security bundle!
        </p>
      )}

      <button
        type="button"
        onClick={() => flash('This is a prototype — checkout is not wired up.')}
        className="mt-3 w-full cursor-pointer rounded-lg bg-brand py-3 text-[18px] font-bold text-white transition-colors hover:bg-brand-dark"
      >
        Checkout
      </button>
      <div className="mt-3 text-center">
        <button
          type="button"
          onClick={() => {
            save()
            flash('Your system was saved on this device.')
          }}
          className="cursor-pointer text-[15px] font-medium text-ink underline italic"
        >
          Save my system for later
        </button>
      </div>
      {note && <p className="mt-3 text-center text-[14px] font-medium text-brand">{note}</p>}
    </aside>
  )
}
