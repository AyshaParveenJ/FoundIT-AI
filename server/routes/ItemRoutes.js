
const express = require('express')
const router = express.Router()
const Item = require('../models/Item')

// GET: Fetch all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: items.length,
      items,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch items.',
      error: error.message,
    })
  }
})

// POST: Create a new item
router.post('/', async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required and valid fields.',
      })
    }

    const { type, name, category, description, location, date } = req.body
    const validCategories = [
      'Electronics',
      'Accessories',
      'Bags',
      'Documents',
      'Clothing',
      'Personal Items',
      'Others',
    ]
    const normalizedCategory =
      typeof category === 'string' ? category.trim() : ''
    const parsedDate =
      typeof date === 'string' ? new Date(`${date}T00:00:00.000Z`) : null
    const validDate =
      typeof date === 'string' &&
      /^\d{4}-\d{2}-\d{2}$/.test(date) &&
      !Number.isNaN(parsedDate.getTime()) &&
      parsedDate.toISOString().slice(0, 10) === date &&
      date <= new Date().toISOString().slice(0, 10)

    if (
      typeof type !== 'string' ||
      !['Lost', 'Found'].includes(type) ||
      typeof name !== 'string' ||
      !name.trim() ||
      !validCategories.includes(normalizedCategory) ||
      typeof description !== 'string' ||
      !description.trim() ||
      typeof location !== 'string' ||
      !location.trim() ||
      !validDate
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required and valid fields.',
      })
    }

    const newItem = await Item.create({
      type,
      name,
      category: normalizedCategory,
      description,
      location,
      date,
    })

    res.status(201).json({
      success: true,
      message: 'Item reported successfully!',
      item: newItem,
    })
  } catch (error) {
    const isValidationError =
      error.name === 'ValidationError' || error.name === 'CastError'
    res.status(isValidationError ? 400 : 500).json({
      success: false,
      message: isValidationError
        ? 'Please provide all required and valid fields.'
        : 'Failed to create item.',
      error: error.message,
    })
  }
})

// GET: Smart matches
// GET: Smart matches
router.get('/matches', async (req, res) => {
  try {
    const items = await Item.find({ status: 'Open' })

    const lostItems = items.filter(item => item.type === 'Lost')
    const foundItems = items.filter(item => item.type === 'Found')

    const matches = []

    const getWords = (value) =>
      new Set(
        value.toLowerCase()
          .split(/\W+/)
          .filter(word => word.length > 0)
      )

    const similarity = (first, second) => {
      const firstWords = getWords(first)
      const secondWords = getWords(second)

      const common = [...firstWords].filter(
        word => secondWords.has(word)
      ).length

      const total = new Set([
        ...firstWords,
        ...secondWords,
      ]).size

      return total ? common / total : 0
    }

    for (const lost of lostItems) {
      for (const found of foundItems) {
        let score = 0

        // Item name similarity: 30 points
        score += similarity(lost.name, found.name) * 30

        // Category: 20 points
        if (
          lost.category.trim().toLowerCase() ===
          found.category.trim().toLowerCase()
        ) {
          score += 20
        }

        // Location: 20 points
        if (
          lost.location.trim().toLowerCase() ===
          found.location.trim().toLowerCase()
        ) {
          score += 20
        }

        // Date: 10 points
        const daysDifference = Math.abs(
          new Date(lost.date) - new Date(found.date)
        ) / (1000 * 60 * 60 * 24)

        if (daysDifference <= 1) {
          score += 10
        } else if (daysDifference <= 7) {
          score += 5
        }

        // Description similarity: 20 points
        score += similarity(
          lost.description,
          found.description
        ) * 20

        if (score >= 50) {
          matches.push({
            lostItem: lost,
            foundItem: found,
            score: Math.round(score),
          })
        }
      }
    }

    matches.sort((a, b) => b.score - a.score)

    res.status(200).json({
      success: true,
      count: matches.length,
      matches,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to find matches.',
      error: error.message,
    })
  }
})
// GET: Dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const [totalItems, lostItems, foundItems, returnedItems] =
      await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ type: 'Lost' }),
        Item.countDocuments({ type: 'Found' }),
        Item.countDocuments({ status: 'Returned' }),
      ])

    res.status(200).json({
      success: true,
      stats: {
        totalItems,
        lostItems,
        foundItems,
        returnedItems,
      },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics.',
      error: error.message,
    })
  }
})

// GET: Weekly activity statistics
router.get('/weekly-stats', async (req, res) => {
  try {
    const startOfWeek = new Date()
    startOfWeek.setHours(0, 0, 0, 0)
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay())

    const weeklyStats = await Item.aggregate([
      {
        $match: {
          createdAt: { $gte: startOfWeek },
        },
      },
      {
        $group: {
          _id: {
            day: { $dayOfWeek: '$createdAt' },
            type: '$type',
          },
          count: { $sum: 1 },
        },
      },
    ])

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    const activity = days.map((day, index) => {
      const dayNumber = index + 1

      const lost = weeklyStats.find(
        item => item._id.day === dayNumber && item._id.type === 'Lost'
      )

      const found = weeklyStats.find(
        item => item._id.day === dayNumber && item._id.type === 'Found'
      )

      return {
        day,
        lost: lost?.count || 0,
        found: found?.count || 0,
      }
    })

    res.status(200).json({
      success: true,
      activity,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch weekly activity.',
      error: error.message,
    })
  }
})
// PATCH: Update an item's status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body

    if (!['Open', 'Matched', 'Returned'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be Open, Matched, or Returned.',
      })
    }

    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Item status updated successfully!',
      item,
    })
  } catch (error) {
    res.status(error.name === 'CastError' ? 400 : 500).json({
      success: false,
      message: 'Failed to update item status.',
    })
  }
})
module.exports = router
