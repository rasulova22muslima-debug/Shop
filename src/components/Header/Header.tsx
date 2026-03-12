import { Link } from 'react-router-dom';
import s from './Header.module.scss';

const Header = () => {
  return (
    <header className={s.header}>
      <div className={s.container}>
        <Link to="/" className={s.logo}>
          {/* Сюда можно вставить SVG логотипа Nike */}
          <svg height="60px" width="60px" viewBox="0 0 79 32"><path fill="#111" d="M76.1 0.8c-2.1 0-20.3 15.5-20.2 15.6 0.1 0 0 0 0 0l-16.5 7.4c-2.1 1-5.1 0.2-6.7-1.8L13.1 3.2C11.5 1.1 8.5 0.3 6.4 1.3L0.4 4.1C-0.3 4.4-0.1 5.3 0.6 5.5l14.8 3.5c3.2 0.8 5.7 3.3 6.5 6.5l3.5 14.8c0.2 0.7 1.1 0.9 1.4 0.2l2.8-6c1-2.1 0.2-5.1-1.8-6.7L8.8 8c-2.1-1.6-1.3-4.6 0.8-5.6l5.6-2.6c0.1 0 0.1 0 0.2 0.1L30.1 17c1.6 2.1 4.6 1.3 5.6-0.8l2.6-5.6c0-0.1 0-0.1 0.1-0.2L19.5 0.5c-0.1-0.7 0.7-1.1 1.2-0.6l45.4 39.7c0.5 0.4 1.3 0.1 1.3-0.6l10-38.2c0.2-0.7-0.7-1-1.3-0.4L76.1 0.8z"/></svg>
        </Link>
        
        <nav className={s.nav}>
          <Link to="/">Новинки</Link>
          <Link to="/">Мужчины</Link>
          <Link to="/">Женщины</Link>
          <Link to="/">Распродажа</Link>
        </nav>

        <div className={s.actions}>
          <div className={s.search}>Поиск</div>
          <div className={s.cart}>🛒</div>
        </div>
      </div>
    </header>
  );
};

export default Header;