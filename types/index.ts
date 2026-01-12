export interface MenuItem {
  id: string
  name: string
  price: number
  category: string
  description?: string
  image?: string
}

export interface CartItem extends MenuItem {
  quantity: number
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  timestamp: Date
  paymentMethod?: string
}
