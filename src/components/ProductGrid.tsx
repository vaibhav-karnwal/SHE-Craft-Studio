import type { Product } from '../types'
import ProductCard from './ProductCard'
interface Props { products: Product[]; onAdd: (p: Product) => void; onWishlist: (p: Product, liked: boolean) => void; wishlistIds?: number[] }
export default function ProductGrid({ products, onAdd, onWishlist, wishlistIds = [] }: Props) {
  if (!products.length) return <div className="empty-state"><span>♡</span><h3>No gifts found</h3><p>Try another search or browse all our lovely gifts.</p></div>
  return <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} onWishlist={onWishlist} isWishlisted={wishlistIds.includes(product.id)}/>)}</div>
}