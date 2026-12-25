
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Search, Eye, X, Users, ShoppingBag,
  Mail, Phone, MapPin, UserCheck, UserX,
} from 'lucide-react'
import toast from 'react-hot-toast'

const initialCustomers = [
  {
    id: 1,
    name: 'Alex Morgan',
    email: 'alex@example.com',
    phone: '+94 77 123 4567',
    address: 'Colombo 03, Sri Lanka',
    joined: '2026-10-12',
    orders: 8,
    spent: 12500,
    status: 'Active',
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '+94 71 456 7890',
    address: 'Nugegoda, Sri Lanka',
    joined: '2026-10-20',
    orders: 5,
    spent: 8750,
    status: 'Active',
  },
  {
    id: 3,
    name: 'Daniel Smith',
    email: 'daniel@example.com',
    phone: '+94 76 555 1234',
    address: 'Maharagama, Sri Lanka',
    joined: '2026-11-02',
    orders: 3,
    spent: 5200,
    status: 'Active',
  },
  {
    id: 4,
    name: 'Emily Wilson',
    email: 'emily@example.com',
    phone: '+94 75 222 3344',
    address: 'Rajagiriya, Sri Lanka',
    joined: '2026-11-15',
    orders: 0,
    spent: 0,
    status: 'Inactive',
  },
  {
    id: 5,
    name: 'Michael Brown',
    email: 'michael@example.com',
    phone: '+94 72 888 9911',
    address: 'Battaramulla, Sri Lanka',
    joined: '2026-12-01',
    orders: 6,
    spent: 9400,
    status: 'Active',
  },
  {
    id: 6,
    name: 'Olivia Davis',
    email: 'olivia@example.com',
    phone: '+94 70 333 4455',
    address: 'Kotte, Sri Lanka',
    joined: '2026-12-05',
    orders: 2,
    spent: 3100,
    status: 'Active',
  },
]

const statusStyles = {
  Active: 'bg-green-100 text-green-700',
  Inactive: 'bg-gray-100 text-gray-600',
}

