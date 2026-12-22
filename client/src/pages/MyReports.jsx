import { useEffect, useState } from 'react'
import axios from 'axios'
import { MapPin, Calendar, Package } from 'lucide-react'
import toast from 'react-hot-toast'

export default function MyReports() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/items')
        setItems(response.data.items)
      } catch (error) {
        toast.error('Failed to load reports.')
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  const updateStatus = async (id, status) => {
    setUpdatingId(id)

    try {
      const response = await axios.patch(
        `http://localhost:5000/api/items/${id}/status`,
        { status }
      )

      setItems((previousItems) =>
        previousItems.map((item) =>
          item._id === id ? response.data.item : item
        )
      )

      toast.success('Status updated successfully!')
    } catch (error) {
      toast.error('Failed to update status.')
    } finally {
      setUpdatingId(null)
    }
  }

  if (loading) {
    return <p className="text-gray-500">Loading reports...</p>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#17152B]">My Reports</h1>
        <p className="mt-1 text-gray-500">
          View all submitted lost and found reports.
        </p>
      </div>

      <div className="flex gap-4">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Reports</p>
          <h2 className="mt-2 text-2xl font-bold">{items.length}</h2>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl bg-white p-12 text-center">
          <Package className="mx-auto mb-3 text-gray-400" size={40} />
          <h2 className="text-lg font-semibold">No reports yet</h2>
          <p className="mt-2 text-sm text-gray-500">
            Your submitted reports will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    item.type === 'Lost'
                      ? 'bg-red-50 text-red-600'
                      : 'bg-green-50 text-green-600'
                  }`}>
                    {item.type}
                  </span>
                  <h2 className="mt-3 text-lg font-bold text-[#17152B]">
                    {item.name}
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-600">
                  {item.status}
                </span>
              </div>

              <p className="mt-4 text-sm text-gray-600">
                {item.description}
              </p>

              <div className="mt-5 space-y-2 text-sm text-gray-500">
                <p className="flex items-center gap-2">
                  <MapPin size={16} /> {item.location}
                </p>
                <p className="flex items-center gap-2">
                  <Calendar size={16} />
                  {new Date(item.date).toLocaleDateString()}
                </p>
              </div>

              <div className="mt-5 border-t border-gray-100 pt-4">
                <label
                  htmlFor={`status-${item._id}`}
                  className="mb-2 block text-sm font-medium text-gray-600"
                >
                  Update Status
                </label>
                <select
                  id={`status-${item._id}`}
                  value={item.status}
                  disabled={updatingId !== null}
                  onChange={(event) =>
                    updateStatus(item._id, event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-[#17152B] disabled:opacity-60"
                >
                  <option value="Open">Open</option>
                  <option value="Matched">Matched</option>
                  <option value="Returned">Returned</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}