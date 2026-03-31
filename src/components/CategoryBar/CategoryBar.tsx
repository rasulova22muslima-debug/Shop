import s from './CategoryBar.module.scss';

const categories = [
  { name: 'Все', slug: 'all' },
  { name: 'Смартфоны', slug: 'smartphones' },
  { name: 'Ноутбуки', slug: 'laptops' },
  { name: 'Парфюм', slug: 'fragrances' },
  { name: 'Уход', slug: 'beauty' },
  { name: 'Декор', slug: 'home-decoration' },
  { name: 'Мебель', slug: 'furniture' },
  { name: 'Мужское', slug: 'mens-shirts' },
  { name: 'Женское', slug: 'womens-dresses' },
  { name: 'Обувь', slug: 'mens-shoes' },
  { name: 'Аксессуары', slug: 'mens-watches' },
];

interface Props {
  onSelectCategory: (slug: string) => void;
  activeCategory: string;
}

const CategoryBar = (props: Props) => {
  return (
    <nav className={s.categoryBar}>
      <div className={`${s.content} container`}>
        {categories.map((item) => (
          <button
            key={item.slug}
            type="button"
            className={`${s.btn} ${props.activeCategory === item.slug ? s.active : ''}`}
            onClick={() => props.onSelectCategory(item.slug)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default CategoryBar;