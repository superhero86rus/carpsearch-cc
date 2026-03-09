import { ProductCard } from './ProductCard'
import type { Product } from '../types'
import './PopularProducts.css'

// Моковые данные для демонстрации
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Удилище Fox Warrior Gen 2 12ft 3lb',
    category: { id: '1', name: 'Удочки', slug: 'udochki' },
    imageUrl: '',
    offers: [
      { id: '1', productId: '1', store: { id: '1', name: 'Kormoran', url: '', isActive: true }, price: 15990, inStock: true, url: '', updatedAt: '' },
      { id: '2', productId: '1', store: { id: '2', name: 'FeederLove', url: '', isActive: true }, price: 16490, inStock: true, url: '', updatedAt: '' },
    ],
    createdAt: '',
    updatedAt: ''
  },
  {
    id: '2',
    name: 'Катушка Shimano Stradic FL 4000',
    category: { id: '2', name: 'Катушки', slug: 'katuschki' },
    imageUrl: '',
    offers: [
      { id: '3', productId: '2', store: { id: '1', name: 'Kormoran', url: '', isActive: true }, price: 18900, inStock: true, url: '', updatedAt: '' },
    ],
    createdAt: '',
    updatedAt: ''
  },
  {
    id: '3',
    name: 'Кресло Prologic C4 Camo',
    category: { id: '3', name: 'Экипировка', slug: 'ekipirovka' },
    imageUrl: '',
    offers: [
      { id: '4', productId: '3', store: { id: '3', name: 'CarpShop', url: '', isActive: true }, price: 12500, inStock: true, url: '', updatedAt: '' },
      { id: '5', productId: '3', store: { id: '4', name: 'Fishingman', url: '', isActive: true }, price: 11990, inStock: false, url: '', updatedAt: '' },
    ],
    createdAt: '',
    updatedAt: ''
  },
  {
    id: '4',
    name: 'Прикормка Sensas 9000 Club',
    category: { id: '4', name: 'Прикормки', slug: 'prikormki' },
    imageUrl: '',
    offers: [
      { id: '6', productId: '4', store: { id: '2', name: 'FeederLove', url: '', isActive: true }, price: 890, inStock: true, url: '', updatedAt: '' },
    ],
    createdAt: '',
    updatedAt: ''
  },
]

export function PopularProducts() {
  return (
    <div className="popular-products">
      {mockProducts.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}