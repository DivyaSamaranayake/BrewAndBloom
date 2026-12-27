import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'
import products from '../data/products'

const categories = [
  'All',
  'Hot Coffee',
  'Iced Coffee',
  'Special Drinks',
]



function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const { addToCart } = useCart()

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        )

  const handleAddToCart = (product) => {
      addToCart(product, 1, 'Medium')
      toast.success(`${product.name} added to your cart!`)
  }

  return (
    <div className="bg-[#F5EBDD] min-h-screen">

      {/* Menu Hero */}
      <section className="relative overflow-hidden bg-[#241710] px-6 py-24 md:py-32 text-center">

        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#B77945]/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#B77945]/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl mx-auto"
        >
          <p className="text-[#D9A56E] uppercase tracking-[0.35em] text-xs font-semibold mb-6">
            Crafted with Love
          </p>

          <h1 className="font-serif text-5xl md:text-7xl text-[#F5EBDD]">
            Our Coffee
            <span className="block italic text-[#D9A56E]">
              Menu.
            </span>
          </h1>

          <p className="text-[#C5B5A5] mt-7 leading-8 max-w-xl mx-auto">
            Every cup tells a story. Discover your favourite flavours,
            handcrafted with passion and served with love.
          </p>

          <div className="w-16 h-[2px] bg-[#B77945] mx-auto mt-9" />
        </motion.div>
      </section>

      {/* Products Section */}
      <section className="px-6 lg:px-12 py-20">

        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="text-center mb-12">
            <p className="text-[#B77945] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
              Find Your Favourite
            </p>

            <h2 className="font-serif text-3xl md:text-5xl text-[#241710]">
              A Cup for Every Mood
            </h2>

            <p className="text-[#81756A] mt-4">
              Explore our carefully crafted coffee collection.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-[#241710] text-white shadow-lg'
                    : 'bg-white text-[#5E5045] hover:bg-[#B77945] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Product Count */}
          <div className="flex justify-between items-center mb-8">
            <p className="text-sm text-[#81756A]">
              Showing {filteredProducts.length} products
            </p>

            <p className="text-xs text-[#B77945] uppercase tracking-widest">
              Made fresh for you
            </p>
          </div>

          {/* Product Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                  className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
                >

                  {/* Product Image */}
                  <div className="relative overflow-hidden h-64">

                    <Link to={`/product/${product.id}`} className="block w-full h-full">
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

                  {/* Product Details */}
                  <div className="p-5">

                    <p className="text-[#B77945] text-xs uppercase tracking-widest mb-2">
                      {product.category}
                    </p>

                    <Link to={`/product/${product.id}`}>
                       <h3 className="font-serif text-xl text-[#241710] group-hover:text-[#B77945] transition-colors cursor-pointer">
                       {product.name}
                       </h3>
                    </Link>

                    <p className="text-[#81756A] text-sm leading-6 mt-3 min-h-[48px]">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between mt-6">

                      <p className="text-[#241710] font-semibold">
                        LKR {product.price.toLocaleString('en-LK')}
                      </p>

                      <button
                        onClick={() => handleAddToCart(product)}
                        className="bg-[#241710] text-white px-4 py-3 rounded-full text-xs hover:bg-[#B77945] transition-all duration-300 hover:scale-105"
                      >
                        Add to Cart +
                      </button>

                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Bottom Banner */}
      <section className="bg-[#EADBC8] px-6 py-16 text-center">

        <p className="text-[#B77945] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
          A Little Something Special
        </p>

        <h2 className="font-serif text-3xl md:text-4xl text-[#241710]">
          Good Coffee. Good Moments.
        </h2>

        <p className="text-[#81756A] mt-4">
          Your next favourite cup is waiting for you.
        </p>

      </section>

    </div>
  )
}

export default Menu