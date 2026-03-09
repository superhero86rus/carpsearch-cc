import { Link } from 'react-router-dom'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__section">
          <h3 className="footer__title">CarpSearch</h3>
          <p className="footer__text">
            Поиск товаров для карповой ловли по популярным магазинам
          </p>
        </div>

        <div className="footer__section">
          <h4 className="footer__subtitle">Навигация</h4>
          <Link to="/" className="footer__link">Главная</Link>
          <Link to="/search" className="footer__link">Поиск</Link>
          <Link to="/categories" className="footer__link">Категории</Link>
        </div>

        <div className="footer__section">
          <h4 className="footer__subtitle">Категории</h4>
          <Link to="/search?category=snaryazhenie" className="footer__link">Снаряжение</Link>
          <Link to="/search?category=prikormka" className="footer__link">Прикормка</Link>
          <Link to="/search?category=ekipirovka" className="footer__link">Экипировка</Link>
        </div>

        <div className="footer__section">
          <h4 className="footer__subtitle">Информация</h4>
          <Link to="/about" className="footer__link">О проекте</Link>
          <Link to="/contacts" className="footer__link">Контакты</Link>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {new Date().getFullYear()} CarpSearch. Все права защищены.</p>
      </div>
    </footer>
  )
}