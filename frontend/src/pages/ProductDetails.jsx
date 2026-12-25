
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Minus, Plus, ArrowLeft, Star } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useCart } from '../context/CartContext'

const products = [
  {
    id: 1,
    name: 'Caramel Macchiato',
    description: 'Rich espresso layered with creamy steamed milk and a beautiful caramel finish. A perfect balance of sweetness and bold coffee flavour.',
    price: 1250,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=900',
  },
  {
    id: 2,
    name: 'Classic Cappuccino',
    description: 'A timeless coffee favourite made with rich espresso and silky milk foam. Smooth, comforting and beautifully balanced.',
    price: 1100,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900',
  },
  {
    id: 3,
    name: 'Vanilla Latte',
    description: 'Smooth espresso blended with creamy milk and a delicate touch of vanilla sweetness.',
    price: 1200,
    category: 'Hot Coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900',
  },
  {
    id: 4,
    name: 'Iced Caramel Latte',
    description: 'Refreshing chilled espresso combined with fresh milk, ice and delicious caramel syrup.',
    price: 1350,
    category: 'Iced Coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900',
  },
  {
    id: 5,
    name: 'Classic Iced Coffee',
    description: 'A refreshing coffee experience with chilled coffee, creamy milk and ice.',
    price: 1150,
    category: 'Iced Coffee',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900',
  },
  {
    id: 6,
    name: 'Iced Mocha',
    description: 'A delicious blend of chilled espresso, rich chocolate and creamy milk.',
    price: 1450,
    category: 'Iced Coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=900',
  },
  {
    id: 7,
    name: 'Brown Sugar Latte',
    description: 'A special coffee creation combining bold espresso, creamy milk and warm brown sugar.',
    price: 1500,
    category: 'Special Drinks',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900',
  },
  {
    id: 8,
    name: 'Chocolate Mocha',
    description: 'Rich chocolate meets freshly brewed espresso for a deliciously indulgent coffee experience.',
    price: 1450,
    category: 'Special Drinks',
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=900',
  },
]

const sizes = [
  { name: 'Small', extra: 0 },
  { name: 'Medium', extra: 200 },
  { name: 'Large', extra: 400 },
]

function ProductDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const product = products.find(
    (item) => item.id === Number(id)
  )

  const [selectedSize, setSelectedSize] = useState('Medium')
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F5EBDD] px-6 text-center">
        <h2 className="font-serif text-4xl text-[#241710]">
          Product Not Found
        </h2>
        <p className="text-[#81756A] mt-4">
          Sorry, we couldn't find this coffee.
        </p>
        <Link
          to="/menu"
          className="mt-7 bg-[#241710] text-white px-7 py-3 rounded-full"
        >
          Back to Menu
        </Link>
      </div>
    )
  }

  const currentSize = sizes.find(
    (size) => size.name === selectedSize
  )

  const totalPrice = (product.price + currentSize.extra) * quantity

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize)
    
    toast.success(`${quantity} ${product.name} added to your cart!`)
  }

  return (
    <div className="bg-[#F5EBDD] min-h-screen">

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8">
        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-sm text-[#81756A] hover:text-[#B77945] transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Menu
        </Link>
      </div>

      {/* Product Details */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 md:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[400px] md:h-[600px] object-cover"
              />
            </div>

            <div className="absolute bottom-6 left-6 bg-[#F5EBDD] px-5 py-3 rounded-full text-xs uppercase tracking-widest text-[#8B5934] font-semibold">
              Freshly Crafted
            </div>
          </motion.div>

          {/* Product Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            <p className="text-[#B77945] uppercase tracking-[0.3em] text-xs font-semibold mb-5">
              {product.category}
            </p>

            <h1 className="font-serif text-4xl md:text-6xl text-[#241710] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-6 text-[#B77945]">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={16} fill="currentColor" />
              ))}
              <span className="text-sm text-[#81756A] ml-2">
                Customer favourite
              </span>
            </div>

            <p className="text-[#81756A] leading-8 mt-7">
              {product.description}
            </p>

            <div className="border-t border-[#241710]/10 my-8" />

            {/* Price */}
            <div>
              <p className="text-xs uppercase tracking-widest text-[#81756A]">
                Price
              </p>

              <p className="font-serif text-3xl text-[#241710] mt-2">
                LKR {totalPrice.toLocaleString('en-LK')}
              </p>

              <p className="text-xs text-[#81756A] mt-2">
                Includes selected size and quantity.
              </p>
            </div>

            {/* Size Selection */}
            <div className="mt-9">
              <p className="text-sm font-semibold text-[#241710] mb-4">
                Choose Your Size
              </p>

              <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size.name}
                    onClick={() => setSelectedSize(size.name)}
                    className={`px-6 py-3 rounded-full border text-sm transition-all ${
                      selectedSize === size.name
                        ? 'bg-[#241710] text-white border-[#241710]'
                        : 'border-[#241710]/20 text-[#514237] hover:border-[#B77945]'
                    }`}
                  >
                    {size.name}
                    {size.extra > 0 && (
                      <span className="ml-1 text-xs">
                        (+{size.extra})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-8">
              <p className="text-sm font-semibold text-[#241710] mb-4">
                Quantity
              </p>

              <div className="inline-flex items-center border border-[#241710]/20 rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity((previous) => Math.max(1, previous - 1))}
                  className="px-5 py-3 hover:bg-[#EADBC8] transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>

                <span className="px-5 text-[#241710] font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((previous) => previous + 1)}
                  className="px-5 py-3 hover:bg-[#EADBC8] transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full mt-9 bg-[#241710] text-white py-5 rounded-full flex items-center justify-center gap-3 hover:bg-[#B77945] transition-all duration-300 hover:shadow-lg"
            >
              <ShoppingBag size={19} />
              Add to Cart — LKR {totalPrice.toLocaleString('en-LK')}
            </button>

            <p className="text-center text-xs text-[#81756A] mt-5">
              Crafted fresh with love, just for you.
            </p>

          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default ProductDetails
