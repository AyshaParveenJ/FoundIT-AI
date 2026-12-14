
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, MapPin, Calendar, Package, SlidersHorizontal } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Explore() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/items')
        setItems(response.data.items)
      } catch (error) {
        toast.error('Unable to load items.')
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  const filteredItems = items.filter(item => {
    const matchesSearch = `${item.name} ${item.category} ${item.location}`
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesFilter = filter === 'All' || item.type === filter

    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold text-violet-600 mb-2">
          DISCOVER ITEMS
        </p>
        <h1 className="text-3xl font-bold text-[#17152B]">Explore Items</h1>
        <p className="text-gray-500 mt-2">
          Search through reported lost and found belongings.
        </p>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by item name, category or location..."
            className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-violet-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-5">
          <SlidersHorizontal size={18} className="text-gray-400" />

          {['All', 'Lost', 'Found'].map(option => (
            <button
              key={option}
              onClick={() => setFilter(option)}
              className={`px-5 py-2 rounded-xl text-sm font-semibold transition ${
                filter === option
                  ? 'bg-violet-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-violet-50'
              }`}
            >
              {option}
            </button>
          ))}

          <span className="ml-auto text-sm text-gray-400">
            {filteredItems.length} items found
          </span>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-10">Loading items...</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div
                key={item._id}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-5">
                  <div className="w-12 h-12 bg-violet-50 text-violet-600 rounded-xl flex items-center justify-center">
                    <Package size={24} />
                  </div>

                  <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${
                    item.type === 'Lost'
                      ? 'bg-orange-50 text-orange-600'
                      : 'bg-blue-50 text-blue-600'
                  }`}>
                    {item.type}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[#17152B]">
                  {item.name}
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {item.category}
                </p>

                <p className="text-sm text-gray-600 mt-4">
                  {item.description}
                </p>

                <div className="border-t border-gray-100 mt-5 pt-4 space-y-3">
                  <p className="text-sm text-gray-500 flex items-center gap-2">
                    <MapPin size={16} /> {item.location}
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-2">
                    <Calendar size={16} />
                    {new Date(item.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="bg-white rounded-2xl p-12 text-center">
              <Package size={35} className="mx-auto text-gray-300 mb-3" />
              <h3 className="font-semibold text-gray-700">No items found</h3>
              <p className="text-sm text-gray-400 mt-2">
                Try another search or filter.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}
