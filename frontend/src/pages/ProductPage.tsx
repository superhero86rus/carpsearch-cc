import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getProduct } from '../services/api'
import type { Product } from '../types'
import './pages.css'

export function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError(false)

    getProduct(id)
      .then(data => {
        if (data.error) {
          setError(true)
        } else {
          setProduct(data)
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return <div className="loading">Загрузка...</div>
  }

  if (error || !product) {
    return <div className="empty">Товар не найден</div>
  }

  const sortedOffers = [...product.offers].sort((a, b) => a.price - b.price)
  const bestPrice = Math.min(...product.offers.map(o => o.price))

  return (
    <div className="product-page">
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link>
        <span>/</span>
        <Link to="/search">Товары</Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-page__main">
        <div className="product-page__gallery">
          <div className="product-page__image">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} />
            ) : (
              <span className="product-page__placeholder">🎣</span>
            )}
          </div>
        </div>

        <div className="product-page__info">
          <h1 className="product-page__name">{product.name}</h1>
          <p className="product-page__category">{product.category.name}</p>

          {product.description && (
            <p className="product-page__description">{product.description}</p>
          )}

          <div className="product-page__price-label">Лучшая цена</div>
          <div className="product-page__price">{bestPrice.toLocaleString()} ₽</div>

          <div className="product-page__offers">
            <h3 className="product-page__offers-title">Где купить</h3>
            {sortedOffers.map(offer => (
              <div key={offer.id} className={`offer-card ${!offer.inStock ? 'offer-card--out' : ''}`}>
                <div className="offer-card__store">
                  <span className="offer-card__store-name">{offer.store.name}</span>
                  {offer.inStock ? (
                    <span className="offer-card__stock">В наличии</span>
                  ) : (
                    <span className="offer-card__stock offer-card__stock--out">Нет в наличии</span>
                  )}
                </div>
                <div className="offer-card__price-block">
                  {offer.oldPrice && (
                    <span className="offer-card__old-price">{offer.oldPrice.toLocaleString()} ₽</span>
                  )}
                  <span className="offer-card__price">{offer.price.toLocaleString()} ₽</span>
                </div>
                <a
                  href={offer.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`offer-card__btn ${!offer.inStock ? 'offer-card__btn--disabled' : ''}`}
                >
                  Перейти
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}