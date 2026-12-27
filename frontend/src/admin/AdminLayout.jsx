
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  ShoppingBag,
  Coffee,
  FileBarChart,
  Users,
  Package,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Bell,
  UserCircle,
  ChevronDown,
  Search,
} from 'lucide-react'

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const location = useLocation()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const sidebarLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Products', icon: Coffee, path: '/admin/products' },
    { name: 'Categories', icon: Package, path: '/admin/categories' },
    { name: 'Orders', icon: ShoppingBag, path: '/admin/orders' },
    { name: 'Customers', icon: Users, path: '/admin/customers' },
    { name: 'Reports', icon: FileBarChart, path: '/admin/reports' },
  ]

  return (
    <div className="min-h-screen bg-[#F7F5F1]">

      {/* Background overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 w-72 h-screen bg-[#241710] text-white flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-24 shrink-0 flex items-center justify-between px-8 border-b border-white/10">
          <Link to="/" className="font-serif text-2xl font-bold">
            Brew <span className="text-[#D6A77C]">&</span> Bloom.
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="text-white/70 hover:text-white"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-6 py-8">
          <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-semibold mb-5">
            Main Menu
          </p>

          <nav className="space-y-2">
            {sidebarLinks.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm transition-colors ${
                    isActive
                      ? 'bg-[#B77945] text-white'
                      : 'text-white/65 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}

                  {isActive && (
                    <ChevronRight size={16} className="ml-auto" />
                  )}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="shrink-0 p-6 border-t border-white/10">
          <Link
            to="/"
            className="flex items-center gap-4 px-4 py-3 text-sm text-white/65 hover:text-white transition-colors"
          >
            <LogOut size={19} />
            Back to Website
          </Link>

          <div className="relative mt-5">

  <button
    onClick={() => setProfileOpen(!profileOpen)}
    className="w-full bg-white/5 hover:bg-white/10 rounded-2xl p-4 flex items-center gap-3 transition-colors text-left"
  >
    <div className="w-10 h-10 rounded-full bg-[#B77945] flex items-center justify-center font-semibold shrink-0">
      A
    </div>

    <div className="flex-1">
      <p className="text-sm font-medium">Administrator</p>
      <p className="text-xs text-white/45">Store Manager</p>
    </div>

    <ChevronDown
      size={18}
      className={`text-white/60 transition-transform ${
        profileOpen ? 'rotate-180' : ''
      }`}
    />
  </button>

  {profileOpen && (
    <div className="absolute bottom-full left-0 mb-3 w-full bg-white rounded-2xl shadow-xl overflow-hidden text-[#241710]">

      <div className="p-4 border-b border-gray-100">
        <p className="text-sm font-semibold">Administrator</p>
        <p className="text-xs text-gray-500 mt-1">
          Store Manager
        </p>
      </div>

      <Link
        to="/my-account"
        onClick={() => {
          setProfileOpen(false)
          setSidebarOpen(false)
        }}
        className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#F7F5F1] transition-colors"
      >
        <UserCircle size={17} />
        My Account
      </Link>

      <Link
        to="/"
        onClick={() => {
          setProfileOpen(false)
          setSidebarOpen(false)
        }}
        className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-[#F7F5F1] transition-colors"
      >
        <Coffee size={17} />
        Store Website
      </Link>

      <button
        onClick={() => {
          setProfileOpen(false)
          setSidebarOpen(false)
          window.location.href = '/login'
        }}
        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
      >
        <LogOut size={17} />
        Sign Out
      </button>

    </div>
  )}

</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen">

        {/* Top Navigation */}
<header className="h-20 bg-white border-b border-[#241710]/10 px-5 md:px-8 flex items-center justify-between">

  <div className="flex items-center gap-5">
    <button
      onClick={() => setSidebarOpen(true)}
      className="text-[#241710] hover:text-[#B77945] transition-colors"
      aria-label="Open sidebar"
    >
      <Menu size={26} />
    </button>

    <div>
  <p className="font-serif text-xl font-semibold text-[#241710]">
    Brew & Bloom Admin
  </p>

  <div className="flex items-center gap-2 text-xs mt-1">
    <span className="text-gray-400">Admin</span>
    <ChevronRight size={12} className="text-gray-400" />
    <span className="text-[#B77945] font-medium">
      {sidebarLinks.find((item) => item.path === location.pathname)?.name || 'Dashboard'}
    </span>
  </div>
</div>
  </div>

  
{/* Header Actions */}
<div className="flex items-center gap-2">

  {/* Search */}
  <div className="relative">
    <button
      onClick={() => {
        setSearchOpen(!searchOpen)
        setNotificationsOpen(false)
      }}
      className="w-11 h-11 rounded-full flex items-center justify-center text-[#241710] hover:bg-[#F7F5F1] transition-colors"
      aria-label="Search"
    >
      <Search size={21} />
    </button>

    {searchOpen && (
      <div className="absolute right-0 top-14 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-[#241710]/10 z-50 overflow-hidden">

        <div className="p-4 border-b border-[#241710]/10">
          <p className="font-semibold text-[#241710] mb-3">
            Search Store
          </p>

          <div className="flex items-center gap-3 bg-[#F7F5F1] rounded-xl px-4 py-3">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, orders, customers..."
              className="bg-transparent outline-none text-sm w-full text-[#241710]"
              autoFocus
            />

            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-gray-400 hover:text-[#B77945]"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="p-4">
          {searchQuery.trim() ? (
            <p className="text-sm text-gray-500">
              Search for "{searchQuery}" will be connected to your store records in the next stage.
            </p>
          ) : (
            <p className="text-xs text-gray-400">
              Search across your store management pages.
            </p>
          )}
        </div>

      </div>
    )}
  </div>

  {/* Notifications */}
  <div className="relative">
    <button
      onClick={() => {
        setNotificationsOpen(!notificationsOpen)
        setSearchOpen(false)
      }}
      className="relative w-11 h-11 rounded-full flex items-center justify-center text-[#241710] hover:bg-[#F7F5F1] transition-colors"
      aria-label="Notifications"
    >
      <Bell size={21} />

      <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] flex items-center justify-center font-bold">
        3
      </span>
    </button>

    {notificationsOpen && (
      <div className="absolute right-0 top-14 w-80 bg-white rounded-2xl shadow-xl border border-[#241710]/10 z-50 overflow-hidden">

        {/* Notification Heading */}
        <div className="px-5 py-4 border-b border-[#241710]/10 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-[#241710]">
              Notifications
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              You have 3 new notifications
            </p>
          </div>

          <button
            onClick={() => setNotificationsOpen(false)}
            className="text-gray-400 hover:text-[#241710]"
            aria-label="Close notifications"
          >
            <X size={18} />
          </button>
        </div>

        {/* Notification Items */}
        <div className="divide-y divide-[#241710]/5">

          {/* Notification 1 */}
          <div className="px-5 py-4 flex items-start gap-3 hover:bg-[#F7F5F1]">
            <div className="w-9 h-9 rounded-full bg-[#B77945]/10 flex items-center justify-center text-[#B77945] shrink-0">
              <ShoppingBag size={17} />
            </div>

            <div>
              <p className="text-sm font-medium text-[#241710]">
                New order received
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Order BB-100250 has been placed.
              </p>
              <p className="text-[10px] text-gray-400 mt-2">
                5 minutes ago
              </p>
            </div>
          </div>

          {/* Notification 2 */}
          <div className="px-5 py-4 flex items-start gap-3 hover:bg-[#F7F5F1]">
            <div className="w-9 h-9 rounded-full bg-[#63734B]/10 flex items-center justify-center text-[#63734B] shrink-0">
              <Coffee size={17} />
            </div>

            <div>
              <p className="text-sm font-medium text-[#241710]">
                Product updated
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Caramel Latte information was updated.
              </p>
              <p className="text-[10px] text-gray-400 mt-2">
                30 minutes ago
              </p>
            </div>
          </div>

          {/* Notification 3 */}
          <div className="px-5 py-4 flex items-start gap-3 hover:bg-[#F7F5F1]">
            <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
              <Users size={17} />
            </div>

            <div>
              <p className="text-sm font-medium text-[#241710]">
                New customer registered
              </p>
              <p className="text-xs text-gray-500 mt-1">
                A new customer joined Brew & Bloom.
              </p>
              <p className="text-[10px] text-gray-400 mt-2">
                1 hour ago
              </p>
            </div>
          </div>

        </div>

        {/* Notification Footer */}
        <div className="p-3 bg-[#F7F5F1] text-center">
          <p className="text-xs text-gray-500">
            Showing your latest notifications
          </p>
        </div>

      </div>
    )}
  </div>

</div>


</header>

        {children}
      </div>
    </div>
  )
}

export default AdminLayout
