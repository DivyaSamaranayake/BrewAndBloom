
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  ShoppingBag,
  Coffee,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Package,
  Clock,
  CheckCircle,
  Truck,
  ArrowUpRight,
  Menu,
  X,
  Bell,
  Search,
  Settings,
  LogOut,
  CalendarDays,
  ChevronRight,
} from 'lucide-react'

function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const stats = [
    {
      title: 'Total Revenue',
      value: 'LKR 485,750',
      change: '+12.5%',
      positive: true,
      icon: DollarSign,
      bg: 'bg-[#F5EBDD]',
    },
    {
      title: 'Total Orders',
      value: '1,248',
      change: '+8.2%',
      positive: true,
      icon: ShoppingBag,
      bg: 'bg-blue-50',
    },
    {
      title: 'Total Customers',
      value: '856',
      change: '+5.4%',
      positive: true,
      icon: Users,
      bg: 'bg-green-50',
    },
    {
      title: 'Products',
      value: '48',
      change: '-2.1%',
      positive: false,
      icon: Coffee,
      bg: 'bg-orange-50',
    },
  ]

  const recentOrders = [
    {
      id: 'BB-10245',
      customer: 'Alex Morgan',
      product: 'Caramel Latte',
      date: 'Dec 25, 2026',
      amount: 1250,
      status: 'Delivered',
    },
    {
      id: 'BB-10244',
      customer: 'Sarah Wilson',
      product: 'Iced Mocha',
      date: 'Dec 25, 2026',
      amount: 1450,
      status: 'Processing',
    },
    {
      id: 'BB-10243',
      customer: 'James Brown',
      product: 'Cappuccino',
      date: 'Dec 24, 2026',
      amount: 950,
      status: 'Pending',
    },
    {
      id: 'BB-10242',
      customer: 'Emily Davis',
      product: 'Vanilla Cold Brew',
      date: 'Dec 24, 2026',
      amount: 1350,
      status: 'Delivered',
    },
    {
      id: 'BB-10241',
      customer: 'Daniel Smith',
      product: 'Americano',
      date: 'Dec 23, 2026',
      amount: 850,
      status: 'Cancelled',
    },
  ]

  const popularProducts = [
    {
      name: 'Caramel Latte',
      category: 'Hot Coffee',
      sold: 245,
      revenue: 'LKR 306,250',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=300',
    },
    {
      name: 'Iced Mocha',
      category: 'Iced Coffee',
      sold: 198,
      revenue: 'LKR 287,100',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=300',
    },
    {
      name: 'Cappuccino',
      category: 'Hot Coffee',
      sold: 176,
      revenue: 'LKR 167,200',
      image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=300',
    },
  ]

  const salesData = [
    { day: 'Mon', amount: 45 },
    { day: 'Tue', amount: 65 },
    { day: 'Wed', amount: 50 },
    { day: 'Thu', amount: 85 },
    { day: 'Fri', amount: 70 },
    { day: 'Sat', amount: 100 },
    { day: 'Sun', amount: 80 },
  ]

  const maxSales = Math.max(...salesData.map((item) => item.amount))

  const sidebarLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Products', icon: Coffee, path: '/admin/products' },
    { name: 'Categories', icon: Package, path: '/admin/categories' },
    { name: 'Orders', icon: ShoppingBag, path: '/admin/orders' },
    { name: 'Customers', icon: Users, path: '/admin/customers' },
  ]

  const getStatusStyle = (status) => {
    const styles = {
      Delivered: 'bg-green-100 text-green-700',
      Processing: 'bg-blue-100 text-blue-700',
      Pending: 'bg-orange-100 text-orange-700',
      Cancelled: 'bg-red-100 text-red-700',
    }

    return styles[status] || 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="min-h-screen bg-[#F7F5F1] flex">

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#241710] text-white flex flex-col transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >

        <div className="h-24 flex items-center justify-between px-8 border-b border-white/10">

          <Link to="/" className="font-serif text-2xl font-bold">
            Brew <span className="text-[#D6A77C]">&</span> Bloom.
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/70 hover:text-white"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>

        </div>

        <div className="px-6 py-8">

          <p className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-semibold mb-5">
            Main Menu
          </p>

          <nav className="space-y-2">

            {sidebarLinks.map((item) => {
              const Icon = item.icon

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm transition-colors ${
                    item.name === 'Dashboard'
                      ? 'bg-[#B77945] text-white'
                      : 'text-white/65 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {item.name === 'Dashboard' && (
                    <ChevronRight size={16} className="ml-auto" />
                  )}
                </Link>
              )
            })}

          </nav>

        </div>

        <div className="mt-auto p-6 border-t border-white/10">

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

      {/* Main Dashboard */}
      <div className="flex-1 min-w-0">

        {/* Top Navigation */}
        <header className="h-20 bg-white border-b border-[#241710]/10 px-5 md:px-10 flex items-center justify-between sticky top-0 z-30">

          <div className="flex items-center gap-4">

            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-[#241710]"
              aria-label="Open sidebar"
            >
              <Menu size={24} />
            </button>

            <div>
              <h1 className="font-serif text-xl md:text-2xl text-[#241710]">
                Dashboard
              </h1>
              <p className="text-xs text-[#8B7B70] hidden sm:block">
                Welcome back! Here's what's happening today.
              </p>
            </div>

          </div>

          <div className="flex items-center gap-4">

            <button className="hidden sm:flex items-center gap-2 border border-[#241710]/10 rounded-xl px-4 py-2.5 text-sm text-[#6B5B50]">
              <CalendarDays size={17} />
              Today
            </button>

            <button
              aria-label="Search"
              className="text-[#6B5B50] hover:text-[#B77945]"
            >
              <Search size={20} />
            </button>

            <button
              aria-label="Notifications"
              className="relative text-[#6B5B50] hover:text-[#B77945]"
            >
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#B77945]" />
            </button>

            <div className="w-10 h-10 rounded-full bg-[#F5EBDD] flex items-center justify-center text-[#B77945] font-semibold">
              A
            </div>

          </div>

        </header>

        <main className="p-5 md:p-10">

          {/* Welcome Section */}
          <div className="flex flex-wrap justify-between items-center gap-4 mb-9">

            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-[#241710]">
                Good Morning, Admin!
              </h2>
              <p className="text-sm text-[#8B7B70] mt-2">
                Here's an overview of your coffee shop.
              </p>
            </div>

            <button
              onClick={() => window.print()}
              className="bg-[#241710] text-white px-5 py-3 rounded-xl text-sm hover:bg-[#B77945] transition-colors"
            >
              Download Report
            </button>

          </div>

          {/* Statistics Cards */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-9">

            {stats.map((stat, index) => {
              const Icon = stat.icon

              return (
                <motion.div
                  key={stat.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-[#241710]/5 shadow-sm"
                >

                  <div className="flex justify-between items-start mb-5">

                    <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center text-[#B77945]`}>
                      <Icon size={22} />
                    </div>

                    <span className={`flex items-center gap-1 text-xs font-semibold ${
                      stat.positive ? 'text-green-600' : 'text-red-500'
                    }`}>
                      {stat.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                      {stat.change}
                    </span>

                  </div>

                  <p className="text-sm text-[#8B7B70] mb-2">
                    {stat.title}
                  </p>

                  <h3 className="text-2xl font-semibold text-[#241710]">
                    {stat.value}
                  </h3>

                </motion.div>
              )
            })}

          </div>

          {/* Charts and Orders */}
          <div className="grid xl:grid-cols-3 gap-6 mb-9">

            {/* Sales Chart */}
            <div className="xl:col-span-2 bg-white rounded-2xl p-6 md:p-8 border border-[#241710]/5 shadow-sm">

              <div className="flex justify-between items-center mb-8">

                <div>
                  <h3 className="font-serif text-xl text-[#241710]">
                    Sales Overview
                  </h3>
                  <p className="text-xs text-[#8B7B70] mt-2">
                    Weekly sales performance
                  </p>
                </div>

                <span className="text-xs font-medium text-[#B77945] bg-[#F5EBDD] px-3 py-2 rounded-lg">
                  This Week
                </span>

              </div>

              <div className="h-64 flex items-end justify-between gap-3 sm:gap-6 border-b border-[#241710]/10 pb-2">

                {salesData.map((item) => (
                  <div
                    key={item.day}
                    className="flex-1 h-full flex flex-col justify-end items-center gap-3"
                  >

                    <div className="w-full max-w-12 h-full flex items-end">

                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(item.amount / maxSales) * 100}%` }}
                        transition={{ duration: 0.8 }}
                        className={`w-full rounded-t-lg ${
                          item.day === 'Sat'
                            ? 'bg-[#B77945]'
                            : 'bg-[#E8D7C5]'
                        } hover:bg-[#B77945] transition-colors`}
                        title={`${item.amount}%`}
                      />

                    </div>

                    <span className="text-xs text-[#8B7B70]">
                      {item.day}
                    </span>

                  </div>
                ))}

              </div>

              <div className="mt-6 flex items-center gap-2 text-sm text-green-600">
                <TrendingUp size={17} />
                <span>Sales performance is improving this week.</span>
              </div>

            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 border border-[#241710]/5 shadow-sm">

              <h3 className="font-serif text-xl text-[#241710] mb-7">
                Order Summary
              </h3>

              <div className="space-y-6">

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                      <Clock size={20} />
                    </div>

                    <span className="text-sm text-[#6B5B50]">
                      Pending
                    </span>
                  </div>

                  <span className="font-semibold text-[#241710]">
                    24
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-500">
                      <Package size={20} />
                    </div>

                    <span className="text-sm text-[#6B5B50]">
                      Processing
                    </span>
                  </div>

                  <span className="font-semibold text-[#241710]">
                    18
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                      <CheckCircle size={20} />
                    </div>

                    <span className="text-sm text-[#6B5B50]">
                      Delivered
                    </span>
                  </div>

                  <span className="font-semibold text-[#241710]">
                    96
                  </span>

                </div>

                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center text-purple-500">
                      <Truck size={20} />
                    </div>

                    <span className="text-sm text-[#6B5B50]">
                      Out for Delivery
                    </span>
                  </div>

                  <span className="font-semibold text-[#241710]">
                    12
                  </span>

                </div>

              </div>

              <Link
                to="/admin/orders"
                className="flex items-center justify-center gap-2 w-full mt-8 border border-[#241710]/10 rounded-xl py-3 text-sm text-[#B77945] font-medium hover:bg-[#F5EBDD] transition-colors"
              >
                View All Orders
                <ArrowUpRight size={16} />
              </Link>

            </div>

          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-2xl border border-[#241710]/5 shadow-sm overflow-hidden mb-9">

            <div className="p-6 md:p-8 flex justify-between items-center">

              <div>
                <h3 className="font-serif text-xl text-[#241710]">
                  Recent Orders
                </h3>
                <p className="text-xs text-[#8B7B70] mt-2">
                  Latest customer orders
                </p>
              </div>

              <Link
                to="/admin/orders"
                className="text-sm text-[#B77945] font-medium hover:underline flex items-center gap-2"
              >
                View All
                <ArrowUpRight size={16} />
              </Link>

            </div>

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[700px]">

                <thead className="bg-[#F7F5F1] text-xs text-[#8B7B70] uppercase tracking-wider">
                  <tr>
                    <th className="px-8 py-4 font-semibold">Order ID</th>
                    <th className="px-8 py-4 font-semibold">Customer</th>
                    <th className="px-8 py-4 font-semibold">Product</th>
                    <th className="px-8 py-4 font-semibold">Date</th>
                    <th className="px-8 py-4 font-semibold">Amount</th>
                    <th className="px-8 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#241710]/5">

                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#F7F5F1]/70 transition-colors">

                      <td className="px-8 py-5 text-sm font-semibold text-[#B77945]">
                        {order.id}
                      </td>

                      <td className="px-8 py-5 text-sm text-[#241710]">
                        {order.customer}
                      </td>

                      <td className="px-8 py-5 text-sm text-[#6B5B50]">
                        {order.product}
                      </td>

                      <td className="px-8 py-5 text-sm text-[#8B7B70]">
                        {order.date}
                      </td>

                      <td className="px-8 py-5 text-sm font-medium text-[#241710]">
                        LKR {order.amount.toLocaleString()}
                      </td>

                      <td className="px-8 py-5">
                        <span className={`text-xs font-semibold px-3 py-2 rounded-full ${getStatusStyle(order.status)}`}>
                          {order.status}
                        </span>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* Popular Products */}
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#241710]/5 shadow-sm">

            <div className="flex justify-between items-center mb-7">

              <div>
                <h3 className="font-serif text-xl text-[#241710]">
                  Popular Products
                </h3>
                <p className="text-xs text-[#8B7B70] mt-2">
                  Your best-selling coffee selections
                </p>
              </div>

              <Link
                to="/admin/products"
                className="text-sm text-[#B77945] font-medium hover:underline flex items-center gap-2"
              >
                Manage Products
                <ArrowUpRight size={16} />
              </Link>

            </div>

            <div className="grid md:grid-cols-3 gap-5">

              {popularProducts.map((product) => (
                <div
                  key={product.name}
                  className="flex items-center gap-4 p-4 bg-[#F7F5F1] rounded-2xl hover:shadow-md transition-shadow"
                >

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />

                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-[#241710]">
                      {product.name}
                    </h4>

                    <p className="text-xs text-[#8B7B70] mt-1">
                      {product.category}
                    </p>

                    <p className="text-xs text-[#B77945] font-medium mt-2">
                      {product.sold} sold
                    </p>

                    <p className="text-xs text-[#6B5B50] mt-1">
                      {product.revenue}
                    </p>
                  </div>

                </div>
              ))}

            </div>

          </div>

          <footer className="text-center text-xs text-[#A3988F] mt-10">
            © 2026 Brew & Bloom. Admin Dashboard.
          </footer>

        </main>

      </div>

    </div>
  )
}

export default AdminDashboard
