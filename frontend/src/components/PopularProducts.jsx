
import { motion } from 'framer-motion'
import { ShoppingBag, Star, ArrowUpRight } from 'lucide-react'
import toast from 'react-hot-toast'

const products = [
  {
    id: 1,
    name: 'Caramel Macchiato',
    description: 'Rich espresso with silky milk and caramel.',
    price: 1250,
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700',
    tag: 'BEST SELLER',
  },
  {
    id: 2,
    name: 'Classic Cappuccino',
    description: 'A perfect balance of espresso and creamy foam.',
    price: 1100,
    rating: '4.8',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=700',
    tag: 'CUSTOMER FAVOURITE',
  },
  {
    id: 3,
    name: 'Iced Latte',
    description: 'Smooth espresso served over chilled milk.',
    price: 1350,
    rating: '4.9',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=700',
    tag: 'REFRESHING',
  },
  {
    id: 4,
    name: 'Mocha Delight',
    description: 'A delicious blend of chocolate and coffee.',
    price: 1450,
    rating: '4.7',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=700',
    tag: 'SPECIAL BLEND',
  },
]

function PopularProducts() {
  const addToCart = (product) => {
    toast.success(`${product.name} added to your cart!`)
  }

  return (
    <section className="bg-white py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[#B77945] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
            A little something special
          </p>

          <h2 className="font-serif text-4xl md:text-5xl text-[#241710]">
            Our Popular <span className="italic text-[#B77945]">Brews</span>
          </h2>

          <p className="mt-5 text-[#8B6B55] max-w-xl mx-auto leading-7">
            Carefully crafted favourites, made with love and the finest
            ingredients. Find your next coffee obsession.
          </p>
        </motion.div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden rounded-2xl bg-[#F5EBDD]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <span className="absolute top-4 left-4 bg-[#F5EBDD] text-[#70533D] text-[10px] tracking-wider font-bold px-3 py-2 rounded-full">
                  {product.tag}
                </span>

                <button
                  onClick={() => addToCart(product)}
                  aria-label={`Add ${product.name} to cart`}
                  className="absolute bottom-4 right-4 bg-white text-[#241710] p-4 rounded-full shadow-lg hover:bg-[#241710] hover:text-white transition-all duration-300"
                >
                  <ShoppingBag size={19} />
                </button>
              </div>

              {/* Product Details */}
              <div className="pt-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-serif text-xl font-semibold text-[#241710]">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-1 text-xs text-[#B77945]">
                    <Star size={13} fill="currentColor" />
                    {product.rating}
                  </div>
                </div>

                <p className="text-sm text-[#8B6B55] mt-2 leading-6">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span className="font-semibold text-[#241710]">
                    LKR {product.price.toLocaleString('en-LK')}
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-2 text-sm font-semibold text-[#B77945] hover:text-[#241710] transition-colors"
                  >
                    Add to Cart
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-14">
          <a
            href="/menu"
            className="inline-flex items-center gap-3 border border-[#241710]/30 text-[#241710] px-8 py-4 rounded-full hover:bg-[#241710] hover:text-white transition-all duration-300"
          >
            Explore Full Menu
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  )
}

export default PopularProducts
