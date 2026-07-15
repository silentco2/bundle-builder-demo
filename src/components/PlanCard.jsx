import { useBuilder } from '../context/BuilderContext.jsx'
import Price from './Price.jsx'
import { WyzeShield } from './icons.jsx'

// Step 2 isn't shown expanded in the design; kept in the card language of step 1.
export default function PlanCard({ plan }) {
  const { plan: selectedPlan, setPlan } = useBuilder()
  const selected = selectedPlan === plan.id

  return (
    <div
      className={
        'rounded-xl bg-white p-4 transition-colors ' +
        (selected ? 'border-2 border-brand' : 'border border-transparent')
      }
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-1.5">
            <WyzeShield />
            <h3 className="text-[19px] font-bold text-ink">
              Cam <span className="text-brand">{plan.name.replace('Cam ', '')}</span>
            </h3>
          </div>
          <p className="mt-1 text-[15px] leading-snug text-body">{plan.description}</p>
        </div>
        <Price compareAt={plan.compareAt} price={plan.price} per="mo" compareClass="text-body" priceClass="text-brand" />
      </div>
      <button
        type="button"
        onClick={() => setPlan(selected ? null : plan.id)}
        className={
          'mt-3 cursor-pointer rounded-lg border px-4 py-1.5 text-[14px] font-semibold transition-colors ' +
          (selected ? 'border-brand bg-brand text-white' : 'border-brand text-brand hover:bg-lavender')
        }
      >
        {selected ? 'Selected' : 'Select plan'}
      </button>
    </div>
  )
}
