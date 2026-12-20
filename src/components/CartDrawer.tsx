import { X, ShoppingBag, Minus, Plus, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../types'
export interface CartItem { product: Product; quantity: number }
interface Props { open: boolean; items: CartItem[]; onClose: () => void; onQuantity: (id: number, delta: number) => void; onRemove: (id: number) => void }
export default function CartDrawer({ open, items, onClose, onQuantity, onRemove }: Props) {
  if (!open) return null
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  return <div className="drawer-backdrop" onClick={onClose}><aside className="cart-drawer" onClick={e => e.stopPropagation()}>
    <div className="drawer-header"><h2><ShoppingBag size={20}/> Your Gift Bag</h2><button className="icon-button" onClick={onClose}><X/></button></div>
    {items.length === 0 ? <div className="empty-cart"><span>♡</span><h3>Your bag is feeling lonely</h3><p>Add a little happiness to it.</p><button className="button button-dark" onClick={onClose}>Explore gifts</button></div> :
    <><div className="cart-items">{items.map(item => <div className="cart-row" key={item.product.id}><img src={item.product.image} alt={item.product.name}/><div className="cart-row-info"><b>{item.product.name}</b><strong>₹{item.product.price.toLocaleString('en-IN')}</strong><div className="quantity"><button onClick={() => onQuantity(item.product.id,-1)}><Minus size={13}/></button><span>{item.quantity}</span><button onClick={() => onQuantity(item.product.id,1)}><Plus size={13}/></button><button className="remove-item" onClick={() => onRemove(item.product.id)}><Trash2 size={14}/></button></div></div></div>)}</div>
    <div className="cart-summary"><div><span>Subtotal</span><b>₹{total.toLocaleString('en-IN')}</b></div><small>Shipping and taxes calculated at checkout.</small><Link className="button button-dark checkout-button" to="/checkout" onClick={onClose}>Proceed to checkout</Link></div></>}
  </aside></div>
}