import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/useCartStore';
import s from './Header.module.scss';
import CartIcon from '../../assets/images/cart.svg';
import Logo from '../../assets/images/logo.svg';

const Header = () => {
  const cart = useCartStore((state) => state.cart);
  const count = cart.reduce((total, item) => total + item.quantity, 0);

  const navItems = [
    { text: 'Новинки', href: '/' },
    { text: 'Категории', href: '/' },
    { text: 'Скидки', href: '/' },
    { text: 'Контакты', href: '/' },
    { text: 'О нас', href: '/' },
  ];

  return (
    <header className={s.header}>
      <div className={`${s.header__nav} container`}>
        <Link to="/" className={s.header__nav_logo}>
          <img src={Logo} alt="Logo" />
        </Link>
        <ul className={s.header__nav_list}>
          {navItems.map((link, index) => (
            <li key={index} className={s.header__nav_item}>
              <Link to={link.href} className={s.link}>
                {link.text}
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.actions}>
          <Link to="/cart" className={s.cart}>
            <div className={s.cartWrapper}>
              <img src={CartIcon} alt="Cart" />
              {count > 0 && <span className={s.badge}>{count}</span>}
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;