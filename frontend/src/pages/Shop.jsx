
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ShoppingBag, SlidersHorizontal } from 'lucide-react'
import { useCart } from '../context/CartContext'
import products from '../data/products'
import toast from 'react-hot-toast'

const categories = [
  'All Products',
  'Hot Coffee',
  'Iced Coffee',
  'Special Drinks',
]

function Shop() {
  const [activeCategory, setActiveCategory] = useState('All Products')
  const [sortOrder, setSortOrder] = useState('featured')
  const [sortOrderOpen, setSortOrderOpen] = useState(false)
  const { addToCart } = useCart()

  const filteredProducts = products
    .filter((product) =>
      activeCategory === 'All Products'
        ? true
        : product.category === activeCategory
    )
    .sort((a, b) => {
      if (sortOrder === 'low-high') return a.price - b.price
      if (sortOrder === 'high-low') return b.price - a.price
      return a.id - b.id
    })

  const handleAddToCart = (product) => {
    addToCart(product, 1, 'Medium')
    toast.success(`${product.name} added to your cart!`)
  }

  return (
    <div className="min-h-screen bg-[#F5EBDD]">

      {/* Shop Hero */}
      <section className="bg-[#241710] px-6 py-20 md:py-28 text-center relative overflow-hidden">

        <div className="absolute -top-24 -left-20 w-80 h-80 bg-[#B77945]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-20 w-80 h-80 bg-[#B77945]/10 rounded-full blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <p className="text-[#D9A56E] uppercase tracking-[0.35em] text-xs font-semibold mb-5">
            Bring Home the Goodness
          </p>

          <h1 className="font-serif text-5xl md:text-7xl text-[#F5EBDD]">
            The Coffee
            <span className="block italic text-[#D9A56E]">
              Collection.
            </span>
          </h1>

          <p className="text-[#C5B5A5] mt-7 leading-8 max-w-xl mx-auto">
            Discover your everyday favourites and explore handcrafted
            flavours made to make every moment special.
          </p>

          <div className="w-16 h-[2px] bg-[#B77945] mx-auto mt-9" />
        </motion.div>
      </section>

      {/* Shop Products */}
      <section className="px-6 lg:px-12 py-16 md:py-20">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">

            <div>
              <p className="text-[#B77945] uppercase tracking-[0.3em] text-xs font-semibold mb-3">
                Made for Coffee Lovers
              </p>

              <h2 className="font-serif text-3xl md:text-4xl text-[#241710]">
                Shop Our Collection
              </h2>

              <p className="text-[#81756A] mt-3 text-sm">
                Find something delicious for your next coffee moment.
              </p>
            </div>

            

{/* Custom Sort Dropdown */}
<div className="relative flex items-center gap-3 bg-white px-4 py-3 rounded-xl border border-[#241710]/10 shadow-sm">

  <SlidersHorizontal
    size={17}
    className="text-[#B77945] shrink-0"
  />

  <span className="text-sm text-[#81756A] whitespace-nowrap">
    Sort by
  </span>

  <div className="relative">
    <button
      type="button"
      onClick={() => setSortOrderOpen(!sortOrderOpen)}
      className="flex items-center justify-between gap-4 min-w-[175px] bg-[#F5EBDD] text-[#241710] text-sm font-medium rounded-lg px-3 py-2.5 border border-[#241710]/10 hover:border-[#B77945] transition-colors"
    >
      <span>
        {sortOrder === 'featured'
          ? 'Featured'
          : sortOrder === 'low-high'
          ? 'Price: Low to High'
          : 'Price: High to Low'}
      </span>

      <span className="text-[#B77945] text-xs">
        {sortOrderOpen ? '▲' : '▼'}
      </span>
    </button>

    {sortOrderOpen && (
      <div className="absolute right-0 top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-[#241710]/10 overflow-hidden z-30">

        {[
          { label: 'Featured', value: 'featured' },
          { label: 'Price: Low to High', value: 'low-high' },
          { label: 'Price: High to Low', value: 'high-low' },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => {
              setSortOrder(option.value)
              setSortOrderOpen(false)
            }}
            className={`w-full text-left px-4 py-3 text-sm transition-colors ${
              sortOrder === option.value
                ? 'bg-[#F5EBDD] text-[#B77945] font-semibold'
                : 'text-[#514237] hover:bg-[#F5EBDD]'
            }`}
          >
            {option.label}
          </button>
        ))}

      </div>
    )}
  </div>
</div>


          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#241710] text-white shadow-md'
                    : 'bg-white text-[#5E5045] hover:bg-[#B77945] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Count */}
          <div className="flex items-center justify-between border-b border-[#241710]/10 pb-5 mb-8">
            <p className="text-sm text-[#81756A]">
              Showing <span className="font-semibold text-[#241710]">{filteredProducts.length}</span> products
            </p>

            <Link
              to="/menu"
              className="text-sm text-[#B77945] hover:text-[#241710] transition-colors font-medium"
            >
              Explore Menu →
            </Link>
          </div>

          {/* Products Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
                >

                  {/* Product Image */}
                  <div className="relative h-64 overflow-hidden">

                    <Link
                      to={`/product/${product.id}`}
                      className="block w-full h-full"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </Link>

                    {product.tag && (
                      <span className="absolute top-4 left-4 bg-[#F5EBDD] text-[#8B5934] text-xs px-4 py-2 rounded-full font-semibold">
                        {product.tag}
                      </span>
                    )}

                  </div>

                  {/* Product Information */}
                  <div className="p-5">

                    <p className="text-[#B77945] text-xs uppercase tracking-widest mb-2">
                      {product.category}
                    </p>

                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-serif text-xl text-[#241710] group-hover:text-[#B77945] transition-colors">
                        {product.name}
                      </h3>
                    </Link>

                    <p className="text-[#81756A] text-sm leading-6 mt-3 min-h-[48px]">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between gap-2 mt-6">

                      <p className="text-[#241710] font-semibold">
                        LKR {product.price.toLocaleString('en-LK')}
                      </p>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className="flex items-center gap-2 bg-[#241710] text-white px-4 py-3 rounded-full text-xs hover:bg-[#B77945] transition-all duration-300 hover:scale-105"
                      >
                        <ShoppingBag size={15} />
                        Add to Cart
                      </button>

                    </div>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <ShoppingBag size={40} className="mx-auto text-[#B77945] mb-5" />

              <h3 className="font-serif text-2xl text-[#241710]">
                No Products Found
              </h3>

              <p className="text-[#81756A] mt-3">
                Try selecting another category.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-[#EADBC8] px-6 py-16 text-center">
        <p className="text-[#B77945] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
          Your Perfect Cup Awaits
        </p>

        <h2 className="font-serif text-3xl md:text-4xl text-[#241710]">
          Make Every Sip Special.
        </h2>

        <p className="text-[#81756A] mt-4">
          Discover your favourite coffee and enjoy the little moments.
        </p>
      </section>

    </div>
  )
}

export default Shop
