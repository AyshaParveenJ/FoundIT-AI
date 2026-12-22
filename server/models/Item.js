
const mongoose = require('mongoose')

const itemSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['Lost', 'Found'],
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: [
        'Electronics',
        'Accessories',
        'Bags',
        'Documents',
        'Clothing',
        'Personal Items',
        'Others',
      ],
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['Open', 'Matched', 'Returned'],
      default: 'Open',
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Item', itemSchema)
