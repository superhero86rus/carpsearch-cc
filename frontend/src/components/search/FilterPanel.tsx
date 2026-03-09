import { useState } from 'react'
import './FilterPanel.css'

interface FilterPanelProps {
  onChange: (filters: {
    minPrice: number
    maxPrice: number
    inStock: boolean
    store: string
  }) => void
}

export function FilterPanel({ onChange }: FilterPanelProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000])
  const [inStockOnly, setInStockOnly] = useState(false)
  const [selectedStore, setSelectedStore] = useState('')

  const handleChange = () => {
    onChange({
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      inStock: inStockOnly,
      store: selectedStore
    })
  }

  return (
    <div className="filter-panel">
      <h3 className="filter-panel__title">Фильтры</h3>

      <div className="filter-panel__section">
        <h4 className="filter-panel__subtitle">Цена, ₽</h4>
        <div className="filter-panel__price-inputs">
          <input
            type="number"
            className="filter-panel__price-input"
            placeholder="От"
            value={priceRange[0] || ''}
            onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
          />
          <span>—</span>
          <input
            type="number"
            className="filter-panel__price-input"
            placeholder="До"
            value={priceRange[1] === 100000 ? '' : priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value) || 100000])}
          />
        </div>
      </div>

      <div className="filter-panel__section">
        <label className="filter-panel__checkbox">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked)
              setTimeout(handleChange, 0)
            }}
          />
          <span>Только в наличии</span>
        </label>
      </div>

      <div className="filter-panel__section">
        <h4 className="filter-panel__subtitle">Магазины</h4>
        <div className="filter-panel__stores">
          <label className="filter-panel__checkbox">
            <input
              type="radio"
              name="store"
              checked={selectedStore === ''}
              onChange={() => {
                setSelectedStore('')
                setTimeout(handleChange, 0)
              }}
            />
            <span>Все магазины</span>
          </label>
          <label className="filter-panel__checkbox">
            <input
              type="radio"
              name="store"
              checked={selectedStore === 'Kormoran'}
              onChange={() => {
                setSelectedStore('Kormoran')
                setTimeout(handleChange, 0)
              }}
            />
            <span>Kormoran</span>
          </label>
          <label className="filter-panel__checkbox">
            <input
              type="radio"
              name="store"
              checked={selectedStore === 'FeederLove'}
              onChange={() => {
                setSelectedStore('FeederLove')
                setTimeout(handleChange, 0)
              }}
            />
            <span>FeederLove</span>
          </label>
          <label className="filter-panel__checkbox">
            <input
              type="radio"
              name="store"
              checked={selectedStore === 'CarpShop'}
              onChange={() => {
                setSelectedStore('CarpShop')
                setTimeout(handleChange, 0)
              }}
            />
            <span>CarpShop</span>
          </label>
        </div>
      </div>

      <button
        className="filter-panel__reset"
        onClick={() => {
          setPriceRange([0, 100000])
          setInStockOnly(false)
          setSelectedStore('')
          onChange({
            minPrice: 0,
            maxPrice: 100000,
            inStock: false,
            store: ''
          })
        }}
      >
        Сбросить фильтры
      </button>
    </div>
  )
}