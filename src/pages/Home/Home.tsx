import { useEffect, useState } from 'react';
import { useProductStore } from '../../store/useProductStore';
import ProductCard from '../../components/ProductCard/ProductCard';
import ReactPaginate from 'react-paginate';
import s from './Home.module.scss';

const Home = () => { 
  const { products, total, loading, error, fetchProducts } = useProductStore();
  const [sortBy, setSortBy] = useState('title');
  const [skip, setSkip] = useState(0);
  const itemsPerPage = 12;

  useEffect(() => {
    fetchProducts(itemsPerPage, skip, sortBy);
  }, [skip, sortBy, fetchProducts]);

  const handlePageClick = (data: { selected: number }) => {
    setSkip(data.selected * itemsPerPage);
  };

  if (loading) return <div className={s.loader}>Загрузка товаров...</div>;
  if (error) return <div className={s.error}>{error}</div>;

  return (
    <main className={s.container}>
      <div className={s.topBar}>
        <h2 className={s.countTitle}>Все товары ({total})</h2>
        <div className={s.filters}>
          <span>Сортировка:</span>
          <select className={s.select} onChange={(e) => setSortBy(e.target.value)} value={sortBy}>
            <option value="title">По названию</option>
            <option value="price">По цене</option>
            <option value="stock">По количеству</option>
          </select>
        </div>
      </div>

      <div className={s.grid}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <ReactPaginate
        previousLabel={"←"}
        nextLabel={"→"}
        breakLabel={"..."}
        pageCount={Math.ceil(total / itemsPerPage)}
        marginPagesDisplayed={2}
        pageRangeDisplayed={3}
        onPageChange={handlePageClick}
        containerClassName={s.pagination}
        activeClassName={s.activePage}
        disabledClassName={s.disabled}
      />
    </main>
  );
};

export default Home;