function AdminCustomers() {
  const [customers, setCustomers] = useState(initialCustomers)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)

    const matchesStatus =
      activeFilter === 'All' || customer.status === activeFilter

    return matchesSearch && matchesStatus
  })

  const activeCount = customers.filter(
    (customer) => customer.status === 'Active'
  ).length

  const totalOrders = customers.reduce(
    (total, customer) => total + customer.orders,
    0
  )

  const totalSpent = customers.reduce(
    (total, customer) => total + customer.spent,
    0
  )

  const toggleStatus = (customerId) => {
    const customer = customers.find((item) => item.id === customerId)
    const newStatus = customer.status === 'Active' ? 'Inactive' : 'Active'

    setCustomers((current) =>
      current.map((item) =>
        item.id === customerId
          ? { ...item, status: newStatus }
          : item
      )
    )

    setSelectedCustomer((current) =>
      current?.id === customerId
        ? { ...current, status: newStatus }
        : current
    )

    toast.success(`Customer marked as ${newStatus}.`)
  }

  const stats = [
    {
      label: 'Total Customers',
      value: customers.length,
      icon: Users,
      bg: 'bg-[#F5EBDD]',
      color: 'text-[#B77945]',
    },
    {
      label: 'Active Customers',
      value: activeCount,
      icon: UserCheck,
      bg: 'bg-green-50',
      color: 'text-green-600',
    },
    {
      label: 'Total Orders',
      value: totalOrders,
      icon: ShoppingBag,
      bg: 'bg-blue-50',
      color: 'text-blue-600',
    },
    {
      label: 'Total Customer Spending',
      value: `LKR ${totalSpent.toLocaleString()}`,
      icon: Users,
      bg: 'bg-purple-50',
      color: 'text-purple-600',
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
            Customer Management
          </h1>
          <p className="mt-2 text-sm text-[#75685F]">
            View customer information and manage customer accounts.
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
                <div className="flex items-center justify-between gap-3">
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
              placeholder="Search by customer name, email or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#E9DED2] bg-[#FDFBF8] py-3 pl-12 pr-4 text-sm outline-none focus:border-[#B77945]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Active', 'Inactive'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                  activeFilter === filter
                    ? 'bg-[#241710] text-white'
                    : 'bg-[#F5EBDD] text-[#75685F] hover:bg-[#E9D8C5]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="border-b border-[#F0E8DF] px-6 py-5">
            <h2 className="text-lg font-bold text-[#241710]">
              Registered Customers
            </h2>
            <p className="mt-1 text-xs text-[#9A8D82]">
              {filteredCustomers.length} customers found
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#FDFBF8] text-xs uppercase tracking-wider text-[#9A8D82]">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Orders</th>
                  <th className="px-6 py-4">Total Spent</th>
                  <th className="px-6 py-4">Joined</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F0E8DF]">
                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="transition hover:bg-[#FDFBF8]"
                  >
                    <td className="px-6 py-5">
                      <p className="text-sm font-semibold text-[#241710]">
                        {customer.name}
                      </p>
                      <p className="mt-1 text-xs text-[#9A8D82]">
                        {customer.email}
                      </p>
                    </td>

                    <td className="px-6 py-5 text-sm text-[#75685F]">
                      {customer.phone}
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-[#241710]">
                      {customer.orders}
                    </td>

                    <td className="px-6 py-5 text-sm font-semibold text-[#241710]">
                      LKR {customer.spent.toLocaleString()}
                    </td>

                    <td className="px-6 py-5 text-sm text-[#75685F]">
                      {customer.joined}
                    </td>

                    <td className="px-6 py-5">
                      <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[customer.status]}`}>
                        {customer.status}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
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

            {filteredCustomers.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Users size={35} className="mx-auto mb-4 text-[#B77945]" />
                <h3 className="font-bold text-[#241710]">
                  No customers found
                </h3>
                <p className="mt-2 text-sm text-[#75685F]">
                  Try another search or change the status filter.
                </p>
              </div>
            )}
          </div>
        </div>

        {selectedCustomer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 px-4 py-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl md:p-8"
            >
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B77945]">
                    Customer Profile
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[#241710]">
                    {selectedCustomer.name}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="rounded-full p-2 text-[#75685F] transition hover:bg-[#F5EBDD]"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="mb-6 space-y-4 rounded-xl bg-[#FDFBF8] p-5">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-[#B77945]" />
                  <div>
                    <p className="text-xs text-[#9A8D82]">Email Address</p>
                    <p className="text-sm font-semibold text-[#241710]">
                      {selectedCustomer.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-[#B77945]" />
                  <div>
                    <p className="text-xs text-[#9A8D82]">Phone Number</p>
                    <p className="text-sm font-semibold text-[#241710]">
                      {selectedCustomer.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-[#B77945]" />
                  <div>
                    <p className="text-xs text-[#9A8D82]">Address</p>
                    <p className="text-sm font-semibold text-[#241710]">
                      {selectedCustomer.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#F0E8DF] p-4">
                  <p className="text-xs text-[#9A8D82]">Total Orders</p>
                  <p className="mt-2 text-2xl font-bold text-[#241710]">
                    {selectedCustomer.orders}
                  </p>
                </div>

                <div className="rounded-xl border border-[#F0E8DF] p-4">
                  <p className="text-xs text-[#9A8D82]">Total Spent</p>
                  <p className="mt-2 text-lg font-bold text-[#241710]">
                    LKR {selectedCustomer.spent.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="mb-6 flex justify-between text-sm">
                <span className="text-[#75685F]">Registration Date</span>
                <span className="font-semibold text-[#241710]">
                  {selectedCustomer.joined}
                </span>
              </div>

              <div className="mb-6">
                <p className="mb-3 text-sm font-semibold text-[#241710]">
                  Account Status
                </p>
                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedCustomer.status]}`}>
                  {selectedCustomer.status}
                </span>
              </div>

              <button
                onClick={() => toggleStatus(selectedCustomer.id)}
                className={`flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition ${
                  selectedCustomer.status === 'Active'
                    ? 'bg-red-50 text-red-600 hover:bg-red-100'
                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                }`}
              >
                {selectedCustomer.status === 'Active' ? (
                  <>
                    <UserX size={17} />
                    Deactivate Customer
                  </>
                ) : (
                  <>
                    <UserCheck size={17} />
                    Activate Customer
                  </>
                )}
              </button>

              <button
                onClick={() => setSelectedCustomer(null)}
                className="mt-3 w-full rounded-full bg-[#241710] py-3 text-sm font-semibold text-white transition hover:bg-[#B77945]"
              >
                Close Profile
              </button>
            </motion.div>
          </div>
        )}

      </div>
    </div>
  )
}

export default AdminCustomers
