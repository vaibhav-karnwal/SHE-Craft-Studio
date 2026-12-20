import { Heart, Star, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import type { Product } from '../types'

interface Props {
  product: Product
  onAdd: (product: Product) => void
  onWishlist: (product: Product, liked: boolean) => void
  isWishlisted?: boolean
}

export default function ProductCard({ product, onAdd, onWishlist, isWishlisted = false }: Props) {
  const [liked, setLiked] = useState(isWishlisted)
  const toggleWishlist = () => {
    const next = !liked
    setLiked(next)
    onWishlist(product, next)
  }
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
      <span className="product-tag">{product.tag}</span>
      <button className={`wishlist-button ${liked ? 'liked' : ''}`} onClick={toggleWishlist} aria-label="Toggle wishlist"><Heart size={17} fill={liked ? 'currentColor' : 'none'} /></button>
    </div>
    <div className="product-info">
      <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
      <div className="product-bottom"><strong>₹{product.price.toLocaleString('en-IN')}</strong><span><Star size={12} fill="currentColor" /> {product.rating} ({product.reviews})</span></div>
      <button className="quick-add" onClick={() => onAdd(product)}><ShoppingBag size={13}/> Add to bag</button>
    </div>
  </article>
}