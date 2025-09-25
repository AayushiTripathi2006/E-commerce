import React from 'react'
import { Product } from '../data/products'

type CartItem = { product: Product; qty: number }

type Props = {
  items: CartItem[]
  open: boolean
  onClose: () => void
  onPlaceOrder: () => void
}

export default function CartDrawer({ items, open, onClose, onPlaceOrder }: Props) {
  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0)
  if (!open) return null
  return (
    <div className="cart-drawer">
      <div className="cart-header">
        <h3>Cart</h3>
        <button onClick={onClose}>Close</button>
      </div>
      <div className="cart-body">
        {items.length === 0 && <div>Your cart is empty.</div>}
        {items.map((it) => (
          <div key={it.product.id} className="cart-item">
            <div className="thumb" style={{ backgroundImage: `url(${it.product.image})` }} />
            <div>
              <div>{it.product.title}</div>
              <div>${it.product.price.toFixed(2)} x {it.qty}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div>Subtotal: ${subtotal.toFixed(2)}</div>
        <button className="btn primary" onClick={onPlaceOrder}>Place Order</button>
      </div>
    </div>
  )
}
