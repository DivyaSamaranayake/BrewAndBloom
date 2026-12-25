
import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'

function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useCart()

  return (
    <div className="min-h-screen bg-[#F5EBDD]">

      {/* Page Heading */}
      <section className="bg-[#241710] px-6 py-16 text-center">
        <p className="text-[#D9A56E] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
          Your Selection
        </p>

        <h1 className="font-serif text-4xl md:text-5xl text-[#F5EBDD]">
          Your Shopping Cart.
        </h1>

        <p className="text-[#C5B5A5] mt-4">
          Good coffee is just a few steps away.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16">

        <Link
          to="/menu"
          className="inline-flex items-center gap-2 text-sm text-[#81756A] hover:text-[#B77945] transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          Continue Shopping
        </Link>

        {cartItems.length === 0 ? (

          /* Empty Cart */
          <div className="text-center py-20">

            <div className="w-24 h-24 rounded-full bg-[#EADBC8] flex items-center justify-center mx-auto mb-7">
              <ShoppingBag size={38} className="text-[#B77945]" />
            </div>

            <h2 className="font-serif text-3xl text-[#241710]">
              Your Cart is Empty
            </h2>

            <p className="text-[#81756A] mt-4">
              Looks like you haven't discovered your favourite coffee yet.
            </p>

            <Link
              to="/menu"
              className="inline-block mt-8 bg-[#241710] text-white px-8 py-4 rounded-full hover:bg-[#B77945] transition-colors"
            >
              Explore Our Menu
            </Link>

          </div>

        ) : (

          /* Cart Content */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Cart Items */}
            <div className="lg:col-span-2">

              <div className="flex justify-between items-center border-b border-[#241710]/10 pb-5 mb-6">
                <h2 className="font-serif text-2xl text-[#241710]">
                  Shopping Bag
                </h2>

                <p className="text-sm text-[#81756A]">
                  {cartItems.length} different items
                </p>
              </div>

              <div className="space-y-6">

                <AnimatePresence>
                  {cartItems.map((item) => (

                    <motion.div
                      key={item.cartItemId}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      className="bg-white rounded-2xl p-5 flex flex-col sm:flex-row gap-6 shadow-sm"
                    >

                      {/* Product Image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full sm:w-36 h-40 object-cover rounded-xl"
                      />

                      {/* Product Information */}
                      <div className="flex-1">

                        <div className="flex justify-between gap-4">

                          <div>
                            <p className="text-xs uppercase tracking-widest text-[#B77945]">
                              {item.category}
                            </p>

                            <h3 className="font-serif text-xl text-[#241710] mt-2">
                              {item.name}
                            </h3>

                            <p className="text-sm text-[#81756A] mt-2">
                              Size: {item.size}
                            </p>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.cartItemId)}
                            className="text-[#A28E7B] hover:text-red-600 transition-colors"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={19} />
                          </button>

                        </div>

                        <div className="flex flex-wrap justify-between items-center gap-4 mt-6">

                          {/* Quantity Controls */}
                          <div className="inline-flex items-center border border-[#241710]/15 rounded-full overflow-hidden">

                            <button
                              onClick={() => decreaseQuantity(item.cartItemId)}
                              className="px-3 py-2 hover:bg-[#EADBC8] transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>

                            <span className="px-4 text-sm font-semibold text-[#241710]">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => increaseQuantity(item.cartItemId)}
                              className="px-3 py-2 hover:bg-[#EADBC8] transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>

                          </div>

                          <p className="font-semibold text-[#241710]">
                            LKR {(item.price * item.quantity).toLocaleString('en-LK')}
                          </p>

                        </div>

                      </div>

                    </motion.div>

                  ))}
                </AnimatePresence>

              </div>
            </div>

            {/* Order Summary */}
            <div>

              <div className="bg-white rounded-2xl p-7 shadow-sm sticky top-28">

                <h2 className="font-serif text-2xl text-[#241710] mb-7">
                  Order Summary
                </h2>

                <div className="flex justify-between text-sm text-[#81756A] mb-5">
                  <span>Subtotal</span>
                  <span>
                    LKR {cartTotal.toLocaleString('en-LK')}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-[#81756A] mb-5">
                  <span>Delivery Fee</span>
                  <span>Calculated at checkout</span>
                </div>

                <div className="border-t border-[#241710]/10 pt-5 mt-5">

                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-[#241710]">
                      Total
                    </span>

                    <span className="font-serif text-2xl text-[#241710]">
                      LKR {cartTotal.toLocaleString('en-LK')}
                    </span>
                  </div>

                </div>

                <Link
                   to="/checkout"
                   className="block w-full mt-8 bg-[#241710] text-white py-4 rounded-full font-medium text-center hover:bg-[#B77945] transition-colors"
                >
                   Proceed to Checkout
                </Link>

                <p className="text-center text-xs text-[#81756A] mt-5">
                  Freshly prepared with love.
                </p>

              </div>

            </div>

          </div>

        )}

      </section>

    </div>
  )
}

export default Cart
