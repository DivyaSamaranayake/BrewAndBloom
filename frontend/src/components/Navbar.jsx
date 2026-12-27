
import { ShoppingBag, Menu, Search, User, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import products from '../data/products'

function Navbar() {
  const { cartCount } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Shop', path: '/menu' },
    { name: 'Our Story', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.category} ${product.description}`
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  )

  const closeSearch = () => {
    setSearchOpen(false)
    setSearchQuery('')
  }

  return (
    <nav className="sticky top-0 z-50 relative bg-[#F5EBDD]/95 backdrop-blur-md border-b border-[#241710]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            setMobileMenuOpen(false)
            closeSearch()
          }}
          className="font-serif text-2xl font-bold text-[#241710]"
        >
          Brew <span className="text-[#B77945]">&</span> Bloom.
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-[#514237]">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="hover:text-[#B77945] transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-5 text-[#241710]">

          {/* Search Button */}
          <button
            onClick={() => {
              setSearchOpen(!searchOpen)
              setMobileMenuOpen(false)
            }}
            aria-label="Search products"
            className="hover:text-[#B77945] transition-colors"
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>

          {/* Account */}
          <Link
            to="/login"
            aria-label="Account"
            className="hover:text-[#B77945] transition-colors"
          >
            <User size={20} />
          </Link>

          {/* Shopping Cart */}
          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative hover:text-[#B77945] transition-colors"
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-[#B77945] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen)
              setSearchOpen(false)
            }}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden hover:text-[#B77945] transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Search Dropdown */}
      {searchOpen && (
        <div className="absolute top-full left-0 right-0 md:left-auto md:right-12 md:w-[420px] bg-white shadow-xl border border-[#241710]/10 rounded-b-2xl p-5 z-50">

          <p className="text-[#B77945] uppercase tracking-widest text-xs font-semibold mb-3">
            Find Your Favourite
          </p>

          <div className="flex items-center gap-3 border border-[#241710]/20 rounded-xl px-4 py-3">
            <Search size={18} className="text-[#B77945] shrink-0" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee..."
              autoFocus
              className="w-full outline-none text-sm text-[#241710] placeholder:text-[#A69A8E]"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#B77945] hover:text-[#241710]"
              >
                Clear
              </button>
            )}
          </div>

          {/* Search Results */}
          <div className="mt-4 max-h-80 overflow-y-auto">

            {!searchQuery.trim() ? (
              <p className="text-sm text-[#81756A] py-4 text-center">
                Start typing to search our coffee collection.
              </p>
            ) : filteredProducts.length > 0 ? (
              <div className="space-y-2">
                <p className="text-xs text-[#81756A] mb-3">
                  {filteredProducts.length} product(s) found
                </p>

                {filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={closeSearch}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#F5EBDD] transition-colors"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-14 rounded-lg object-cover"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-[#241710]">
                        {product.name}
                      </h4>

                      <p className="text-xs text-[#81756A] mt-1">
                        {product.category}
                      </p>
                    </div>

                    <span className="text-sm font-semibold text-[#B77945] whitespace-nowrap">
                      LKR {product.price.toLocaleString('en-LK')}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-[#241710] font-medium">
                  No products found.
                </p>
                <p className="text-sm text-[#81756A] mt-2">
                  Try another coffee name or category.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F5EBDD] border-t border-[#241710]/10 shadow-lg">
          <div className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="py-4 text-[#514237] font-medium text-base border-b border-[#241710]/10 hover:text-[#B77945] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
