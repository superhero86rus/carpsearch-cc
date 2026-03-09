import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { SearchBar } from '../components/search/SearchBar'
import { CategoryCard } from '../components/product/CategoryCard'
import { ProductCard } from '../components/product/ProductCard'
import { searchProducts } from '../services/api'
import type { Product } from '../types'
import './pages.css'

export function HomePage() {
  const [popularProducts, setPopularProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    searchProducts({ limit: 4 })
      .then(data => {
        setPopularProducts(data.products || [])
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="home">
      <section className="hero">
        <h1 className="hero__title">Найди лучшие товары для карповой ловли</h1>
        <p className="hero__subtitle">
          Сравнивай цены и наличие в десятках магазинов в одном месте
        </p>
        <SearchBar />
      </section>

      <section className="categories">
        <h2 className="section-title">Категории товаров</h2>
        <div className="categories__grid">
          <CategoryCard
            name="Удочки и катушки"
            slug="udochki"
            image="🎣"
            count={120}
          />
          <CategoryCard
            name="Прикормки и наживки"
            slug="prikormki"
            image="🌾"
            count={85}
          />
          <CategoryCard
            name="Экипировка"
            slug="ekipirovka"
            image="🎒"
            count={64}
          />
          <CategoryCard
            name="Лески и шнуры"
            slug="leski"
            image="🪢"
            count={92}
          />
          <CategoryCard
            name="Крючки и аксессуары"
            slug="kryuchki"
            image="🪝"
            count={78}
          />
          <CategoryCard
            name="Лодки и эхолоты"
            slug="lodki"
            image="🚤"
            count={23}
          />
        </div>
      </section>

      <section className="popular">
        <h2 className="section-title">Популярные товары</h2>
        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : (
          <div className="popular-products">
            {popularProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <section className="stores">
        <h2 className="section-title">Мы парсим магазины</h2>
        <div className="stores__list">
          <div className="store-badge">Kormoran</div>
          <div className="store-badge">FeederLove</div>
          <div className="store-badge">CarpShop</div>
        </div>
      </section>
    </div>
  )
}