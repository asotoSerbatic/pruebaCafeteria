export type Category = 'bebida' | 'comida'

export type Product = {
  id: string
  name: string
  category: Category
  // flags indicating which options are relevant for this product
  hasMilk?: boolean        // show milk choice (normal/vegetal/sin lactosa)
  hasCaffeineOption?: boolean // show decaf/regular selection
  canHaveIce?: boolean     // allow ice option
  // For comida items: whether the product can be ordered with a temperature preference
  canHaveTemperature?: boolean
}

// Order types
export type MilkOption = 'normal' | 'sin-lactosa' | 'vegetal'
export type CaffeineOption = 'regular' | 'descafeinado'

export type OrderItem = {
  id: string // uuid
  productId: string
  name: string
  quantity: number
  milk?: MilkOption
  caffeine?: CaffeineOption
  ice?: boolean
  // For comida items, temperature preference
  temperature?: 'caliente' | 'frio'
}

export type Order = {
  id: string
  createdAt: string
  items: OrderItem[]
}
