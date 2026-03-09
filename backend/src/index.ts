import express from 'express'
import cors from 'cors'
import { connectDB } from './db/prisma.js'
import { productsRouter } from './api/products.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use('/api/products', productsRouter)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

async function start() {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
  })
}

start().catch(console.error)