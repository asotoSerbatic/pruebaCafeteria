import { Product } from '../types'

const CATALOG_KEY = 'cafeteria:catalog:v1'
const ORDERS_KEY = 'cafeteria:orders:v1'

const defaultProducts: Product[] = [
  { id: 'p-coffee-solo', name: 'Café solo', category: 'bebida', hasCaffeineOption: true },
  { id: 'p-coffee-leche', name: 'Café con leche', category: 'bebida', hasMilk: true, hasCaffeineOption: true },
  { id: 'p-tostada-tomate', name: 'Tostada con tomate', category: 'comida' },
  { id: 'p-tostada-jamon', name: 'Tostada con tomate y jamón', category: 'comida' },
  { id: 'p-cerveza', name: 'Cerveza', category: 'bebida' },
  { id: 'p-refresco', name: 'Refresco', category: 'bebida', canHaveIce: true },
]

export function loadCatalog(): Product[] {
  try {
    const rawCatalog = localStorage.getItem(CATALOG_KEY)
    if (!rawCatalog) return defaultProducts
    return JSON.parse(rawCatalog) as Product[]
  } catch (e) {
    console.error('Failed to load catalog', e)
    return defaultProducts
  }
}

export function saveCatalog(products: Product[]) {
  try {
    localStorage.setItem(CATALOG_KEY, JSON.stringify(products))
  } catch (e) {
    console.error('Failed to save catalog', e)
  }
}

// Orders persistence
import type { Order } from '../types'

export function loadOrders(): Order[] {
  try {
    const rawOrders = localStorage.getItem(ORDERS_KEY)
    if (!rawOrders) return []
    return JSON.parse(rawOrders) as Order[]
  } catch (e) {
    console.error('Failed to load orders', e)
    return []
  }
}

export function saveOrders(orders: Order[]) {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  } catch (e) {
    console.error('Failed to save orders', e)
  }
}
