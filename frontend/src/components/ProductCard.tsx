import React from 'react'
import { Product } from '../data/products'

type Props = {
  product: Product
  onAdd: (p: Product) => void
  onOpen: (p: Product) => void
}

export default function ProductCard({ product, onAdd, onOpen }: Props) {
  return (
    <div className="product-card" onClick={() => onOpen(product)}>
      <div className="product-image" style={{ backgroundImage: `url(${product.image})` }} />
      <div className="product-body">
        <div>
          <div className="product-title">{product.title}</div>
          <div className="product-price">${product.price.toFixed(2)}</div>
        </div>
        <button className="btn primary" onClick={(e) => { e.stopPropagation(); onAdd(product); }}>Add to Cart</button>
      </div>
    </div>
  )
}
