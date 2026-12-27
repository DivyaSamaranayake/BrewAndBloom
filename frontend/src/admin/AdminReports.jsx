
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  TrendingDown,
  ShoppingBag,
  DollarSign,
  Users,
  Download,
  CalendarDays,
  Coffee,
  FileText,
} from 'lucide-react'
import toast from 'react-hot-toast'

const salesData = {
  Weekly: [
    { day: 'Mon', revenue: 12500 },
    { day: 'Tue', revenue: 18200 },
    { day: 'Wed', revenue: 15400 },
    { day: 'Thu', revenue: 22100 },
    { day: 'Fri', revenue: 28500 },
    { day: 'Sat', revenue: 35200 },
    { day: 'Sun', revenue: 31000 },
  ],
  Monthly: [
    { day: 'Week 1', revenue: 85000 },
    { day: 'Week 2', revenue: 112000 },
    { day: 'Week 3', revenue: 98000 },
    { day: 'Week 4', revenue: 135000 },
  ],
  Yearly: [
    { day: 'Jan', revenue: 280000 },
    { day: 'Feb', revenue: 320000 },
    { day: 'Mar', revenue: 295000 },
    { day: 'Apr', revenue: 380000 },
    { day: 'May', revenue: 420000 },
    { day: 'Jun', revenue: 390000 },
    { day: 'Jul', revenue: 450000 },
    { day: 'Aug', revenue: 480000 },
    { day: 'Sep', revenue: 430000 },
    { day: 'Oct', revenue: 510000 },
    { day: 'Nov', revenue: 550000 },
    { day: 'Dec', revenue: 620000 },
  ],
}

const topProducts = [
  { name: 'Caramel Latte', sold: 245, revenue: 122500 },
  { name: 'Classic Cappuccino', sold: 198, revenue: 89100 },
  { name: 'Iced Mocha', sold: 176, revenue: 96800 },
  { name: 'Vanilla Cold Brew', sold: 154, revenue: 84700 },
  { name: 'Espresso', sold: 132, revenue: 39600 },
]

const recentSales = [
  { id: 'BB-100245', customer: 'Sarah Johnson', date: 'Dec 24, 2026', amount: 2450, status: 'Completed' },
  { id: 'BB-100246', customer: 'Michael Brown', date: 'Dec 24, 2026', amount: 1800, status: 'Completed' },
  { id: 'BB-100247', customer: 'Emily Davis', date: 'Dec 23, 2026', amount: 3200, status: 'Completed' },
  { id: 'BB-100248', customer: 'James Wilson', date: 'Dec 23, 2026', amount: 1450, status: 'Pending' },
  { id: 'BB-100249', customer: 'Olivia Martin', date: 'Dec 22, 2026', amount: 2800, status: 'Completed' },
]

