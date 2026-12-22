const assert = require('node:assert/strict')
const http = require('node:http')
const { test } = require('node:test')
const express = require('express')
const Item = require('../models/Item')
const itemRoutes = require('../routes/ItemRoutes')

const startTestServer = () => {
  const app = express()
  app.use(express.json())
  app.use('/api/items', itemRoutes)

  return new Promise(resolve => {
    const server = app.listen(0, () => resolve(server))
  })
}

const request = (server, path, method = 'GET', body) =>
  new Promise((resolve, reject) => {
    const { port } = server.address()
    const payload = body === undefined ? undefined : JSON.stringify(body)
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        headers: payload
          ? {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload),
            }
          : {},
      },
      res => {
        const chunks = []
        res.on('data', chunk => chunks.push(chunk))
        res.on('end', () => {
          try {
            resolve({
              status: res.statusCode,
              body: JSON.parse(Buffer.concat(chunks).toString()),
            })
          } catch (error) {
            reject(error)
          }
        })
      }
    )

    req.on('error', reject)
    if (payload) req.write(payload)
    req.end()
  })

const withTestServer = async callback => {
  const server = await startTestServer()
  try {
    await callback(server)
  } finally {
    await new Promise((resolve, reject) => {
      server.close(error => (error ? reject(error) : resolve()))
    })
  }
}

const restoreMethod = (t, method, original) => {
  t.after(() => {
    Item[method] = original
  })
}

test('invalid report submissions return HTTP 400', async t => {
  const originalCreate = Item.create
  Item.create = async () => {
    throw new Error('Item.create should not be called for invalid input')
  }
  restoreMethod(t, 'create', originalCreate)

  await withTestServer(async server => {
    const response = await request(server, '/api/items', 'POST', {
      type: 'Lost',
      name: '',
      category: 'Accessories',
      description: 'Black wallet',
      location: 'Library',
      date: new Date().toISOString().slice(0, 10),
    })

    assert.equal(response.status, 400)
    assert.equal(response.body.success, false)
  })
})

test('valid report submissions return HTTP 201', async t => {
  const originalCreate = Item.create
  Item.create = async item => ({ ...item, _id: 'created-item-id' })
  restoreMethod(t, 'create', originalCreate)

  await withTestServer(async server => {
    const response = await request(server, '/api/items', 'POST', {
      type: 'Lost',
      name: 'Black wallet',
      category: 'Accessories',
      description: 'Black leather wallet',
      location: 'Library',
      date: new Date().toISOString().slice(0, 10),
    })

    assert.equal(response.status, 201)
    assert.equal(response.body.success, true)
    assert.equal(response.body.item._id, 'created-item-id')
  })
})

test('dashboard statistics return the expected structure', async t => {
  const originalCountDocuments = Item.countDocuments
  Item.countDocuments = async filter => {
    if (!filter) return 7
    if (filter.type === 'Lost') return 3
    if (filter.type === 'Found') return 4
    if (filter.status === 'Returned') return 1
    return 0
  }
  restoreMethod(t, 'countDocuments', originalCountDocuments)

  await withTestServer(async server => {
    const response = await request(server, '/api/items/stats')

    assert.equal(response.status, 200)
    assert.deepEqual(response.body, {
      success: true,
      stats: {
        totalItems: 7,
        lostItems: 3,
        foundItems: 4,
        returnedItems: 1,
      },
    })
  })
})

test('potential matches are sorted by descending score', async t => {
  const originalFind = Item.find
  const lostItem = {
    _id: 'lost-item',
    type: 'Lost',
    status: 'Open',
    name: 'Black wallet',
    category: 'Accessories',
    location: 'Library',
    date: '2024-01-01',
  }
  const lowerScoreFoundItem = {
    _id: 'found-lower-score',
    type: 'Found',
    status: 'Open',
    name: 'Black wallet',
    category: 'Accessories',
    location: 'Cafe',
    date: '2024-01-22',
  }
  const higherScoreFoundItem = {
    _id: 'found-higher-score',
    type: 'Found',
    status: 'Open',
    name: 'Black wallet',
    category: 'Accessories',
    location: 'Library',
    date: '2024-01-01',
  }
  Item.find = async () => [
    lowerScoreFoundItem,
    higherScoreFoundItem,
    lostItem,
  ]
  restoreMethod(t, 'find', originalFind)

  await withTestServer(async server => {
    const response = await request(server, '/api/items/matches')

    assert.equal(response.status, 200)
    assert.deepEqual(
      response.body.matches.map(match => match.score),
      [100, 60]
    )
    assert.deepEqual(
      response.body.matches.map(match => match.foundItem._id),
      ['found-higher-score', 'found-lower-score']
    )
  })
})
