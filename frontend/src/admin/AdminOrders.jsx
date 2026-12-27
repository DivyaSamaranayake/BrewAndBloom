
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Search, Eye, X, Package, Clock, Truck,
  CheckCircle, XCircle, ShoppingBag,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useLocation, useNavigate } from 'react-router-dom'

const initialOrders = [
  {
    id: 'BB-100245',
    customer: 'Alex Morgan',
    email: 'alex@example.com',
    phone: '+94 77 123 4567',
    date: '2026-12-20',
    items: [
      { name: 'Caramel Latte', size: 'Medium', quantity: 2, price: 950 },
      { name: 'Iced Mocha', size: 'Large', quantity: 1, price: 1250 },
    ],
    total: 3500,
    payment: 'Cash on Delivery',
    status: 'Delivered',
    address: 'Colombo 03, Sri Lanka',
  },
  {
    id: 'BB-100246',
    customer: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '+94 71 456 7890',
    date: '2026-12-21',
    items: [
      { name: 'Cappuccino', size: 'Medium', quantity: 2, price: 850 },
    ],
    total: 2050,
    payment: 'Cash on Delivery',
    status: 'Processing',
    address: 'Nugegoda, Sri Lanka',
  },
  {
    id: 'BB-100247',
    customer: 'Daniel Smith',
    email: 'daniel@example.com',
    phone: '+94 76 555 1234',
    date: '2026-12-22',
    items: [
      { name: 'Vanilla Cold Brew', size: 'Large', quantity: 1, price: 1100 },
      { name: 'Americano', size: 'Small', quantity: 1, price: 700 },
    ],
    total: 2150,
    payment: 'Card Payment',
    status: 'Pending',
    address: 'Maharagama, Sri Lanka',
  },
  {
    id: 'BB-100248',
    customer: 'Emily Wilson',
    email: 'emily@example.com',
    phone: '+94 75 222 3344',
    date: '2026-12-23',
    items: [
      { name: 'Special Matcha Latte', size: 'Medium', quantity: 2, price: 1200 },
    ],
    total: 2750,
    payment: 'Cash on Delivery',
    status: 'Shipped',
    address: 'Rajagiriya, Sri Lanka',
  },
  {
    id: 'BB-100249',
    customer: 'Michael Brown',
    email: 'michael@example.com',
    phone: '+94 72 888 9911',
    date: '2026-12-24',
    items: [
      { name: 'Iced Mocha', size: 'Medium', quantity: 1, price: 1050 },
    ],
    total: 1400,
    payment: 'Card Payment',
    status: 'Cancelled',
    address: 'Battaramulla, Sri Lanka',
  },
]

const statusStyles = {
  Pending: 'bg-amber-100 text-amber-700',
  Processing: 'bg-blue-100 text-blue-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Delivered: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
}

