import { useEffect, useState } from 'react'
import axios from 'axios'
import { MapPin, Calendar, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SmartMatches() {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await axios.get(
          'http://localhost:5000/api/items/matches'
        )
        setMatches(response.data.matches)
      } catch (error) {
        toast.error('Failed to load smart matches.')
      } finally {
        setLoading(false)
      }
    }

    fetchMatches()
  }, [])

  if (loading) {
    return <p className="text-gray-500">Finding potential matches...</p>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#17152B]">
          Smart Matches
        </h1>
        <p className="text-gray-500 mt-1">
          Discover possible matches between lost and found items.
        </p>
      </div>

      {matches.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center">
          <Sparkles className="mx-auto text-purple-500 mb-3" size={35} />
          <h2 className="font-semibold text-lg">No matches found yet</h2>
          <p className="text-gray-500 mt-2">
            Report a Found item to discover potential matches.
          </p>
        </div>
      ) : (
        matches.map((match, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
          >
            <div className="flex justify-between items-center mb-5">
              <h2 className="font-semibold text-lg">Potential Match</h2>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                {match.score}% Match
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[match.lostItem, match.foundItem].map((item, i) => (
                <div key={item._id} className="bg-gray-50 rounded-xl p-4">
                  <p className={`text-sm font-semibold mb-3 ${
                    i === 0 ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {i === 0 ? 'LOST ITEM' : 'FOUND ITEM'}
                  </p>

                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {item.category}
                  </p>
                  <p className="text-gray-600 text-sm mt-3">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-4">
                    <MapPin size={15} />
                    {item.location}
                  </div>

                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-2">
                    <Calendar size={15} />
                    {new Date(item.date).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  )
}