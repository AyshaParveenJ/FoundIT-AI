
import { useState } from 'react'
import { Package, Upload, MapPin, Calendar, FileText } from 'lucide-react'
import toast from 'react-hot-toast'
import axios from 'axios'
export default function ReportItem() {
  const [formData, setFormData] = useState({
    type: 'Lost',
    name: '',
    category: '',
    description: '',
    location: '',
    date: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
  e.preventDefault()

  const { name, category, description, location, date } = formData

  if (
    !name.trim() ||
    !category ||
    !description.trim() ||
    !location.trim() ||
    !date
  ) {
    toast.error('Please fill in all required fields.')
    return
  }

  try {
    const response = await axios.post(
      'http://localhost:5000/api/items',
      formData
    )

    toast.success(response.data.message)

    setFormData({
      type: 'Lost',
      name: '',
      category: '',
      description: '',
      location: '',
      date: '',
    })
  } catch (error) {
    toast.error(
      error.response?.data?.message || 'Failed to submit item. Please try again.'
    )
  }
}

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <p className="text-sm font-semibold text-violet-600 mb-2">CREATE A REPORT</p>
        <h1 className="text-3xl font-bold text-[#17152B]">Report an Item</h1>
        <p className="text-gray-500 mt-2">
          Help reunite missing belongings with their owners.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 space-y-7">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">Report Type</label>
          <div className="grid grid-cols-2 gap-4">
            {['Lost', 'Found'].map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, type })}
                className={`py-4 rounded-xl border font-semibold transition ${
                  formData.type === type
                    ? 'border-violet-500 bg-violet-50 text-violet-700'
                    : 'border-gray-200 text-gray-500 hover:border-violet-300'
                }`}
              >
                {type === 'Lost' ? 'I Lost Something' : 'I Found Something'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Item Name *</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Black leather wallet"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 bg-white"
            >
              <option value="">Select category</option>
              {['Electronics', 'Accessories', 'Bags', 'Documents', 'Clothing', 'Personal Items', 'Others'].map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Describe the item, including its colour, brand or unique features..."
            className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500 resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <MapPin size={15} className="inline mr-1" /> Location *
            </label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Where was it lost or found?"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <Calendar size={15} className="inline mr-1" /> Date *
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              max={new Date().toISOString().split('T')[0]}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div className="border-t border-gray-100 pt-6 flex justify-end">
          <button
            type="submit"
            className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Submit Report
          </button>
        </div>
      </form>
    </div>
  )
}
