import { CategoryCard } from '../components/product/CategoryCard'
import './pages.css'

export function CategoriesPage() {
  const categories = [
    { name: 'Удочки и катушки', slug: 'udochki-katuschki', image: '🎣', count: 120 },
    { name: 'Прикормки и наживки', slug: 'prikormki-nazhivki', image: '🌾', count: 85 },
    { name: 'Экипировка', slug: 'ekipirovka', image: '🎒', count: 64 },
    { name: 'Лески и шнуры', slug: 'leski-shnury', image: '🪢', count: 92 },
    { name: 'Крючки и аксессуары', slug: 'kryuchki-akccessuary', image: '🪝', count: 78 },
    { name: 'Лодки и эхолоты', slug: 'lodki-eholoty', image: '🚤', count: 23 },
    { name: 'Родподы и подставки', slug: 'rodpody', image: '🎪', count: 45 },
    { name: 'Одежда и обувь', slug: 'odezhda', image: '👕', count: 56 },
    { name: 'Электроника', slug: 'elektronika', image: '📡', count: 18 },
    { name: 'Туристическое снаряжение', slug: 'turizm', image: '⛺', count: 34 },
  ]

  return (
    <div className="categories-page">
      <h1 className="page-title">Категории товаров</h1>
      <p className="page-subtitle">Выберите категорию для просмотра товаров</p>

      <div className="categories-page__grid">
        {categories.map(cat => (
          <CategoryCard
            key={cat.slug}
            name={cat.name}
            slug={cat.slug}
            image={cat.image}
            count={cat.count}
          />
        ))}
      </div>
    </div>
  )
}