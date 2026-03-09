import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/product/ProductCard'
import { FilterPanel } from '../components/search/FilterPanel'
import { searchProducts } from '../services/api'
import type { Product, SearchResult } from '../types'
import './pages.css'

export function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const category = searchParams.get('category') || ''

  const [results, setResults] = useState<SearchResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 100000,
    inStock: false,
    store: ''
  })

  useEffect(() => {
    setLoading(true)
    searchProducts({
      q: query,
      category,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      inStock: filters.inStock,
      store: filters.store || undefined
    })
      .then(data => setResults(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [query, category, filters])

  const title = query
    ? `Результаты поиска: "${query}"`
    : category
    ? `Категория: ${category}`
    : 'Все товары'

  return (
    <div className="search-page">
      <h1 className="page-title">{title}</h1>

      <div className="search-page__layout">
        <aside className="search-page__sidebar">
          <FilterPanel onChange={setFilters} />
        </aside>

        <div className="search-page__results">
          {loading ? (
            <div className="loading">Загрузка...</div>
          ) : results?.products.length === 0 ? (
            <div className="empty">
              <p>Ничего не найдено</p>
              <p className="empty__hint">Попробуйте изменить параметры поиска</p>
            </div>
          ) : (
            <>
              <p className="search-page__count">Найдено: {results?.total || 0} товаров</p>
              <div className="products-grid">
                {results?.products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}