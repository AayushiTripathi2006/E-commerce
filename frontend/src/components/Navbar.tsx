import React from 'react'

type Props = {
  onNavigate: (page: string) => void
  cartCount: number
}

export default function Navbar({ onNavigate, cartCount }: Props) {
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [searchTerm, setSearchTerm] = React.useState('')

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      // Replace with real search handling later
      setSearchOpen(false)
    }
  }

  return (
    <header className="site-header">
      <div className="container nav-row">
        <div className="nav-left">
          <h2 className="logo" onClick={() => onNavigate('home')} role="button">ShopWithMe</h2>
        </div>

        <div className="nav-center">
          <nav className="nav">
            <a onClick={() => onNavigate('home')}>Home</a>
            <a onClick={() => onNavigate('men')}>Men</a>
            <a onClick={() => onNavigate('women')}>Women</a>
            <a onClick={() => onNavigate('kids')}>Kids</a>
          </nav>
        </div>

        <div className="nav-right">
          {searchOpen ? (
            <div className="search-wrap">
              <input
                className="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleSearchKey}
                onBlur={() => setSearchOpen(false)}
                autoFocus
                placeholder="Search products..."
                aria-label="Search products"
              />
            </div>
          ) : (
            <button className="search-btn" onClick={() => setSearchOpen(true)} aria-label="Open search" title="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M21 21l-4.35-4.35" stroke="#05365b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="11" cy="11" r="6" stroke="#05365b" strokeWidth="1.6" />
              </svg>
            </button>
          )}

          <button className="cart-btn" onClick={() => onNavigate('cart')} aria-label="Cart" title="Cart">
            <img src="/cart_icon-removebg-preview.png" alt="Cart" className="cart-img" />
            {cartCount > 0 && <span className="cart-badge" aria-hidden>{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}
