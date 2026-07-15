import { useBuilder } from '../context/BuilderContext.jsx'
import ProductCard from './ProductCard.jsx'
import PlanCard from './PlanCard.jsx'
import { stepIcons, Chevron } from './icons.jsx'

export default function StepSection({ step, index }) {
  const { data, openStep, setOpenStep, selectedCount } = useBuilder()
  const open = openStep === step.id
  const count = selectedCount(step.id)
  const Icon = stepIcons[step.icon]
  const products = data.products.filter(p => p.step === step.id)
  const nextStep = data.steps[index + 1]

  return (
    <section className={open ? 'rounded-b-2xl bg-lavender pb-6' : ''}>
      <p className="border-b border-line px-6 pt-4 pb-1.5 text-[13px] font-medium tracking-[0.2em] text-ink/70 uppercase">
        Step {index + 1} of {data.steps.length}
      </p>
      <button
        type="button"
        onClick={() => setOpenStep(open ? null : step.id)}
        className="flex w-full cursor-pointer items-center gap-3 bg-transparent px-6 py-5 text-left"
        aria-expanded={open}
      >
        <Icon className="shrink-0 text-ink/80" />
        <h2 className="flex-1 text-[26px] font-bold text-ink max-sm:text-[21px]">{step.title}</h2>
        <span className="flex items-center gap-2 text-[17px] font-semibold text-brand">
          <span className={open ? '' : 'max-sm:inline hidden'}>{count} selected</span>
          <Chevron up={open} />
        </span>
      </button>

      {open && (
        <div className="px-6">
          {step.id === 'plan' ? (
            <div className="grid gap-4">
              {data.plans.map(pl => (
                <PlanCard key={pl.id} plan={pl} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 max-lg:grid-cols-1">
              {products.map((p, i) => (
                <div
                  key={p.id}
                  className={
                    products.length % 2 === 1 && i === products.length - 1
                      ? 'col-span-full mx-auto w-[calc(50%-0.5rem)] max-lg:w-full'
                      : ''
                  }
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          )}
          {nextStep && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setOpenStep(nextStep.id)}
                className="cursor-pointer rounded-lg border-2 border-brand px-6 py-2.5 text-[17px] font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                {step.next}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  )
}
