const API_BASE = '/api'

export async function searchProducts(params: {
  q?: string
  category?: string
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  store?: string
  page?: number
  limit?: number
}) {
  const searchParams = new URLSearchParams()

  if (params.q) searchParams.set('q', params.q)
  if (params.category) searchParams.set('category', params.category)
  if (params.minPrice) searchParams.set('minPrice', String(params.minPrice))
  if (params.maxPrice) searchParams.set('maxPrice', String(params.maxPrice))
  if (params.inStock) searchParams.set('inStock', 'true')
  if (params.store) searchParams.set('store', params.store)
  if (params.page) searchParams.set('page', String(params.page))
  if (params.limit) searchParams.set('limit', String(params.limit))

  const url = `${API_BASE}/products?${searchParams.toString()}`
  const response = await fetch(url)
  return response.json()
}

export async function getProduct(id: string) {
  const response = await fetch(`${API_BASE}/products/${id}`)
  return response.json()
}