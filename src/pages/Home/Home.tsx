import { useEffect, useState, useRef } from 'react';
import { useProductStore } from '../../store/useProductStore';
import ProductCard from '../../components/ProductCard/ProductCard';
import CategoryBar from '../../components/CategoryBar/CategoryBar';
import Pagination from '../../components/Pagination/Pagination'; 
import s from './Home.module.scss';
import upArrow from '../../assets/images/upArrow.svg';
import downArrow from '../../assets/images/downArrow.svg';

const Home = () => {
  const { products, total, loading, fetchProducts, fetchByCategory } = useProductStore();

  const [currentPage, setCurrentPage] = useState(0);
  const [sortBy, setSortBy] = useState('title');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isSortOpen, setIsSortOpen] = useState(false);

  const sortRef = useRef<HTMLDivElement>(null);
  const itemsPerPage = 12;

  const sortMap: { [key: string]: string } = {
    title: 'Названию',
    price: 'Цене',
    stock: 'Количеству'
  };

  useEffect(() => {
    const skip = currentPage * itemsPerPage;
    if (selectedCategory === 'all') {
      fetchProducts(itemsPerPage, skip, sortBy);
    } else {
      fetchByCategory(selectedCategory, itemsPerPage, skip, sortBy);
    }
  }, [currentPage, sortBy, selectedCategory, fetchProducts, fetchByCategory]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(slug);
    setCurrentPage(0);
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    setCurrentPage(0);
    setIsSortOpen(false);
  };

  return (
    <div className={s.home}>
      <CategoryBar onSelectCategory={handleCategorySelect} activeCategory={selectedCategory} />

      <div className={`${s.content} container`}>
        <div className={s.topBar}>
          <h1 className={s.title}>
            {selectedCategory === 'all' ? 'Все товары' : `Категория: ${selectedCategory}`}
          </h1>

          <div className={s.sortBlock} ref={sortRef}>
            <span className={s.sortLabel}>Сортировать по:</span>

            <div className={s.selectWrapper}>
              <div className={s.customSelect} onClick={() => setIsSortOpen(!isSortOpen)}>
                <span>{sortMap[sortBy]}</span>
                <img
                  src={isSortOpen ? upArrow : downArrow}
                  alt="arrow"
                  className={s.arrowIcon}
                />
              </div>
              {isSortOpen && (
                <div className={s.dropdown}>
                  {Object.keys(sortMap).map((key) => (
                    <div key={key} onClick={() => handleSortChange(key)}>
                      {sortMap[key]}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className={s.loader}>Загрузка товаров...</div>
        ) : (
          <>
            <div className={s.grid}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <Pagination 
              total={total} 
              itemsPerPage={itemsPerPage} 
              currentPage={currentPage} 
              onPageChange={handlePageClick} 
            />
          </>
        )}
      </div>
    </div>
  );
};

export default Home;