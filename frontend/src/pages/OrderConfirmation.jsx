
import { Link, useLocation, Navigate } from 'react-router-dom'
import {
  CheckCircle,
  Package,
  MapPin,
  CreditCard,
  ShoppingBag,
} from 'lucide-react'
import { motion } from 'framer-motion'

function OrderConfirmation() {
  const location = useLocation()
  const order = location.state

  // Prevent access without checkout information
  if (!order || !order.customer || !order.items) {
    return <Navigate to="/menu" replace />
  }

  const { customer, items, subtotal, deliveryFee, total, paymentMethod } = order

  // Temporary demonstration order reference
  const orderNumber = 'BB-' + Date.now().toString().slice(-8)

  return (
    <div className="min-h-screen bg-[#F5EBDD]">

      {/* Success Hero */}
      <section className="bg-[#241710] px-6 py-20 text-center">

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-24 h-24 bg-[#63734B] rounded-full flex items-center justify-center mx-auto mb-7"
        >
          <CheckCircle size={48} className="text-white" />
        </motion.div>

        <p className="text-[#D9A56E] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
          Thank You for Your Order
        </p>

        <h1 className="font-serif text-4xl md:text-5xl text-[#F5EBDD]">
          Order Confirmed!
        </h1>

        <p className="text-[#C5B5A5] mt-5 max-w-xl mx-auto">
          Your coffee journey is officially underway. We're preparing something delicious for you.
        </p>

      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">

        {/* Order Number */}
        <div className="bg-white rounded-2xl p-7 text-center shadow-sm mb-8">

          <p className="text-sm text-[#81756A]">
            Your Order Number
          </p>

          <h2 className="font-serif text-3xl text-[#B77945] mt-2">
            {orderNumber}
          </h2>

          <p className="text-xs text-[#81756A] mt-3">
            Please keep this reference for your records.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Customer and Delivery Details */}
          <div className="bg-white rounded-2xl p-7 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <MapPin className="text-[#B77945]" size={23} />

              <h2 className="font-serif text-2xl text-[#241710]">
                Delivery Details
              </h2>
            </div>

            <div className="space-y-4 text-sm">

              <div>
                <p className="text-[#81756A]">Customer Name</p>
                <p className="font-medium text-[#241710] mt-1">
                  {customer.fullName}
                </p>
              </div>

              <div>
                <p className="text-[#81756A]">Email Address</p>
                <p className="font-medium text-[#241710] mt-1">
                  {customer.email}
                </p>
              </div>

              <div>
                <p className="text-[#81756A]">Phone Number</p>
                <p className="font-medium text-[#241710] mt-1">
                  {customer.phone}
                </p>
              </div>

              <div>
                <p className="text-[#81756A]">Delivery Address</p>
                <p className="font-medium text-[#241710] mt-1">
                  {customer.address}, {customer.city}
                </p>
                <p className="text-[#81756A] mt-1">
                  Postal Code: {customer.postalCode}
                </p>
              </div>

            </div>
          </div>

          {/* Payment Details */}
          <div className="bg-white rounded-2xl p-7 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="text-[#B77945]" size={23} />

              <h2 className="font-serif text-2xl text-[#241710]">
                Payment Details
              </h2>
            </div>

            <div className="space-y-5">

              <div className="flex justify-between gap-3">
                <span className="text-sm text-[#81756A]">
                  Payment Method
                </span>
                <span className="text-sm font-semibold text-[#241710]">
                  {paymentMethod}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-sm text-[#81756A]">
                  Payment Status
                </span>
                <span className="text-sm font-semibold text-[#B77945]">
                  Pending
                </span>
              </div>

              <div className="border-t border-[#241710]/10 pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#241710]">
                    Order Status
                  </span>

                  <span className="bg-[#F5EBDD] text-[#63734B] px-4 py-2 rounded-full text-xs font-semibold">
                    Confirmed
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Ordered Products */}
        <div className="bg-white rounded-2xl p-7 shadow-sm mt-8">

          <h2 className="font-serif text-2xl text-[#241710] mb-7">
            Your Ordered Products
          </h2>

          <div className="space-y-6">

            {items.map((item) => (
              <div
                key={item.cartItemId}
                className="flex items-center gap-4 border-b border-[#241710]/10 pb-5"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />

                <div className="flex-1">
                  <h3 className="font-medium text-[#241710]">
                    {item.name}
                  </h3>

                  <p className="text-sm text-[#81756A] mt-1">
                    Size: {item.size} · Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold text-[#241710]">
                  LKR {(item.price * item.quantity).toLocaleString('en-LK')}
                </p>

              </div>
            ))}

          </div>

          {/* Price Summary */}
          <div className="max-w-sm ml-auto mt-7 space-y-4">

            <div className="flex justify-between text-sm text-[#81756A]">
              <span>Subtotal</span>
              <span>LKR {subtotal.toLocaleString('en-LK')}</span>
            </div>

            <div className="flex justify-between text-sm text-[#81756A]">
              <span>Delivery Fee</span>
              <span>LKR {deliveryFee.toLocaleString('en-LK')}</span>
            </div>

            <div className="border-t border-[#241710]/10 pt-5 flex justify-between items-center">
              <span className="font-semibold text-[#241710]">
                Grand Total
              </span>

              <span className="font-serif text-2xl text-[#241710]">
                LKR {total.toLocaleString('en-LK')}
              </span>
            </div>

          </div>

        </div>

        {/* Continue Shopping */}
        <div className="bg-white rounded-2xl p-8 shadow-sm mt-8 text-center">

          <div className="w-14 h-14 bg-[#F5EBDD] rounded-full flex items-center justify-center mx-auto mb-5">
            <Package size={27} className="text-[#B77945]" />
          </div>

          <h2 className="font-serif text-2xl text-[#241710]">
            Something Wonderful is Brewing!
          </h2>

          <p className="text-sm text-[#81756A] mt-3 max-w-lg mx-auto">
            Our team will carefully prepare your order. Get ready to enjoy your Brew & Bloom favourites!
          </p>

          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-2 mt-8 bg-[#241710] text-white px-8 py-4 rounded-full hover:bg-[#B77945] transition-colors"
          >
            <ShoppingBag size={18} />
            Continue Shopping
          </Link>

        </div>

      </section>
    </div>
  )
}

export default OrderConfirmation
