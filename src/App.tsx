import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import CartDrawer, { type CartItem } from './components/CartDrawer'
import Footer from './components/Footer'
import Home from './pages/Home'
import ListingPage from './pages/ListingPage'
import CategoriesPage from './pages/CategoriesPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrderSuccessPage from './pages/OrderSuccessPage'
import AboutPage from './pages/AboutPage'
import WishlistPage from './pages/WishlistPage'
import { products } from './data/products'
import type { Product } from './types'

function Storefront(){
 const [cart,setCart]=useState<CartItem[]>([])
 const [wishlist,setWishlist]=useState<number[]>([])
 const [cartOpen,setCartOpen]=useState(false)
 const location=useLocation()
 const addToCart=(product:Product)=>{setCart(current=>{const found=current.find(i=>i.product.id===product.id);return found?current.map(i=>i.product.id===product.id?{...i,quantity:i.quantity+1}:i):[...current,{product,quantity:1}]});setCartOpen(true)}
 const updateQuantity=(id:number,delta:number)=>setCart(current=>current.map(i=>i.product.id===id?{...i,quantity:i.quantity+delta}:i).filter(i=>i.quantity>0))
 const remove=(id:number)=>setCart(current=>current.filter(i=>i.product.id!==id))
 const toggleWishlist=(product:Product,liked:boolean)=>setWishlist(current=>liked?[...new Set([...current,product.id])]:current.filter(id=>id!==product.id))
 const cartCount=cart.reduce((s,i)=>s+i.quantity,0)
 const listingProps={products,onAdd:addToCart,onWishlist:toggleWishlist,wishlistIds:wishlist}
 return <div className="app-shell"><div className="announcement">A little love goes a long way — enjoy 10% off your first order! 💗</div><Header cartCount={cartCount} wishlistCount={wishlist.length} onCartClick={()=>setCartOpen(true)}/>
 <main key={location.pathname+location.search}>
 <Routes>
  <Route path="/" element={<Home onAdd={addToCart} onWishlist={toggleWishlist}/>}/>
  <Route path="/gifts" element={<ListingPage title="All the gifts she’ll love" subtitle="Cute, thoughtful and trending finds for every kind of girl." {...listingProps}/>}/>
  <Route path="/best-sellers" element={<ListingPage title="The most-loved gifts" subtitle="Our community favourites, all in one pretty place." {...listingProps} products={products.filter(p=>p.tag==='BESTSELLER'||p.rating>=4.8)}/>}/>
  <Route path="/new-in" element={<ListingPage title="Freshly added finds" subtitle="New little joys just landed at SHE Craft Studio." {...listingProps} products={products.filter(p=>p.tag==='NEW'||p.id>=7)}/>}/>
  <Route path="/categories" element={<CategoriesPage/>}/>
  <Route path="/product/:id" element={<ProductDetailsPage {...listingProps}/>}/>
  <Route path="/cart" element={<CartPage items={cart} onQuantity={updateQuantity} onRemove={remove}/>}/>
  <Route path="/checkout" element={<CheckoutPage items={cart} onComplete={()=>setCart([])}/>}/>
  <Route path="/order-success" element={<OrderSuccessPage/>}/>
  <Route path="/about" element={<AboutPage/>}/>
  <Route path="/wishlist" element={<WishlistPage {...listingProps}/>}/>
  <Route path="*" element={<section className="page-section empty-state"><h1>Page not found</h1><a className="button button-dark" href="/">Back to home</a></section>}/>
 </Routes></main><Footer/><CartDrawer open={cartOpen} items={cart} onClose={()=>setCartOpen(false)} onQuantity={updateQuantity} onRemove={remove}/></div>
}
export default function App(){return <BrowserRouter><Storefront/></BrowserRouter>}