import { createContext, useContext, useMemo, useState } from 'react'
import data from '../data/products.json'

const STORAGE_KEY = 'wyze-bundle-builder'

// Seeded so the app loads exactly like the design.
const initialState = {
  openStep: 'cameras',
  plan: 'cam-unlimited',
  activeVariant: { 'cam-v4': 'white', 'cam-pan-v3': 'white', 'floodlight-v2': 'white', 'battery-cam-pro': 'white' },
  quantities: {
    'cam-v4:white': 1,
    'cam-pan-v3:white': 2,
    'motion-sensor': 2,
    'sense-hub': 1,
    'microsd-256': 2,
  },
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...initialState, ...JSON.parse(raw) } : initialState
  } catch {
    return initialState
  }
}

// A "line" is one variant (or the product itself) with qty > 0.
export const lineKey = (productId, variantId) => (variantId ? `${productId}:${variantId}` : productId)

const BuilderContext = createContext(null)

export function BuilderProvider({ children }) {
  const [state, setState] = useState(loadSaved)

  const api = useMemo(() => {
    const setQty = (productId, variantId, qty) => {
      const key = lineKey(productId, variantId)
      setState(s => ({ ...s, quantities: { ...s.quantities, [key]: Math.max(0, qty) } }))
    }
    const qtyOf = (productId, variantId) => state.quantities[lineKey(productId, variantId)] ?? 0

    // Distinct products with any quantity in a step ("N selected").
    const selectedCount = stepId => {
      if (stepId === 'plan') return state.plan ? 1 : 0
      return data.products.filter(
        p => p.step === stepId && (p.variants ?? [null]).some(v => qtyOf(p.id, v?.id) > 0),
      ).length
    }

    // Review lines: one per variant (or per product when variant-less) with qty > 0.
    const lines = []
    for (const p of data.products) {
      const productLines = (p.variants ?? [null])
        .map(v => ({ product: p, variant: v, qty: qtyOf(p.id, v?.id), image: v?.image ?? p.image, name: p.name }))
        .filter(l => l.qty > 0)
      // Disambiguate only when several variants of the same product are in the system.
      if (productLines.length > 1) productLines.forEach(l => (l.name = `${p.name} (${l.variant.label})`))
      lines.push(...productLines)
    }

    const plan = data.plans.find(pl => pl.id === state.plan) ?? null
    const cents = n => Math.round(n * 100)
    let total = 0
    let compareTotal = 0
    for (const l of lines) {
      total += cents(l.product.price) * l.qty
      compareTotal += cents(l.product.compareAt ?? l.product.price) * l.qty
    }
    if (plan) {
      total += cents(plan.price)
      compareTotal += cents(plan.compareAt ?? plan.price)
    }
    const savings = compareTotal - total

    const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state))

    return {
      ...state,
      data,
      setQty,
      qtyOf,
      selectedCount,
      lines,
      planData: plan,
      total: total / 100,
      compareTotal: compareTotal / 100,
      savings: savings / 100,
      setOpenStep: openStep => setState(s => ({ ...s, openStep })),
      setPlan: plan => setState(s => ({ ...s, plan })),
      setActiveVariant: (productId, variantId) =>
        setState(s => ({ ...s, activeVariant: { ...s.activeVariant, [productId]: variantId } })),
      save,
    }
  }, [state])

  return <BuilderContext.Provider value={api}>{children}</BuilderContext.Provider>
}

export const useBuilder = () => useContext(BuilderContext)
