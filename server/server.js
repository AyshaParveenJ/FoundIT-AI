
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const itemRoutes = require('./routes/itemRoutes')
require('dotenv').config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use('/api/items', itemRoutes)
// Test route
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'FoundIt AI Backend is running!',
  })
})

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully!')

    app.listen(PORT, () => {
      console.log(`FoundIt AI server running on port ${PORT}`)
    })
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message)
    process.exit(1)
  })
