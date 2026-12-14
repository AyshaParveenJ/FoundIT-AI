
import {
  Package,
  Search,
  Sparkles,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  MapPin,
  Plus,
  ArrowRight,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import { Link } from 'react-router-dom'

const stats = [
  {
    title: 'Total Lost Items',
    value: '128',
    change: '+12%',
    icon: Search,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    title: 'Found Items',
    value: '96',
    change: '+8%',
    icon: Package,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Smart Matches',
    value: '42',
    change: '+18%',
    icon: Sparkles,
    color: 'bg-violet-100 text-violet-600',
  },
  {
    title: 'Items Returned',
    value: '35',
    change: '+10%',
    icon: CheckCircle,
    color: 'bg-green-100 text-green-600',
  },
]

const activityData = [
  { day: 'Mon', lost: 12, found: 8 },
  { day: 'Tue', lost: 18, found: 14 },
  { day: 'Wed', lost: 10, found: 16 },
  { day: 'Thu', lost: 22, found: 18 },
  { day: 'Fri', lost: 16, found: 12 },
  { day: 'Sat', lost: 25, found: 20 },
  { day: 'Sun', lost: 19, found: 24 },
]

const recentItems = [
  {
    name: 'Black Leather Wallet',
    category: 'Accessories',
    location: 'Library, Block A',
    date: 'Dec 13, 2026',
    type: 'Lost',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    name: 'Wireless Earbuds',
    category: 'Electronics',
    location: 'College Canteen',
    date: 'Dec 12, 2026',
    type: 'Found',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    name: 'Blue Water Bottle',
    category: 'Personal Items',
    location: 'Sports Ground',
    date: 'Dec 11, 2026',
    type: 'Lost',
    color: 'bg-orange-100 text-orange-600',
  },
]

export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome section */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm text-violet-600 font-semibold mb-2">
            MONDAY, DECEMBER 14, 2026
          </p>
          <h1 className="text-3xl font-bold text-[#17152B]">
            Welcome to FoundIt 👋
          </h1>
          <p className="text-gray-500 mt-2">
            Here's what's happening with lost and found items.
          </p>
        </div>

        <Link
          to="/report"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-violet-600 text-white rounded-xl font-semibold hover:bg-violet-700 transition"
        >
          <Plus size={19} />
          Report an Item
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
            >
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon size={23} />
                </div>

                <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
                  <ArrowUpRight size={15} />
                  {stat.change}
                </span>
              </div>

              <p className="text-sm text-gray-500">{stat.title}</p>
              <h2 className="text-3xl font-bold text-[#17152B] mt-2">
                {stat.value}
              </h2>
            </div>
          )
        })}
      </section>

      {/* Chart and smart matches */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        <div className="xl:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold">Activity Overview</h2>
              <p className="text-sm text-gray-400 mt-1">
                Lost and found reports this week
              </p>
            </div>
            <span className="text-xs bg-violet-50 text-violet-700 px-3 py-2 rounded-lg">
              This week
            </span>
          </div>

          <div className="w-full h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="lostGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="foundGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EEEEF4" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="lost" stroke="#8B5CF6" fill="url(#lostGradient)" strokeWidth={3} />
                <Area type="monotone" dataKey="found" stroke="#38BDF8" fill="url(#foundGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center gap-6 mt-4 text-sm">
            <span className="flex items-center gap-2 text-gray-500">
              <span className="w-3 h-3 rounded-full bg-violet-500" />
              Lost Items
            </span>
            <span className="flex items-center gap-2 text-gray-500">
              <span className="w-3 h-3 rounded-full bg-sky-400" />
              Found Items
            </span>
          </div>
        </div>

        {/* Smart matching card */}
        <div className="bg-gradient-to-br from-[#211A43] to-[#49318A] rounded-2xl p-7 text-white flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center mb-6">
              <Sparkles size={25} />
            </div>

            <p className="text-sm text-violet-200">Smart Matching</p>
            <h2 className="text-4xl font-bold mt-3">42</h2>
            <p className="text-sm text-violet-200 mt-2">
              Potential matches identified
            </p>

            <div className="mt-8 p-4 rounded-xl bg-white/10">
              <p className="text-sm font-semibold">A possible match!</p>
              <p className="text-xs text-violet-200 mt-2">
                Your lost wallet may match a recently reported found item.
              </p>
            </div>
          </div>

          <Link
            to="/matches"
            className="mt-8 flex items-center justify-between text-sm font-semibold hover:text-violet-200"
          >
            Explore smart matches
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Recent reports */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

        <div className="p-6 flex items-center justify-between border-b border-gray-100">
          <div>
            <h2 className="text-lg font-bold">Recent Reports</h2>
            <p className="text-sm text-gray-400 mt-1">
              Latest lost and found submissions
            </p>
          </div>

          <Link
            to="/explore"
            className="text-sm font-semibold text-violet-600 flex items-center gap-2"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="divide-y divide-gray-100">
          {recentItems.map((item) => (
            <div
              key={item.name}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.color}`}>
                  <Package size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#17152B]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {item.category} · {item.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                  item.type === 'Lost'
                    ? 'bg-orange-50 text-orange-600'
                    : 'bg-blue-50 text-blue-600'
                }`}>
                  {item.type}
                </span>

                <span className="text-xs text-gray-400">
                  {item.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
