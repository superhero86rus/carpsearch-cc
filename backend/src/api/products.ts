import { Router } from 'express'
import { prisma } from '../db/prisma.js'

export const productsRouter = Router()

// GET /api/products - Поиск товаров
productsRouter.get('/', async (req, res) => {
  try {
    const { q, category, minPrice, maxPrice, inStock, store, page = '1', limit = '20' } = req.query

    const where: any = {}

    // Поиск по названию
    if (q) {
      where.name = {
        contains: String(q)
      }
    }

    // Фильтр по категории
    if (category) {
      where.category = {
        slug: String(category)
      }
    }

    // Фильтр по наличию
    if (inStock === 'true') {
      where.offers = {
        some: { inStock: true }
      }
    }

    // Фильтр по магазину
    if (store) {
      where.offers = {
        some: { store: { name: { contains: String(store) } } }
      }
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string)
    const take = parseInt(limit as string)

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take,
        include: {
          category: true,
          offers: {
            include: { store: true }
          }
        },
        orderBy: { updatedAt: 'desc' }
      }),
      prisma.product.count({ where })
    ])

    // Фильтрация по цене после получения (так как цена в offers)
    let filteredProducts = products
    if (minPrice || maxPrice) {
      filteredProducts = products.filter(p => {
        const prices = p.offers.map(o => o.price)
        const min = Math.min(...prices)
        if (minPrice && min < Number(minPrice)) return false
        if (maxPrice && min > Number(maxPrice)) return false
        return true
      })
    }

    res.json({
      products: filteredProducts,
      total,
      page: parseInt(page as string),
      pageSize: parseInt(limit as string)
    })
  } catch (error) {
    console.error('Search error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// GET /api/products/:id - Получить товар по ID
productsRouter.get('/:id', async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: {
        category: true,
        offers: {
          include: { store: true }
        }
      }
    })

    if (!product) {
      return res.status(404).json({ error: 'Product not found' })
    }

    res.json(product)
  } catch (error) {
    console.error('Get product error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})