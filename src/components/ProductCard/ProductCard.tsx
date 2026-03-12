import React from 'react';
import { Link } from 'react-router-dom';
import type { IProduct } from '../../types/product';
import s from './ProductCard.module.scss';

interface Props {
  product: IProduct;
}

const ProductCard: React.FC<Props> = ({ product }) => {
  // Расчет цены со скидкой
  const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <div className={s.card}>
      <Link to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} className={s.image} />
      </Link>
      <div className={s.info}>
        <h3 className={s.title}>{product.title}</h3>
        <p className={s.desc}>{product.description.slice(0, 40)}...</p>
        <div className={s.priceBlock}>
          <span className={s.newPrice}>${discountedPrice}</span>
          <span className={s.oldPrice}>${product.price}</span>
        </div>
        <p className={s.stock}>В наличии: {product.stock}</p>
      </div>
    </div>
  );
};

export default ProductCard;