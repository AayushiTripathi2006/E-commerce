import React from 'react'
import ProductCard from './ProductCard'
import { Product } from '../data/products'

type Props = {
  products: Product[]
  onAdd: (p: Product) => void
  onOpen: (p: Product) => void
}

export default function ProductGrid({ products, onAdd, onOpen }: Props) {
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} onOpen={onOpen} />
      ))}
    </div>
  )
}
