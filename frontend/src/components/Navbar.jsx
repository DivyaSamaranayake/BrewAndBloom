
import { ShoppingBag, Menu, Search, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Navbar() {
  const { cartCount } = useCart()
  return (
    <nav className="sticky top-0 z-50 bg-[#F5EBDD]/95 backdrop-blur-md border-b border-[#241710]/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="font-serif text-2xl font-bold text-[#241710]">
          Brew <span className="text-[#B77945]">&</span> Bloom.
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-[#514237]">
          <Link to="/" className="hover:text-[#B77945] transition-colors">
            Home
          </Link>

          <Link to="/menu" className="hover:text-[#B77945] transition-colors">
            Menu
          </Link>

          <Link to="/shop" className="hover:text-[#B77945] transition-colors">
            Shop
          </Link>

          <Link to="/about" className="hover:text-[#B77945] transition-colors">
            Our Story
          </Link>

          <Link to="/contact" className="hover:text-[#B77945] transition-colors">
            Contact
          </Link>
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-5 text-[#241710]">

          <button
            aria-label="Search"
            className="hover:text-[#B77945] transition-colors"
          >
            <Search size={20} />
          </button>

          <Link
            to="/login"
            aria-label="Account"
            className="hover:text-[#B77945] transition-colors"
          >
            <User size={20} />
          </Link>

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

          <button
            aria-label="Open menu"
            className="md:hidden"
          >
            <Menu size={22} />
          </button>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
