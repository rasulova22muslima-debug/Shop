import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import type { IProduct } from '../../types/product';

// Импорт стилей Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import s from './ProductDetails.module.scss';

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const { data } = await axios.get<IProduct>(`https://dummyjson.com/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error("Ошибка загрузки товара", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSingleProduct();
  }, [id]);

  if (loading) return <div className={s.loader}>Загрузка...</div>;
  if (!product) return <div>Товар не найден</div>;

  const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(2);

  return (
    <div className={s.wrapper}>
      <div className={s.container}>
        {/* Слайдер с изображениями */}
        <div className={s.sliderBlock}>
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            className={s.mySwiper}
          >
            {product.images.map((img, index) => (
              <SwiperSlide key={index}>
                <img src={img} alt={`${product.title} ${index}`} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Инфо-блок */}
        <div className={s.info}>
          <h1 className={s.title}>{product.title}</h1>
          <p className={s.description}>{product.description}</p>
          
          <div className={s.priceSection}>
            <span className={s.newPrice}>${discountedPrice}</span>
            <span className={s.oldPrice}>${product.price}</span>
            <span className={s.discount}>-{product.discountPercentage}%</span>
          </div>

          <div className={s.meta}>
            <p>На складе: <strong>{product.stock} шт.</strong></p>
          </div>

          <button className={s.addBtn}>Добавить в корзину</button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;