function AdminReports() {
  const [period, setPeriod] = useState('Weekly')

  const currentData = salesData[period]
  const maxRevenue = Math.max(...currentData.map((item) => item.revenue))
  const totalPeriodRevenue = currentData.reduce(
    (total, item) => total + item.revenue,
    0
  )

  const handleExport = () => {
    window.print()
    toast.success('Choose Save as PDF in the print window to export your report.')
  }

  const formatCurrency = (amount) =>
    `LKR ${amount.toLocaleString('en-US')}`

  
const statsByPeriod = {
  Weekly: [
    { title: 'Total Revenue', value: 'LKR 162,900', change: '+12.5%', icon: DollarSign, positive: true },
    { title: 'Total Orders', value: '186', change: '+8.2%', icon: ShoppingBag, positive: true },
    { title: 'Total Customers', value: '142', change: '+5.4%', icon: Users, positive: true },
    { title: 'Average Order Value', value: 'LKR 876', change: '-2.1%', icon: TrendingUp, positive: false },
  ],
  Monthly: [
    { title: 'Total Revenue', value: 'LKR 430,000', change: '+15.8%', icon: DollarSign, positive: true },
    { title: 'Total Orders', value: '512', change: '+11.3%', icon: ShoppingBag, positive: true },
    { title: 'Total Customers', value: '386', change: '+9.6%', icon: Users, positive: true },
    { title: 'Average Order Value', value: 'LKR 840', change: '+3.2%', icon: TrendingUp, positive: true },
  ],
  Yearly: [
    { title: 'Total Revenue', value: 'LKR 5,145,000', change: '+22.4%', icon: DollarSign, positive: true },
    { title: 'Total Orders', value: '6,240', change: '+18.7%', icon: ShoppingBag, positive: true },
    { title: 'Total Customers', value: '2,856', change: '+14.2%', icon: Users, positive: true },
    { title: 'Average Order Value', value: 'LKR 825', change: '+4.1%', icon: TrendingUp, positive: true },
  ],
}

const stats = statsByPeriod[period]


  return (
    <div className="min-h-screen bg-[#F5EBDD] p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#B77945]">
              Performance Overview
            </p>
            <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#241710] md:text-4xl">
              Sales Reports
            </h1>
            <p className="mt-2 text-sm text-[#6B625B]">
              Track your revenue, orders and business performance.
            </p>
          </div>

          <button
            onClick={handleExport}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#241710] px-5 py-3 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-[#B77945] hover:shadow-lg"
          >
            <FileText size={18} />
              Export as PDF
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon

            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl border border-[#241710]/10 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="rounded-xl bg-[#F5EBDD] p-3 text-[#B77945]">
                    <Icon size={22} />
                  </div>

                  <span className={`flex items-center gap-1 text-xs font-semibold ${
                    stat.positive ? 'text-green-700' : 'text-red-600'
                  }`}>
                    {stat.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {stat.change}
                  </span>
                </div>

                <p className="text-sm text-[#81766D]">{stat.title}</p>
                <h2 className="mt-1 text-2xl font-bold text-[#241710]">
                  {stat.value}
                </h2>
              </motion.div>
            )
          })}
        </div>

        {/* Revenue Chart */}
        <div className="mb-8 rounded-2xl border border-[#241710]/10 bg-white p-5 shadow-sm md:p-7">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div>
  <h2 className="text-xl font-bold text-[#241710]">
    Revenue Overview
  </h2>

  <div className="mt-2 flex flex-wrap items-center gap-3">
  <p className="text-lg font-bold text-[#B77945]">
    {formatCurrency(totalPeriodRevenue)}
  </p>

  <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
    <TrendingUp size={13} />
    {period === 'Weekly' ? '+12.5%' : period === 'Monthly' ? '+15.8%' : '+22.4%'}
  </span>

  <span className="text-xs text-[#81766D]">
    Total {period} Revenue
  </span>
