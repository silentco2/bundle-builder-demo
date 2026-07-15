import { BuilderProvider, useBuilder } from './context/BuilderContext.jsx'
import StepSection from './components/StepSection.jsx'
import ReviewPanel from './components/ReviewPanel.jsx'

function Builder() {
  const { data } = useBuilder()
  return (
    <main className="mx-auto flex max-w-[1220px] items-start gap-7 p-6 max-lg:flex-col max-sm:p-3">
      <h1 className="hidden w-full text-center text-[28px] font-bold max-lg:block">Let's get started!</h1>
      <div className="min-w-0 flex-[2.1] overflow-hidden rounded-2xl bg-white max-lg:w-full">
        {data.steps.map((step, i) => (
          <StepSection key={step.id} step={step} index={i} />
        ))}
      </div>
      <div className="w-full min-w-0 flex-1 lg:sticky lg:top-6">
        <ReviewPanel />
      </div>
    </main>
  )
}

export default function App() {
  return (
    <BuilderProvider>
      <Builder />
    </BuilderProvider>
  )
}
