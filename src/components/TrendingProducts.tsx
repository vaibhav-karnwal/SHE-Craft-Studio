import { ArrowRight, Sparkles } from 'lucide-react'
import type { Product } from '../types'
import ProductCard from './ProductCard'

interface Props {
  products: Product[]
  onAdd: (product: Product) => void
  onWishlist: (product: Product, liked: boolean) => void
}

export default function TrendingProducts({ products, onAdd, onWishlist }: Props) {
  return <section className="section trending-section" id="gifts">
    <div className="section-heading"><p className="script-kicker">✧ handpicked with love ✧</p><h2><Sparkles size={17} /> VIRAL GIFT PICKS <Sparkles size={17} /></h2><p>Handpicked trending gifts that are everywhere right now 💗</p></div>
    <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} onWishlist={onWishlist} />)}</div>
    <a className="button button-pink view-all" href="#categories">View All Gifts <ArrowRight size={15} /></a>
  </section>
}