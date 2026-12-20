import { useState, type FormEvent } from 'react'
import { Heart, Search, ShoppingBag, Menu, X } from 'lucide-react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import brandLogo from '../assets/she-craft-studio-logo.png'

interface HeaderProps { cartCount: number; wishlistCount: number; onCartClick: () => void }

export default function Header({ cartCount, wishlistCount, onCartClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()
  const links = [['Home', '/'], ['Gifts', '/gifts'], ['Categories', '/categories'], ['Best Sellers', '/best-sellers'], ['New In', '/new-in'], ['About Us', '/about']]
  const submitSearch = (e: FormEvent) => { e.preventDefault(); navigate(`/gifts?search=${encodeURIComponent(search)}`); setSearchOpen(false) }
  return <header className="site-header">
    <Link className="brand" to="/" aria-label="SHE Craft Studio home"><img className="brand-logo" src={brandLogo} alt="SHE Craft Studio — Handmade, Candles, Gifting & More" /></Link>
    <button className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
    <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
      {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
    </nav>
    <div className="header-actions">
      <button className="icon-button" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Search/></button>
      <Link className="icon-button count-wrap" to="/wishlist" aria-label="Wishlist"><Heart/>{wishlistCount > 0 && <i>{wishlistCount}</i>}</Link>
      <button className="icon-button count-wrap" aria-label="Shopping bag" onClick={onCartClick}><ShoppingBag/>{cartCount > 0 && <i>{cartCount}</i>}</button>
    </div>
    {searchOpen && <form className="search-popover" onSubmit={submitSearch}><input autoFocus value={search} onChange={e => setSearch(e.target.value)} placeholder="Search gifts..." aria-label="Search gifts"/><button type="submit">Search</button></form>}
  </header>
}