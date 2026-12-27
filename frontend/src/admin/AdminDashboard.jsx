
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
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
  X,
} from 'lucide-react'

function AdminDashboard() {
 
const [selectedPeriod, setSelectedPeriod] = useState('This Week')
const [selectedOrder, setSelectedOrder] = useState(null)

  const statsByPeriod = {
  Today: {
    revenue: 'LKR 18,500',
    orders: '42',
    customers: '35',
    products: '48',
  },

  'This Week': {
    revenue: 'LKR 485,750',
    orders: '1,248',
    customers: '856',
    products: '48',
  },

  'This Month': {
    revenue: 'LKR 1,850,000',
    orders: '4,820',
    customers: '2,150',
    products: '48',
  },

  'This Year': {
    revenue: 'LKR 18,450,000',
    orders: '48,250',
    customers: '12,850',
    products: '48',
  },
}

const currentStats = statsByPeriod[selectedPeriod]
const orderSummaryByPeriod = {
  Today: {
    pending: 3,
    processing: 5,
    delivered: 12,
    outForDelivery: 2,
  },
  'This Week': {
    pending: 24,
    processing: 18,
    delivered: 96,
    outForDelivery: 12,
  },
  'This Month': {
    pending: 85,
    processing: 62,
    delivered: 420,
    outForDelivery: 35,
  },
  'This Year': {
    pending: 320,
    processing: 245,
    delivered: 1850,
    outForDelivery: 110,
  },
}

const currentOrderSummary = orderSummaryByPeriod[selectedPeriod]

const stats = [
  {
    title: 'Total Revenue',
    value: currentStats.revenue,
    change: '+12.5%',
    positive: true,
    icon: DollarSign,
    bg: 'bg-[#F5EBDD]',
  },
  {
    title: 'Total Orders',
    value: currentStats.orders,
    change: '+8.2%',
    positive: true,
    icon: ShoppingBag,
    bg: 'bg-blue-50',
  },
  {
    title: 'Total Customers',
    value: currentStats.customers,
    change: '+5.4%',
    positive: true,
    icon: Users,
    bg: 'bg-green-50',
  },
  {
    title: 'Products',
    value: currentStats.products,
    change: '-2.1%',
    positive: false,
    icon: Coffee,
    bg: 'bg-orange-50',
  },
]

  const recentOrders = [
  {
    id: 'BB-100245',
    customer: 'Alex Morgan',
    product: 'Caramel Latte',
    date: 'Dec 20, 2026',
    amount: 3500,
    status: 'Delivered',
  },
  {
    id: 'BB-100246',
    customer: 'Sarah Johnson',
    product: 'Cappuccino',
    date: 'Dec 21, 2026',
    amount: 2050,
    status: 'Processing',
  },
  {
    id: 'BB-100247',
    customer: 'Daniel Smith',
    product: 'Vanilla Cold Brew',
    date: 'Dec 22, 2026',
    amount: 2150,
    status: 'Pending',
  },
  {
    id: 'BB-100248',
    customer: 'Emily Wilson',
    product: 'Special Matcha Latte',
    date: 'Dec 23, 2026',
    amount: 2750,
    status: 'Shipped',
  },
  {
    id: 'BB-100249',
    customer: 'Michael Brown',
    product: 'Iced Mocha',
    date: 'Dec 24, 2026',
    amount: 1400,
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

  const salesDataByPeriod = {
  Today: [
    { day: '8 AM', amount: 25 },
    { day: '10 AM', amount: 45 },
    { day: '12 PM', amount: 80 },
    { day: '2 PM', amount: 60 },
    { day: '4 PM', amount: 95 },
    { day: '6 PM', amount: 70 },
    { day: '8 PM', amount: 40 },
  ],

  'This Week': [
    { day: 'Mon', amount: 45 },
    { day: 'Tue', amount: 65 },
    { day: 'Wed', amount: 50 },
    { day: 'Thu', amount: 85 },
    { day: 'Fri', amount: 70 },
    { day: 'Sat', amount: 100 },
    { day: 'Sun', amount: 80 },
  ],

  'This Month': [
    { day: 'Week 1', amount: 55 },
    { day: 'Week 2', amount: 75 },
    { day: 'Week 3', amount: 65 },
    { day: 'Week 4', amount: 100 },
  ],

  'This Year': [
    { day: 'Jan', amount: 45 },
    { day: 'Feb', amount: 60 },
    { day: 'Mar', amount: 55 },
    { day: 'Apr', amount: 75 },
    { day: 'May', amount: 85 },
    { day: 'Jun', amount: 70 },
    { day: 'Jul', amount: 95 },
  ],
}

const salesData = salesDataByPeriod[selectedPeriod]


  const maxSales = Math.max(...salesData.map((item) => item.amount))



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
  <main className="min-h-screen bg-[#F7F5F1] p-5 md:p-10">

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
                       {selectedPeriod === 'Today'
                           ? "Today's sales performance"
                           : selectedPeriod === 'This Week'
                           ? 'Weekly sales performance'
                           : selectedPeriod === 'This Month'
                           ? 'Monthly sales performance'
                           : 'Yearly sales performance'}
                  </p>
                </div>

                <div className="relative">
                    <select
                       value={selectedPeriod}
                       onChange={(e) => setSelectedPeriod(e.target.value)}
                       className="appearance-none bg-[#F5EBDD] border border-[#B77945]/30 text-[#241710] text-sm font-medium pl-4 pr-10 py-2.5 rounded-xl outline-none cursor-pointer hover:border-[#B77945] focus:ring-2 focus:ring-[#B77945]/20 transition-all duration-200"
                    >
                      <option value="Today">Today</option>
                      <option value="This Week">This Week</option>
                      <option value="This Month">This Month</option>
                      <option value="This Year">This Year</option>
                    </select>

                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#B77945]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                     <path d="m6 9 6 6 6-6" />
                    </svg>
                </div>
              </div>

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
                          item.amount === maxSales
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
                {selectedPeriod === 'Today'
                    ? "Today's sales performance is looking good."
                    : selectedPeriod === 'This Week'
                    ? "Your weekly sales performance overview."
                    : selectedPeriod === 'This Month'
                    ? "Your monthly sales performance overview."
                    : "Your yearly sales performance overview."}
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
                    {currentOrderSummary.pending}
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
                    {currentOrderSummary.processing}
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
                    {currentOrderSummary.delivered}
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
                    {currentOrderSummary.outForDelivery}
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
                    <tr
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className="hover:bg-[#F7F5F1]/70 transition-colors cursor-pointer"
                    >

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


{/* Recent Activity */}
<div className="mt-12 mb-10">

  <div className="mb-6">
    <h3 className="font-serif text-2xl text-[#241710]">
      Recent Activity
    </h3>
    <p className="text-sm text-[#8B7B70] mt-2">
      Keep track of the latest activities in your store.
    </p>
  </div>

  <div className="bg-white rounded-2xl border border-[#241710]/5 shadow-sm divide-y divide-[#241710]/5">

    {/* Activity 1 */}
    <div className="p-5 flex items-center gap-4 hover:bg-[#FDFBF8] transition-colors">
      <div className="w-11 h-11 rounded-full bg-[#B77945]/10 text-[#B77945] flex items-center justify-center shrink-0">
        <ShoppingBag size={20} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-[#241710]">
          New order received
        </p>
        <p className="text-xs text-[#8B7B70] mt-1">
          Order BB-100250 was placed by a new customer.
        </p>
      </div>
      <span className="text-xs text-[#A3988F] whitespace-nowrap">
        5 min ago
      </span>
    </div>

    {/* Activity 2 */}
    <div className="p-5 flex items-center gap-4 hover:bg-[#FDFBF8] transition-colors">
      <div className="w-11 h-11 rounded-full bg-green-100 text-green-700 flex items-center justify-center shrink-0">
        <Coffee size={20} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-[#241710]">
          Product information updated
        </p>
        <p className="text-xs text-[#8B7B70] mt-1">
          Caramel Latte product details were updated.
        </p>
      </div>
      <span className="text-xs text-[#A3988F] whitespace-nowrap">
        30 min ago
      </span>
    </div>

    {/* Activity 3 */}
    <div className="p-5 flex items-center gap-4 hover:bg-[#FDFBF8] transition-colors">
      <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
        <Users size={20} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-[#241710]">
          New customer registered
        </p>
        <p className="text-xs text-[#8B7B70] mt-1">
          A new customer joined Brew & Bloom.
        </p>
      </div>
      <span className="text-xs text-[#A3988F] whitespace-nowrap">
        1 hour ago
      </span>
    </div>

    {/* Activity 4 */}
    <div className="p-5 flex items-center gap-4 hover:bg-[#FDFBF8] transition-colors">
      <div className="w-11 h-11 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
        <Package size={20} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-[#241710]">
          Order status updated
        </p>
        <p className="text-xs text-[#8B7B70] mt-1">
          Order BB-100248 was marked as Shipped.
        </p>
      </div>
      <span className="text-xs text-[#A3988F] whitespace-nowrap">
        2 hours ago
      </span>
    </div>

  </div>
</div>



        {/* Quick Actions */}
          <div className="mt-16 mb-10">

          <div className="mb-6">
           <h3 className="font-serif text-2xl text-[#241710]">
             Quick Actions
           </h3>
           <p className="text-sm text-[#8B7B70] mt-2">
             Quickly access important store management features.
           </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          <Link
            to="/admin/products"
            className="bg-white p-6 rounded-2xl border border-[#241710]/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group"
          >
             <Coffee size={25} className="text-[#B77945] mb-4" />
             <h4 className="font-semibold text-[#241710]">
               Add New Product
             </h4>
             <p className="text-xs text-[#8B7B70] mt-2">
               Create and manage coffee products.
             </p>
          </Link>

          <Link
             to="/admin/orders"
             className="bg-white p-6 rounded-2xl border border-[#241710]/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group"
          >
             <ShoppingBag size={25} className="text-[#B77945] mb-4" />
             <h4 className="font-semibold text-[#241710]">
               Manage Orders
             </h4>
             <p className="text-xs text-[#8B7B70] mt-2">
               Review and update customer orders.
             </p>
          </Link>

          <Link
            to="/admin/customers"
            className="bg-white p-6 rounded-2xl border border-[#241710]/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group"
          >
            <Users size={25} className="text-[#B77945] mb-4" />
            <h4 className="font-semibold text-[#241710]">
               Manage Customers
            </h4>
            <p className="text-xs text-[#8B7B70] mt-2">
               View and manage customer accounts.
            </p>
          </Link>

          <Link
             to="/admin/reports"
             className="bg-white p-6 rounded-2xl border border-[#241710]/5 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all group"
          >
            <TrendingUp size={25} className="text-[#B77945] mb-4" />
            <h4 className="font-semibold text-[#241710]">
              Sales Reports
            </h4>
            <p className="text-xs text-[#8B7B70] mt-2">
              Explore store performance and sales.
            </p>
          </Link>

        </div>
      </div>



          <footer className="text-center text-xs text-[#A3988F] mt-10">
              © 2026 Brew & Bloom. Admin Dashboard.
          </footer>

          {/* Order Details Modal */}
          {selectedOrder && (
             <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 py-8 overflow-y-auto">

             <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">

             <div className="flex items-center justify-between mb-6">
             <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B77945]">
                    Order Details
                  </p>
                  <h2 className="text-2xl font-serif text-[#241710] mt-2">
                    {selectedOrder.id}
                  </h2>
             </div>

             <button
                 onClick={() => setSelectedOrder(null)}
                 className="rounded-full p-2 text-[#75685F] hover:bg-[#F5EBDD]"
            >
              <X size={21} />
            </button>
            </div>

              <div className="space-y-4 rounded-xl bg-[#FDFBF8] p-5">

            <div>
                <p className="text-xs text-[#9A8D82]">Customer</p>
                <p className="font-semibold text-[#241710]">
                  {selectedOrder.customer}
                </p>
            </div>

            <div>
                 <p className="text-xs text-[#9A8D82]">Product</p>
                 <p className="font-semibold text-[#241710]">
                    {selectedOrder.product}
                 </p>
            </div>

            <div>
                 <p className="text-xs text-[#9A8D82]">Order Date</p>
                 <p className="font-semibold text-[#241710]">
                     {selectedOrder.date}
                 </p>
            </div>

            <div>
                 <p className="text-xs text-[#9A8D82]">Amount</p>
                 <p className="font-semibold text-[#241710]">
                    LKR {selectedOrder.amount.toLocaleString()}
                 </p>
            </div>

            <div>
                  <p className="text-xs text-[#9A8D82]">Order Status</p>
                  <span className={`inline-block mt-2 text-xs font-semibold px-3 py-2 rounded-full ${getStatusStyle(selectedOrder.status)}`}>
                     {selectedOrder.status}
                  </span>
            </div>

            </div>

            <button
                 onClick={() => setSelectedOrder(null)}
                 className="mt-6 w-full rounded-full bg-[#241710] py-3 text-sm font-semibold text-white hover:bg-[#B77945] transition-colors"
            >
                 Close Details
            </button>

            </div>
            </div>
      )}



        </main>
        
  )
}

export default AdminDashboard
