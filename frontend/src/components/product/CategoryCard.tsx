import { Link } from 'react-router-dom'
import './CategoryCard.css'

interface CategoryCardProps {
  name: string
  slug: string
  image: string
  count: number
}

export function CategoryCard({ name, slug, image, count }: CategoryCardProps) {
  return (
    <Link to={`/search?category=${slug}`} className="category-card">
      <span className="category-card__image">{image}</span>
      <h3 className="category-card__name">{name}</h3>
      <span className="category-card__count">{count} товаров</span>
    </Link>
  )
}