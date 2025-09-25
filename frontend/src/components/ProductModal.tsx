import React from 'react'
import { Product } from '../data/products'

type Props = {
  product: Product | null
  onClose: () => void
  onAdd: (p: Product, qty: number) => void
}

export default function ProductModal({ product, onClose, onAdd }: Props) {
  const [qty, setQty] = React.useState(1)
  if (!product) return null
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-left">
          <div className="modal-image" style={{ backgroundImage: `url(${product.image})` }} />
        </div>
        <div className="modal-right">
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <div className="price">${product.price.toFixed(2)}</div>
          <div className="options">
            <label>Size</label>
            <select>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>
          </div>
          <div className="qty-row">
            <label>Qty</label>
            <input type="number" min={1} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn primary" onClick={() => onAdd(product, qty)}>Add to Cart</button>
            <button className="btn ghost">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  )
}
