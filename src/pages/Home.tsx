import Hero from '../components/Hero'
import CategoryList from '../components/CategoryList'
import TrendingProducts from '../components/TrendingProducts'
import WhyGiftVerse from '../components/WhyGiftVerse'
import Newsletter from '../components/Newsletter'
import { Truck, Gem, RotateCcw, LockKeyhole } from 'lucide-react'
import type { Product } from '../types'
import { products } from '../data/products'
interface Props { onAdd: (p: Product) => void; onWishlist: (p: Product, liked: boolean) => void }
export default function Home({ onAdd, onWishlist }: Props) {
  return <><Hero/><CategoryList/><TrendingProducts products={products.slice(0, 6)} onAdd={onAdd} onWishlist={onWishlist}/><div className="benefits"><div><Truck/><span><b>FREE SHIPPING</b><small>on orders above ₹999</small></span></div><div><Gem/><span><b>PREMIUM QUALITY</b><small>cute things, good quality</small></span></div><div><RotateCcw/><span><b>EASY RETURNS</b><small>no worries, we got you</small></span></div><div><LockKeyhole/><span><b>SECURE PAYMENTS</b><small>safe & trusted checkout</small></span></div></div><WhyGiftVerse/><Newsletter/></>
}