function AdminOrders() {
  const [orders, setOrders] = useState(initialOrders)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
  const selectedOrderId = location.state?.selectedOrderId

  if (selectedOrderId) {
    const matchingOrder = orders.find(
      (order) => order.id === selectedOrderId
    )

    if (matchingOrder) {
      setSelectedOrder(matchingOrder)
    }

    navigate(location.pathname, {
      replace: true,
      state: null,
    })
  }
}, [location.state, location.pathname, orders, navigate])

  const filters = [
    'All',
    'Pending',
    'Processing',
    'Shipped',
    'Delivered',
    'Cancelled',
  ]

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      activeFilter === 'All' || order.status === activeFilter

    return matchesSearch && matchesStatus
  })

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((current) =>
      current.map((order) =>
        order.id === orderId
          ? { ...order, status: newStatus }
          : order
      )
    )

    setSelectedOrder((current) =>
      current?.id === orderId
        ? { ...current, status: newStatus }
        : current
    )

    toast.success(`Order status updated to ${newStatus}.`)
  }

  const statusCount = (status) =>
    orders.filter((order) => order.status === status).length

  const totalRevenue = orders
    .filter((order) => order.status === 'Delivered')
    .reduce((total, order) => total + order.total, 0)

  const stats = [
    {
      label: 'Total Orders',
      value: orders.length,
      icon: ShoppingBag,
      color: 'text-[#B77945]',
      bg: 'bg-[#F5EBDD]',
    },
    {
      label: 'Pending Orders',
      value: statusCount('Pending'),
      icon: Clock,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      label: 'Processing',
      value: statusCount('Processing'),
      icon: Package,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      label: 'Delivered Revenue',
      value: `LKR ${totalRevenue.toLocaleString()}`,
      icon: CheckCircle,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
  ]

  return (
    <div className="min-h-screen bg-[#F5EBDD] px-5 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#B77945]">
            Brew & Bloom Administration
          </p>
          <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#241710] md:text-4xl">
            Order Management
          </h1>
          <p className="mt-2 text-sm text-[#75685F]">
            Track customer orders and manage their delivery progress.
          </p>
        </div>

        <div className="mb-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="rounded-2xl bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[#75685F]">{stat.label}</p>
                    <h2 className="mt-2 text-2xl font-bold text-[#241710]">
                      {stat.value}
                    </h2>
                  </div>
                  <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                    <Icon size={23} />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
          <div className="relative mb-5">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8D82]"
            />
            <input
              type="text"
              placeholder="Search by order number or customer..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#E9DED2] bg-[#FDFBF8] py-3 pl-12 pr-4 text-sm outline-none focus:border-[#B77945]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? 'bg-[#241710] text-white'
                    : 'bg-[#F5EBDD] text-[#75685F] hover:bg-[#E9D8C5]'
                }`}
              >
                {filter}
                {filter !== 'All' && (
                  <span className="ml-1">
                    ({statusCount(filter)})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-[#F0E8DF] px-6 py-5">
            <h2 className="text-lg font-bold text-[#241710]">
              Customer Orders
            </h2>
            <p className="mt-1 text-xs text-[#9A8D82]">
              {filteredOrders.length} orders found
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#FDFBF8] text-xs uppercase tracking-wider text-[#9A8D82]">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Payment</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0E8DF]">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="transition hover:bg-[#FDFBF8]">
                    <td className="px-6 py-5 text-sm font-bold text-[#241710]">
                      {order.id}
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-semibold text-[#241710]">
                        {order.customer}
                      </p>
                      <p className="mt-1 text-xs text-[#9A8D82]">
                        {order.email}
                      </p>
                    </td>
                    <td className="px-6 py-5 text-sm text-[#75685F]">
                      {order.date}
                    </td>
                    <td className="px-6 py-5 text-sm font-semibold text-[#241710]">
                      LKR {order.total.toLocaleString()}
                    </td>
                    <td className="px-6 py-5 text-xs text-[#75685F]">
                      {order.payment}
                    </td>
                    <td className="px-6 py-5">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[order.status]}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="flex items-center gap-2 rounded-lg bg-[#F5EBDD] px-3 py-2 text-xs font-semibold text-[#241710] transition hover:bg-[#E9D8C5]"
                      >
                        <Eye size={15} />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <div className="px-5 py-16 text-center">
                <ShoppingBag size={35} className="mx-auto mb-4 text-[#B77945]" />
                <h3 className="font-bold text-[#241710]">No orders found</h3>
                <p className="mt-2 text-sm text-[#75685F]">
                  Try changing your search or status filter.
                </p>
              </div>
            )}
          </div>
        </div>

        {selectedOrder && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 px-4 py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B77945]">
                    Order Details
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[#241710]">
                    {selectedOrder.id}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="rounded-full p-2 text-[#75685F] transition hover:bg-[#F5EBDD]"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="mb-6 grid gap-5 rounded-xl bg-[#FDFBF8] p-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#9A8D82]">Customer</p>
                  <p className="mt-1 font-semibold text-[#241710]">
                    {selectedOrder.customer}
                  </p>
                  <p className="mt-1 text-sm text-[#75685F]">
                    {selectedOrder.email}
                  </p>
                  <p className="mt-1 text-sm text-[#75685F]">
                    {selectedOrder.phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#9A8D82]">Delivery Address</p>
                  <p className="mt-1 text-sm font-semibold text-[#241710]">
                    {selectedOrder.address}
                  </p>
                  <p className="mt-2 text-xs text-[#9A8D82]">Order Date</p>
                  <p className="mt-1 text-sm text-[#241710]">
                    {selectedOrder.date}
                  </p>
                </div>
              </div>

              <h3 className="mb-3 font-bold text-[#241710]">
                Ordered Products
              </h3>

              <div className="mb-6 space-y-3">
                {selectedOrder.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-xl border border-[#F0E8DF] p-4"
                  >
                    <div>
                      <p className="font-semibold text-[#241710]">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-[#9A8D82]">
                        {item.size} · Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-[#241710]">
                      LKR {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mb-6 space-y-3 border-t border-[#F0E8DF] pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#75685F]">Payment Method</span>
                  <span className="font-semibold text-[#241710]">
                    {selectedOrder.payment}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#75685F]">Order Total</span>
                  <span className="text-lg font-bold text-[#241710]">
                    LKR {selectedOrder.total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <label className="mb-2 block text-sm font-semibold text-[#241710]">
                  Update Order Status
                </label>
                <select
                  value={selectedOrder.status}
                  onChange={(e) =>
                    updateOrderStatus(selectedOrder.id, e.target.value)
                  }
                  className="w-full rounded-xl border border-[#E9DED2] bg-white px-4 py-3 text-sm outline-none focus:border-[#B77945]"
                >
                  {filters.slice(1).map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 rounded-xl bg-[#F5EBDD] p-4 text-xs text-[#75685F]">
                <Truck size={18} className="shrink-0 text-[#B77945]" />
                Updating the status changes the order record displayed in this demo.
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="mt-6 w-full rounded-full bg-[#241710] py-3 text-sm font-semibold text-white transition hover:bg-[#B77945]"
              >
                Close Details
              </button>
            </motion.div>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminOrders
