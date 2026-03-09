import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './Header.css'

export function Header() {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
    }
  }

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">🎣</span>
          <span className="header__logo-text">CarpSearch</span>
        </Link>

        <nav className="header__nav">
          <Link to="/categories" className="header__nav-link">Категории</Link>
          <Link to="/search" className="header__nav-link">Все товары</Link>
        </nav>

        <form className="header__search" onSubmit={handleSearch}>
          <input
            type="text"
            className="header__search-input"
            placeholder="Поиск товаров..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="header__search-btn">Найти</button>
        </form>
      </div>
    </header>
  )
}