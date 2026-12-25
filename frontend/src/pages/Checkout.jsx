
import { useState } from 'react'
import { Link , useNavigate } from 'react-router-dom'
import { ArrowLeft, ShoppingBag, MapPin, CreditCard } from 'lucide-react'
import { useCart } from '../context/CartContext'
import toast from 'react-hot-toast'

function Checkout() {
  const { cartItems, cartTotal } = useCart()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
  e.preventDefault()

  navigate('/order-confirmation', {
    state: {
      customer: formData,
      items: cartItems,
      subtotal: cartTotal,
      deliveryFee: deliveryFee,
      total: grandTotal,
      paymentMethod: 'Cash on Delivery',
    },
  })
}

  const deliveryFee = 350
  const grandTotal = cartTotal + deliveryFee

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#F5EBDD] flex flex-col items-center justify-center px-6 text-center">
        <ShoppingBag size={50} className="text-[#B77945] mb-6" />

        <h1 className="font-serif text-3xl text-[#241710]">
          Your Cart is Empty
        </h1>

        <p className="text-[#81756A] mt-3">
          Add some delicious coffee before checking out.
        </p>

        <Link
          to="/menu"
          className="mt-8 bg-[#241710] text-white px-8 py-4 rounded-full hover:bg-[#B77945] transition-colors"
        >
          Explore Our Menu
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5EBDD]">

      {/* Page Heading */}
      <section className="bg-[#241710] px-6 py-14 text-center">
        <p className="text-[#D9A56E] uppercase tracking-[0.3em] text-xs font-semibold mb-4">
          Almost There
        </p>

        <h1 className="font-serif text-4xl md:text-5xl text-[#F5EBDD]">
          Checkout.
        </h1>

        <p className="text-[#C5B5A5] mt-4">
          Complete your details and get ready for something delicious.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16">

        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-sm text-[#81756A] hover:text-[#B77945] transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          Back to Cart
        </Link>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 lg:grid-cols-3 gap-10"
        >

          {/* Customer and Delivery Details */}
          <div className="lg:col-span-2 space-y-8">

            {/* Customer Information */}
            <div className="bg-white rounded-2xl p-7 md:p-9 shadow-sm">

              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                  <ShoppingBag className="text-[#B77945]" size={21} />
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#241710]">
                    Customer Information
                  </h2>
                  <p className="text-sm text-[#81756A]">
                    Tell us who is placing this order.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#514237] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full border border-[#241710]/15 rounded-xl px-4 py-3 outline-none focus:border-[#B77945] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#514237] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                    required
                    className="w-full border border-[#241710]/15 rounded-xl px-4 py-3 outline-none focus:border-[#B77945] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#514237] mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="07XXXXXXXX"
                    required
                    className="w-full border border-[#241710]/15 rounded-xl px-4 py-3 outline-none focus:border-[#B77945] transition-colors"
                  />
                </div>

              </div>
            </div>

            {/* Delivery Information */}
            <div className="bg-white rounded-2xl p-7 md:p-9 shadow-sm">

              <div className="flex items-center gap-3 mb-7">
                <div className="w-11 h-11 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                  <MapPin className="text-[#B77945]" size={21} />
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#241710]">
                    Delivery Information
                  </h2>
                  <p className="text-sm text-[#81756A]">
                    Where should we deliver your coffee?
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                <div>
                  <label className="block text-sm font-medium text-[#514237] mb-2">
                    Delivery Address
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street name, area"
                    rows="3"
                    required
                    className="w-full border border-[#241710]/15 rounded-xl px-4 py-3 outline-none focus:border-[#B77945] transition-colors resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-medium text-[#514237] mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Enter your city"
                      required
                      className="w-full border border-[#241710]/15 rounded-xl px-4 py-3 outline-none focus:border-[#B77945] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#514237] mb-2">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleChange}
                      placeholder="Enter postal code"
                      required
                      className="w-full border border-[#241710]/15 rounded-xl px-4 py-3 outline-none focus:border-[#B77945] transition-colors"
                    />
                  </div>

                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-7 md:p-9 shadow-sm">

              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-full bg-[#F5EBDD] flex items-center justify-center">
                  <CreditCard className="text-[#B77945]" size={21} />
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#241710]">
                    Payment Method
                  </h2>
                  <p className="text-sm text-[#81756A]">
                    Choose how you would like to pay.
                  </p>
                </div>
              </div>

              <label className="flex items-center gap-4 border border-[#B77945] bg-[#F5EBDD]/50 rounded-xl p-5 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  defaultChecked
                  className="accent-[#B77945] w-4 h-4"
                />

                <div>
                  <p className="font-semibold text-[#241710]">
                    Cash on Delivery
                  </p>
                  <p className="text-sm text-[#81756A] mt-1">
                    Pay when your order arrives.
                  </p>
                </div>
              </label>

            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl p-7 shadow-sm sticky top-28">

              <h2 className="font-serif text-2xl text-[#241710] mb-7">
                Your Order
              </h2>

              <div className="space-y-5 mb-7">

                {cartItems.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />

                    <div className="flex-1">
                      <h3 className="font-medium text-[#241710]">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#81756A] mt-1">
                        {item.size} · Qty: {item.quantity}
                      </p>
                      <p className="text-sm font-semibold text-[#241710] mt-2">
                        LKR {(item.price * item.quantity).toLocaleString('en-LK')}
                      </p>
                    </div>
                  </div>
                ))}

              </div>

              <div className="border-t border-[#241710]/10 pt-5 space-y-4">

                <div className="flex justify-between text-sm text-[#81756A]">
                  <span>Subtotal</span>
                  <span>LKR {cartTotal.toLocaleString('en-LK')}</span>
                </div>

                <div className="flex justify-between text-sm text-[#81756A]">
                  <span>Delivery Fee</span>
                  <span>LKR {deliveryFee.toLocaleString('en-LK')}</span>
                </div>

                <div className="border-t border-[#241710]/10 pt-5 flex justify-between items-center">
                  <span className="font-semibold text-[#241710]">
                    Total
                  </span>
                  <span className="font-serif text-2xl text-[#241710]">
                    LKR {grandTotal.toLocaleString('en-LK')}
                  </span>
                </div>

              </div>

              <button
                type="submit"
                className="w-full mt-8 bg-[#241710] text-white py-4 rounded-full font-medium hover:bg-[#B77945] transition-colors"
              >
                Continue to Place Order
              </button>

              <p className="text-center text-xs text-[#81756A] mt-5">
                Thank you for choosing Brew & Bloom.
              </p>

            </div>
          </div>

        </form>
      </section>
    </div>
  )
}

export default Checkout
