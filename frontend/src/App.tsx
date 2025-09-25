import React from 'react'
import productsData, { Product } from './data/products'
import Navbar from './components/Navbar'
import ProductGrid from './components/ProductGrid'
import CartDrawer from './components/CartDrawer'
import ProductModal from './components/ProductModal'
import './styles/global.css'

type CartItem = { product: Product; qty: number }

export default function App() {
  const [page, setPage] = React.useState<'home' | 'men' | 'women' | 'kids' | 'cart'>('home')
  const [cart, setCart] = React.useState<CartItem[]>([])
  const [openProduct, setOpenProduct] = React.useState<Product | null>(null)

  const addToCart = (p: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === p.id)
      if (existing) return prev.map((i) => i.product.id === p.id ? { ...i, qty: i.qty + qty } : i)
      return [...prev, { product: p, qty }]
    })
  }

  const productsFor = (cat: 'men' | 'women' | 'kids') => productsData.filter((p) => p.category === cat)

  return (
    <div className="app-root">
      <Navbar onNavigate={(pg) => setPage(pg as any)} cartCount={cart.reduce((s, i) => s + i.qty, 0)} />

      <main className="container">
        {page === 'home' && (
          <section className="home-hero">
            <div className="hero-content">
              <h1>Discover premium styles — curated for every wardrobe</h1>
              <p>Shop high-quality Men, Women & Kids collections. Fast delivery, premium materials, and an elegant shopping experience.</p>

              <div className="hero-ctas">
                <button className="btn primary" onClick={() => setPage('men')}>Shop Men</button>
                <button className="btn ghost" onClick={() => setPage('women')}>Shop Women</button>
                <button className="btn ghost" onClick={() => setPage('kids')}>Shop Kids</button>
              </div>

              <div className="hero-features">
                <div className="feature">
                  <h4>Premium Quality</h4>
                  <p style={{ margin: 0, color: 'var(--muted)' }}>Carefully selected materials and trusted brands.</p>
                </div>
                <div className="feature">
                  <h4>Free & Fast Shipping</h4>
                  <p style={{ margin: 0, color: 'var(--muted)' }}>Orders over $50 ship free — quick delivery options available.</p>
                </div>
                <div className="feature">
                  <h4>Easy Returns</h4>
                  <p style={{ margin: 0, color: 'var(--muted)' }}>Hassle-free 30-day returns for all orders.</p>
                </div>
              </div>
            </div>

            <div className="hero-gallery">
              <div className="large">Hero image placeholder — insert your main banner here</div>
              <div className="tile">Men — image placeholder</div>
              <div className="tile">Women — image placeholder</div>
              <div className="tile">Kids — image placeholder</div>
            </div>
          </section>
        )}

        {page === 'men' && (
          <section>
            <h2>Men</h2>
            <ProductGrid products={productsFor('men')} onAdd={(p) => addToCart(p)} onOpen={(p) => setOpenProduct(p)} />
          </section>
        )}

        {page === 'women' && (
          <section>
            <h2>Women</h2>
            <ProductGrid products={productsFor('women')} onAdd={(p) => addToCart(p)} onOpen={(p) => setOpenProduct(p)} />
          </section>
        )}

        {page === 'kids' && (
          <section>
            <h2>Kids</h2>
            <ProductGrid products={productsFor('kids')} onAdd={(p) => addToCart(p)} onOpen={(p) => setOpenProduct(p)} />
          </section>
        )}
      </main>

      <ProductModal product={openProduct} onClose={() => setOpenProduct(null)} onAdd={(p, q) => { addToCart(p, q); setOpenProduct(null) }} />
      <CartDrawer items={cart} open={page === 'cart'} onClose={() => setPage('home')} onPlaceOrder={() => alert('Place order - integrate payment') } />

      <footer className="site-footer">
        <div className="container">
          <p>© {new Date().getFullYear()} ShopWithMe — Built with Vite + React</p>
        </div>
      </footer>
    </div>
  )
}
