
import { Link, useLocation } from 'react-router-dom'
import { Bell, Plus, ChevronRight } from 'lucide-react'

const pageTitles = {
  '/': 'Dashboard',
  '/explore': 'Explore Items',
  '/report': 'Report an Item',
  '/matches': 'Smart Matches',
  '/my-reports': 'My Reports',
}

export default function Header() {
  const location = useLocation()
  const title = pageTitles[location.pathname] || 'FoundIt'

  return (
    <header className="h-[88px] bg-white border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-20">

      <div>
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
          <span>Workspace</span>
          <ChevronRight size={14} />
          <span className="text-violet-600 font-semibold">{title}</span>
        </div>

        <h2 className="text-2xl font-bold text-[#17152B]">
          {title}
        </h2>
      </div>

      <div className="flex items-center gap-6">

        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2.5 rounded-xl hover:bg-gray-50 transition"
        >
          <Bell size={21} className="text-gray-500" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-violet-500" />
        </button>

        <div className="h-10 w-px bg-gray-200" />

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Welcome back!
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Let's find what's missing.
            </p>
          </div>

          <div className="w-11 h-11 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-bold border-2 border-white shadow-sm">
            A
          </div>
        </div>

        <Link
          to="/report"
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-xl text-sm font-semibold shadow-sm hover:shadow-md transition-all"
        >
          <Plus size={18} />
          Report Item
        </Link>

      </div>
    </header>
  )
}
