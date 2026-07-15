// Sanity check: the seeded system must reproduce the design's review-panel math.
import { readFileSync } from 'node:fs'
import assert from 'node:assert'

const data = JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url)))
const seed = { 'cam-v4': 1, 'cam-pan-v3': 2, 'motion-sensor': 2, 'sense-hub': 1, 'microsd-256': 2 }

const cents = n => Math.round(n * 100)
let total = 0
let compare = 0
for (const [id, qty] of Object.entries(seed)) {
  const p = data.products.find(x => x.id === id)
  total += cents(p.price) * qty
  compare += cents(p.compareAt ?? p.price) * qty
}
const plan = data.plans[0]
total += cents(plan.price)
compare += cents(plan.compareAt)

assert.equal(total, 18789, `total should be $187.89, got ${total / 100}`)
assert.equal(compare, 23881, `compare-at should be $238.81, got ${compare / 100}`)
assert.equal(compare - total, 5092, 'savings should be $50.92')
console.log('data-check ok: total $187.89, compare $238.81, savings $50.92')
