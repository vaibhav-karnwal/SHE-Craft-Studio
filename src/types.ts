export interface Product {
  id: number
  name: string
  category: string
  price: number
  rating: number
  reviews: number
  tag: string
  image: string
  description: string
  oldPrice?: number
  details: string[]
}