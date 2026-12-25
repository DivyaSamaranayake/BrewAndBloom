
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  ShoppingBag,
  Settings,
  LogOut,
  Edit3,
  ArrowRight,
  Coffee,
} from 'lucide-react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'

function MyAccount() {
  const [activeTab, setActiveTab] = useState('profile')

  const [profile, setProfile] = useState({
    fullName: 'Alex Morgan',
    email: 'alex@example.com',
    phone: '+94 77 123 4567',
    address: 'Colombo, Sri Lanka',
  })

  const [isEditing, setIsEditing] = useState(false)

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    })
  }

  const handleSave = (e) => {
    e.preventDefault()
    setIsEditing(false)
    toast.success('Profile updated successfully!')
  }

  const orders = [
    {
      id: 'BB-10245',
      date: 'December 20, 2026',
      items: 'Caramel Latte, Cappuccino',
      total: 1850,
      status: 'Delivered',
    },
    {
      id: 'BB-10231',
      date: 'December 15, 2026',
      items: 'Iced Mocha, Vanilla Cold Brew',
      total: 2100,
      status: 'Processing',
    },
  ]

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'settings', label: 'Account Settings', icon: Settings },
  ]

  return (
    <main className="min-h-screen bg-[#F5EBDD] py-16 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="uppercase tracking-[0.3em] text-xs text-[#B77945] font-semibold mb-4">
            Your Personal Space
          </p>

          <h1 className="font-serif text-4xl md:text-5xl text-[#241710] mb-4">
            My Account
          </h1>

          <p className="text-[#8B7B70]">
            Welcome back, {profile.fullName}. Manage your coffee journey here.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">

          {/* Sidebar */}
          <aside className="lg:col-span-1">

            <div className="bg-white rounded-3xl p-7 shadow-sm">

              <div className="text-center pb-7 border-b border-[#241710]/10">

                <div className="w-20 h-20 rounded-full bg-[#F5EBDD] flex items-center justify-center mx-auto mb-4">
                  <User size={36} className="text-[#B77945]" />
                </div>

                <h2 className="font-serif text-xl text-[#241710]">
                  {profile.fullName}
                </h2>

                <p className="text-sm text-[#8B7B70] mt-1">
                  Coffee Lover
                </p>

              </div>

              <div className="space-y-2 mt-6">

                {menuItems.map((item) => {
                  const Icon = item.icon

                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        activeTab === item.id
                          ? 'bg-[#241710] text-white'
                          : 'text-[#6B5B50] hover:bg-[#F5EBDD]'
                      }`}
                    >
                      <Icon size={19} />
                      {item.label}
                    </button>
                  )
                })}

                <button
                  onClick={() => toast('Logout will be available after backend authentication is implemented.')}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
                >
                  <LogOut size={19} />
                  Sign Out
                </button>

              </div>
            </div>
          </aside>

          {/* Main Content */}
          <section className="lg:col-span-3">

            <div className="bg-white rounded-3xl p-7 md:p-10 shadow-sm min-h-[500px]">

              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div>

                  <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

                    <div>
                      <h2 className="font-serif text-2xl text-[#241710]">
                        Personal Information
                      </h2>
                      <p className="text-sm text-[#8B7B70] mt-2">
                        Manage your personal details.
                      </p>
                    </div>

                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center gap-2 text-sm font-medium text-[#B77945] hover:text-[#241710] transition-colors"
                    >
                      <Edit3 size={17} />
                      {isEditing ? 'Cancel Editing' : 'Edit Profile'}
                    </button>

                  </div>

                  <form onSubmit={handleSave} className="space-y-6">

                    <div>
                      <label className="block text-sm font-medium text-[#514237] mb-2">
                        Full Name
                      </label>

                      <div className="relative">
                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B77945]" />

                        <input
                          type="text"
                          name="fullName"
                          value={profile.fullName}
                          onChange={handleChange}
                          disabled={!isEditing}
                          required
                          className="w-full bg-[#F5EBDD]/50 border border-[#241710]/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#B77945] disabled:opacity-70"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#514237] mb-2">
                        Email Address
                      </label>

                      <div className="relative">
                        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B77945]" />

                        <input
                          type="email"
                          name="email"
                          value={profile.email}
                          onChange={handleChange}
                          disabled={!isEditing}
                          required
                          className="w-full bg-[#F5EBDD]/50 border border-[#241710]/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#B77945] disabled:opacity-70"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#514237] mb-2">
                        Phone Number
                      </label>

                      <div className="relative">
                        <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B77945]" />

                        <input
                          type="tel"
                          name="phone"
                          value={profile.phone}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full bg-[#F5EBDD]/50 border border-[#241710]/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#B77945] disabled:opacity-70"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#514237] mb-2">
                        Address
                      </label>

                      <div className="relative">
                        <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B77945]" />

                        <input
                          type="text"
                          name="address"
                          value={profile.address}
                          onChange={handleChange}
                          disabled={!isEditing}
                          className="w-full bg-[#F5EBDD]/50 border border-[#241710]/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-[#B77945] disabled:opacity-70"
                        />
                      </div>
                    </div>

                    {isEditing && (
                      <button
                        type="submit"
                        className="bg-[#241710] text-white px-8 py-4 rounded-full hover:bg-[#B77945] transition-colors"
                      >
                        Save Changes
                      </button>
                    )}

                  </form>
                </div>
              )}

              {/* Orders Tab */}
              {activeTab === 'orders' && (
                <div>

                  <div className="mb-8">
                    <h2 className="font-serif text-2xl text-[#241710]">
                      My Orders
                    </h2>
                    <p className="text-sm text-[#8B7B70] mt-2">
                      Keep track of your recent coffee orders.
                    </p>
                  </div>

                  <div className="space-y-5">

                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-[#241710]/10 rounded-2xl p-6 hover:shadow-md transition-shadow"
                      >

                        <div className="flex flex-wrap justify-between gap-4 mb-5">

                          <div>
                            <p className="text-xs text-[#8B7B70] mb-1">
                              Order Reference
                            </p>

                            <h3 className="font-semibold text-[#241710]">
                              {order.id}
                            </h3>

                            <p className="text-sm text-[#8B7B70] mt-1">
                              {order.date}
                            </p>
                          </div>

                          <span className={`h-fit text-xs font-semibold px-4 py-2 rounded-full ${
                            order.status === 'Delivered'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}>
                            {order.status}
                          </span>

                        </div>

                        <div className="flex items-center gap-3 text-sm text-[#6B5B50] mb-4">
                          <Coffee size={18} className="text-[#B77945]" />
                          {order.items}
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-[#241710]/10">

                          <span className="text-sm text-[#8B7B70]">
                            Order Total
                          </span>

                          <span className="font-semibold text-[#241710]">
                            LKR {order.total.toLocaleString()}
                          </span>

                        </div>

                      </div>
                    ))}

                  </div>
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div>

                  <h2 className="font-serif text-2xl text-[#241710] mb-3">
                    Account Settings
                  </h2>

                  <p className="text-sm text-[#8B7B70] mb-8">
                    Manage your account preferences.
                  </p>

                  <div className="space-y-5">

                    <div className="flex items-center justify-between gap-4 p-5 bg-[#F5EBDD]/50 rounded-2xl">
                      <div>
                        <h3 className="font-medium text-[#241710]">
                          Email Notifications
                        </h3>
                        <p className="text-sm text-[#8B7B70] mt-1">
                          Receive updates about your orders.
                        </p>
                      </div>

                      <span className="text-xs text-[#B77945] font-semibold">
                        Coming Soon
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-4 p-5 bg-[#F5EBDD]/50 rounded-2xl">
                      <div>
                        <h3 className="font-medium text-[#241710]">
                          Change Password
                        </h3>
                        <p className="text-sm text-[#8B7B70] mt-1">
                          Update your account password.
                        </p>
                      </div>

                      <span className="text-xs text-[#B77945] font-semibold">
                        Coming Soon
                      </span>
                    </div>

                  </div>

                </div>
              )}

            </div>
          </section>
        </div>

        {/* Continue Shopping */}
        <div className="mt-10 text-center">

          <Link
            to="/menu"
            className="inline-flex items-center gap-3 bg-[#241710] text-white px-8 py-4 rounded-full hover:bg-[#B77945] transition-colors"
          >
            <ShoppingBag size={18} />
            Continue Shopping
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>
    </main>
  )
}

export default MyAccount
