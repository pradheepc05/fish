import { useEffect, useMemo, useState } from 'react';
import { Icon } from './icons';
import {
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
  FRESHNESS_FILTERS,
} from '@/data/content';

interface CatalogPageProps {
  initialCategory?: string;
  wishlistedIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (price: number) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

function formatInr(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function CatalogPage({
  initialCategory = 'All Categories',
  wishlistedIds,
  onToggleWishlist,
  onAddToCart,
}: CatalogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);
  const [freshness, setFreshness] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedWeights, setSelectedWeights] = useState<Record<string, number>>(() =>
    Object.fromEntries(CATALOG_PRODUCTS.map((p) => [p.id, 1])),
  );

  const filteredProducts = useMemo(() => {
    const list = CATALOG_PRODUCTS.filter((product) => {
      if (
        selectedCategory !== 'All Categories' &&
        product.category.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }
      if (freshness !== 'All' && product.badge !== freshness) {
        return false;
      }
      const weightIdx = selectedWeights[product.id] ?? 1;
      const activePrice = product.weights[weightIdx].price;
      if (activePrice > maxPrice) {
        return false;
      }
      if (Number(product.rating) < minRating) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.weights[selectedWeights[a.id] ?? 1].price - b.weights[selectedWeights[b.id] ?? 1].price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.weights[selectedWeights[b.id] ?? 1].price - a.weights[selectedWeights[a.id] ?? 1].price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    return list;
  }, [selectedCategory, freshness, maxPrice, minRating, sortBy, selectedWeights]);

  const handleReset = () => {
    setSelectedCategory('All Categories');
    setFreshness('All');
    setMaxPrice(5000);
    setMinRating(0);
    setSortBy('featured');
  };

  return (
    <section className="catalog-page" id="catalog" aria-labelledby="catalog-title">
      <div className="catalog-inner">
        <div className="catalog-banner">
          <div>
            <p className="catalog-eyebrow">ONLINE HARBOR STORE</p>
            <h1 id="catalog-title">Seafood Catalog</h1>
            <p className="catalog-subtitle">
              Showing <strong>{filteredProducts.length}</strong> fresh wild-caught items ready for chilled express delivery.
            </p>
          </div>

          <div className="catalog-toolbar">
            <label className="catalog-sort">
              <span className="sr-only">Sort products</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Sort: Price Low to High</option>
                <option value="price-desc">Sort: Price High to Low</option>
                <option value="rating">Sort: Top Rated</option>
              </select>
            </label>

            <div className="view-toggle" role="group" aria-label="Layout view">
              <button
                type="button"
                className={viewMode === 'grid' ? 'is-active' : undefined}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
              >
                <Icon name="categories" />
              </button>
              <button
                type="button"
                className={viewMode === 'list' ? 'is-active' : undefined}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
              >
                <Icon name="list" />
              </button>
            </div>
          </div>
        </div>

        <div className="catalog-layout">
          <aside className="filters-card" aria-label="Catalog filters">
            <div className="filters-head">
              <strong>
                <Icon name="sliders" />
                <span>Filters</span>
              </strong>
              <button type="button" className="filters-reset" onClick={handleReset}>
                <Icon name="rotateCcw" />
                <span>Reset</span>
              </button>
            </div>

            <div className="filter-group">
              <p className="filter-label">CATEGORY</p>
              <div className="filter-cats">
                {CATALOG_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-cat-btn${selectedCategory === cat ? ' is-active' : ''}`}
                    aria-pressed={selectedCategory === cat}
                    onClick={() => setSelectedCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <p className="filter-label">FRESHNESS STATUS</p>
              <div className="filter-radios" role="radiogroup" aria-label="Freshness status">
                {FRESHNESS_FILTERS.map((status) => (
                  <label className="filter-radio" key={status}>
                    <input
                      type="radio"
                      name="freshness-status"
                      checked={freshness === status}
                      onChange={() => setFreshness(status)}
                    />
                    <span>{status}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-price-head">
                <p className="filter-label">MAX PRICE</p>
                <span className="filter-price-val">{formatInr(maxPrice)}</span>
              </div>
              <input
                type="range"
                className="filter-range"
                min={200}
                max={5000}
                step={50}
                value={maxPrice}
                aria-label="Maximum price"
                onChange={(e) => setMaxPrice(Number(e.target.value))}
              />
            </div>

            <div className="filter-group">
              <p className="filter-label">MINIMUM RATING</p>
              <div className="filter-ratings">
                {[
                  { label: 'Any', value: 0 },
                  { label: '4★+', value: 4 },
                  { label: '4.5★+', value: 4.5 },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    className={`rating-pill${minRating === opt.value ? ' is-active' : ''}`}
                    aria-pressed={minRating === opt.value}
                    onClick={() => setMinRating(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="catalog-results">
            {filteredProducts.length === 0 ? (
              <div className="catalog-empty">
                <p>No seafood matches your current filters.</p>
                <button type="button" className="guarantee-cta" onClick={handleReset}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className={`catalog-grid${viewMode === 'list' ? ' is-list' : ''}`}>
                {filteredProducts.map((product) => {
                  const weightIdx = selectedWeights[product.id] ?? 1;
                  const activeWeight = product.weights[weightIdx];
                  const isWishlisted = wishlistedIds.includes(product.id);

                  return (
                    <article className="product-card" key={product.id}>
                      <div className="product-media">
                        <img src={product.image} alt={product.title} loading="lazy" />
                        <span className="discount-badge">{product.discountLabel}</span>
                        <button
                          type="button"
                          className={`wish-btn${isWishlisted ? ' is-active' : ''}`}
                          aria-label={isWishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
                          aria-pressed={isWishlisted}
                          onClick={() => onToggleWishlist(product.id)}
                        >
                          <Icon name="heart" />
                        </button>
                        <span className="fresh-pill">
                          <Icon name="bolt" />
                          <span>{product.badge}</span>
                        </span>
                      </div>

                      <div className="product-body">
                        <div className="product-meta">
                          <span className="product-cat">{product.category}</span>
                          <span className="product-rating">
                            <Icon name="star" />
                            <strong>{product.rating}</strong>
                            <small>({product.reviews})</small>
                          </span>
                        </div>

                        <h3 className="product-title">{product.title}</h3>
                        <p className="product-desc">{product.description}</p>

                        <div className="product-pricing-row">
                          <div className="weight-pills" role="group" aria-label={`Weight options for ${product.title}`}>
                            {product.weights.map((w, idx) => (
                              <button
                                key={w.label}
                                type="button"
                                className={`weight-pill${idx === weightIdx ? ' is-selected' : ''}`}
                                aria-pressed={idx === weightIdx}
                                onClick={() =>
                                  setSelectedWeights((prev) => ({ ...prev, [product.id]: idx }))
                                }
                              >
                                {w.label}
                              </button>
                            ))}
                          </div>

                          <div className="price-stack">
                            <strong className="price-now">{formatInr(activeWeight.price)}</strong>
                            <span className="price-mrp">{formatInr(activeWeight.mrp)}</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          className="add-cart-btn"
                          onClick={() => onAddToCart(activeWeight.price)}
                        >
                          <Icon name="bag" />
                          <span>Add to Cart • {formatInr(activeWeight.price)}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