</div>
</div>
              <p className="mt-1 text-sm text-[#81766D]">
                 {period === 'Weekly'
                 ? 'Daily revenue performance for this week'
                 : period === 'Monthly'
                ? 'Weekly revenue performance for this month'
                : 'Monthly revenue performance for this year'}
              </p>
            </div>

            <div className="flex gap-2">
              {['Weekly', 'Monthly', 'Yearly'].map((item) => (
                <button
                  key={item}
                  onClick={() => setPeriod(item)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    period === item
                      ? 'bg-[#241710] text-white'
                      : 'bg-[#F5EBDD] text-[#6B625B] hover:bg-[#EBDCC8]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex h-64 items-end gap-3 border-b border-l border-[#241710]/10 px-2 pb-2 sm:gap-5">
            {currentData.map((item) => (
              <div
                key={item.day}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-[10px] font-semibold text-[#81766D] sm:text-xs">
                  {(item.revenue / 1000).toFixed(0)}k
                </span>

                <motion.div
                  initial={{ height: 0 }}
                  animate={{
                    height: `${(item.revenue / maxRevenue) * 75}%`,
                  }}
                  transition={{ duration: 0.6 }}
                  title={`${item.day}: ${formatCurrency(item.revenue)}`}
                  className={`w-full max-w-14 rounded-t-lg transition-colors duration-300 hover:bg-[#63734B] ${
                    item.revenue === maxRevenue
                      ? 'bg-[#63734B]'
                      : 'bg-[#B77945]'
                  }`}
                />

                <span className="whitespace-nowrap text-[10px] text-[#6B625B] sm:text-xs">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

          <div className="rounded-2xl border border-[#241710]/10 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#F5EBDD] p-3 text-[#B77945]">
                <Coffee size={22} />
              </div>
              <div>
                <h2 className="font-bold text-[#241710]">Top Selling Products</h2>
                <p className="text-xs text-[#81766D]">
                   Best performing products · {topProducts.reduce((total, product) => total + product.sold, 0).toLocaleString()} items sold
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {topProducts.map((product, index) => (
                <div key={product.name}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5EBDD] text-sm font-bold text-[#B77945]">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#241710]">
                          {product.name}
                        </p>
                        <p className="text-xs text-[#81766D]">
                          {product.sold} items sold
                        </p>
                      </div>
                    </div>

                    <span className="text-sm font-semibold text-[#241710]">
                      {formatCurrency(product.revenue)}
                    </span>
                  </div>

                  
<div>
  <div className="mb-2 flex items-center justify-between">
    <span className="text-xs text-[#81766D]">
      Sales performance
    </span>
    <span className="text-xs font-semibold text-[#B77945]">
      {Math.round((product.sold / topProducts[0].sold) * 100)}%
    </span>
  </div>

  <div className="h-2 overflow-hidden rounded-full bg-[#F5EBDD]">
    <motion.div
      initial={{ width: 0 }}
      animate={{
        width: `${(product.sold / topProducts[0].sold) * 100}%`,
      }}
      transition={{ duration: 0.7 }}
      className="h-full rounded-full bg-[#B77945]"
    />
  </div>
</div>

                </div>
              ))}
            </div>
          </div>

          {/* Recent Sales */}
          <div className="rounded-2xl border border-[#241710]/10 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#F5EBDD] p-3 text-[#B77945]">
                <FileText size={22} />
              </div>
              <div>
                <h2 className="font-bold text-[#241710]">Recent Sales</h2>
                <p className="text-xs text-[#81766D]">
                      Latest transactions · Total {formatCurrency(
                      recentSales.reduce((total, sale) => total + sale.amount, 0)
                    )}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {recentSales.map((sale) => (
                <div
                  key={sale.id}
                  className="flex flex-col justify-between gap-2 border-b border-[#241710]/10 pb-4 last:border-0 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#241710]">
                      {sale.customer}
                    </p>
                    <p className="text-xs text-[#81766D]">
                      {sale.id} · {sale.date}
                    </p>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-sm font-bold text-[#241710]">
                      {formatCurrency(sale.amount)}
                    </p>
                    
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    sale.status === 'Completed'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-orange-50 text-orange-700'
                    }`}>
                    {sale.status}
                  </span>

                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>


{/* Sales Performance Summary */}
<div className="mb-8 rounded-2xl border border-[#241710]/10 bg-white p-6 shadow-sm">
  <h2 className="mb-2 text-xl font-bold text-[#241710]">
    Sales Performance Summary
  </h2>

  <p className="mb-5 text-sm text-[#81766D]">
    Overview of your store performance for the selected {period.toLowerCase()} period.
  </p>

  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
    <div className="rounded-xl bg-[#F5EBDD] p-4">
      <p className="text-xs text-[#81766D]">Selected Period</p>
      <p className="mt-2 text-lg font-bold text-[#241710]">
        {period}
      </p>
    </div>

    <div className="rounded-xl bg-[#F5EBDD] p-4">
      <p className="text-xs text-[#81766D]">Total Revenue</p>
      <p className="mt-2 text-lg font-bold text-[#241710]">
        {formatCurrency(totalPeriodRevenue)}
      </p>
    </div>

    <div className="rounded-xl bg-[#F5EBDD] p-4">
      <p className="text-xs text-[#81766D]">Items Sold</p>
      <p className="mt-2 text-lg font-bold text-[#241710]">
        {topProducts.reduce((total, product) => total + product.sold, 0).toLocaleString()}
      </p>
    </div>
  </div>
</div>




        {/* Report Information */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#B77945]/20 bg-[#B77945]/10 p-5">
          <CalendarDays className="mt-1 shrink-0 text-[#B77945]" size={22} />
          <div>
            <h3 className="font-bold text-[#241710]">Report Information</h3>
            <p className="mt-1 text-sm leading-relaxed text-[#6B625B]">
              This report currently displays demonstration data. Once we connect
              the backend and database, these figures will be calculated from
              actual customer orders and sales records.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default AdminReports
