import { Icon } from './icons';
import { CATEGORIES_PAGE } from '@/data/content';

interface CategoriesPageProps {
  onSelectCategory: (category: string) => void;
}

export default function CategoriesPage({ onSelectCategory }: CategoriesPageProps) {
  return (
    <section className="categories-page" id="categories-page" aria-labelledby="categories-page-title">
      <div className="categories-page-inner">
        <div className="categories-page-banner">
          <p className="categories-page-eyebrow">{CATEGORIES_PAGE.eyebrow}</p>
          <h1 id="categories-page-title">{CATEGORIES_PAGE.title}</h1>
          <p className="categories-page-subtitle">{CATEGORIES_PAGE.subtitle}</p>
        </div>

        <div className="categories-page-grid">
          {CATEGORIES_PAGE.items.map((item) => (
            <button
              key={item.name}
              type="button"
              className="cat-tile"
              onClick={() => onSelectCategory(item.name)}
            >
              <div className="cat-tile-media">
                <img src={item.image} alt={item.name} loading="lazy" />
                <span className="cat-tile-count">
                  {item.count === 1 ? '1 Product' : `${item.count} Products`}
                </span>
              </div>
              <div className="cat-tile-body">
                <div className="cat-tile-text">
                  <h2>{item.name}</h2>
                  <p>{item.subtitle}</p>
                </div>
                <span className="cat-tile-arrow" aria-hidden="true">
                  <Icon name="arrow" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
