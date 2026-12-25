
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
} from 'lucide-react'

function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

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

          <div className="mt-5 bg-white/5 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#B77945] flex items-center justify-center font-semibold">
              A
            </div>

            <div>
              <p className="text-sm font-medium">Administrator</p>
              <p className="text-xs text-white/45">Store Manager</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen">

        {/* Top Navigation */}
        <header className="h-20 bg-white border-b border-[#241710]/10 px-5 md:px-8 flex items-center gap-5">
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
            <p className="text-xs text-gray-500">
              Store Management Panel
            </p>
          </div>
        </header>

        {children}
      </div>
    </div>
  )
}

export default AdminLayout
