export interface Product {
  id: string
  name: string
  description?: string
  category: Category
  imageUrl?: string
  offers: Offer[]
  createdAt: string
  updatedAt: string
}

export interface Offer {
  id: string
  productId: string
  store: Store
  price: number
  oldPrice?: number
  inStock: boolean
  url: string
  updatedAt: string
}

export interface Store {
  id: string
  name: string
  url: string
  logoUrl?: string
  isActive: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  parentId?: string
  children?: Category[]
}

export interface SearchParams {
  query: string
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  inStockOnly?: boolean
  stores?: string[]
}

export interface SearchResult {
  products: Product[]
  total: number
  page: number
  pageSize: number
  facets: {
    categories: CategoryFacet[]
    stores: StoreFacet[]
    priceRange: { min: number; max: number }
  }
}

export interface CategoryFacet {
  category: Category
  count: number
}

export interface StoreFacet {
  store: Store
  count: number
}