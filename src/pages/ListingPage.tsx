import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal } from 'lucide-react'
import type { Product } from '../types'
import ProductGrid from '../components/ProductGrid'
interface Props { title: string; subtitle: string; products: Product[]; onAdd: (p: Product) => void; onWishlist: (p: Product, liked: boolean) => void; wishlistIds: number[] }
export default function ListingPage({ title, subtitle, products, onAdd, onWishlist, wishlistIds }: Props) {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All Gifts'
  const search = params.get('search') || ''
  const filtered = useMemo(() => products.filter(p => (category === 'All Gifts' || p.category === category) && `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase())), [products, category, search])
  return <section className="page-section"><div className="page-hero"><p className="script-kicker">♡ thoughtfully picked for you ♡</p><h1>{title}</h1><p>{subtitle}</p></div>
    <div className="listing-toolbar"><span>{filtered.length} lovely finds</span><label><SlidersHorizontal size={15}/><select value={category} onChange={e => { params.set('category', e.target.value); setParams(params) }}><option>All Gifts</option>{['For Her','Bestie Gifts','Birthday','Anniversary','Personalized','Self Care'].map(c=><option key={c}>{c}</option>)}</select></label></div>
    <ProductGrid products={filtered} onAdd={onAdd} onWishlist={onWishlist} wishlistIds={wishlistIds}/>
  </section>
}