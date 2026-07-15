// Map image keys in products.json to bundled asset URLs.
const modules = import.meta.glob('../assets/products/*.png', { eager: true, query: '?url', import: 'default' })

export const productImage = key => modules[`../assets/products/${key}.png`]
