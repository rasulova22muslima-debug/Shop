import { useCartStore } from '../../store/useCartStore';
import { useNavigate, Link } from 'react-router-dom';
import s from './Cart.module.scss';
import CartIcon from '../../assets/images/cart.svg';
import type { FC } from 'react';


const Cart: FC = () => {
  const { cart, removeFromCart, clearCart } = useCartStore();
  const navigate = useNavigate();

  const totalAmount = cart.reduce((sum, item) => {
    const discountedPrice = item.price * (1 - item.discountPercentage / 100);
    return sum + discountedPrice * item.quantity;
  }, 0);

  const handleCheckout = () => {
    if (clearCart) clearCart();
    navigate('/');
    window.scrollTo(0, 0);
  };

  if (cart.length === 0) {
    return (
      <div className={s.empty}>
        <div className={s.empty_text}>
          <h2 className={s.empty_title}>Ваша корзина пуста</h2>
          <img src={CartIcon} alt="" className={s.emptyIcon} />
        </div>
        <Link to="/" className={s.empty_link}>На главную</Link>
      </div>
    );
  }

  return (
    <div className={s.cartPage}>
      <div className={`${s.content} container`}>
        <div className={s.items}>
          <h1 className={s.pageTitle}>Ваша корзина</h1>
          {cart.map((item) => (
            <div key={item.id} className={s.card}>
              <img src={item.thumbnail} alt={item.title} className={s.cardImg} />
              <div className={s.info}>
                <h3 className={s.productTitle}>{item.title}</h3>
                <p className={s.productDesc}>{item.description.slice(0, 40)}...</p>
                <p className={s.productQty}>
                  Количество: <strong>{item.quantity}</strong>
                </p>
                <p className={s.price}>
                  ${(item.price * (1 - item.discountPercentage / 100)).toFixed(2)}
                </p>
              </div>
              <button 
                onClick={() => removeFromCart(item.id)} 
                className={s.removeBtn}
              >
                Удалить
              </button>
            </div>
          ))}
        </div>

        <div className={s.summary}>
          <h3 className={s.summary_title}>Итого к оплате:</h3>
          <p className={s.totalPrice}>${totalAmount.toFixed(2)}</p>
          <button onClick={handleCheckout} className={s.checkoutBtn}>
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;