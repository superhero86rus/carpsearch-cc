import { Link } from 'react-router-dom'
import type { Product } from '../types'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const cheapestOffer = product.offers.reduce((min, offer) =>
    offer.price < min.price ? offer : min, product.offers[0])

  const bestPrice = Math.min(...product.offers.map(o => o.price))
  const storesCount = product.offers.length
  const inStockCount = product.offers.filter(o => o.inStock).length

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card__image">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} />
        ) : (
          <span className="product-card__placeholder">🎣</span>
        )}
      </div>

      <div className="product-card__content">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__category">{product.category.name}</p>

        <div className="product-card__prices">
          <span className="product-card__price">{bestPrice.toLocaleString()} ₽</span>
          {cheapestOffer.oldPrice && (
            <span className="product-card__old-price">{cheapestOffer.oldPrice.toLocaleString()} ₽</span>
          )}
        </div>

        <div className="product-card__meta">
          <span className="product-card__stores">{storesCount} магазин{storesCount > 1 ? 'а' : ''}</span>
          {inStockCount > 0 && (
            <span className="product-card__stock">{inStockCount} в наличии</span>
          )}
        </div>
      </div>
    </Link>
  )
}