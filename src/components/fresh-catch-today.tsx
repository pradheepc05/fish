import { useState } from 'react';
import { Icon, type IconName } from './icons';
import {
  FRESH_CATCH_PRODUCTS,
  FRESH_CATCH_SECTION,
  type SeafoodProduct,
} from '@/data/content';

interface ProductRowSectionConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  exploreLabel: string;
  exploreHref: string;
}

interface FreshCatchTodayProps {
  id?: string;
  eyebrowIcon?: IconName;
  section?: ProductRowSectionConfig;
  products?: SeafoodProduct[];
  wishlistedIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (price: number) => void;
}

function formatInr(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function FreshCatchToday({
  id = 'fresh-catch',
  eyebrowIcon = 'sparkles',
  section = FRESH_CATCH_SECTION,
  products = FRESH_CATCH_PRODUCTS,
  wishlistedIds,
  onToggleWishlist,
  onAddToCart,
}: FreshCatchTodayProps) {
  const [selectedWeights, setSelectedWeights] = useState<Record<string, number>>(() =>
    Object.fromEntries(products.map((p) => [p.id, 1])),
  );
  const headingId = `${id}-title`;

  return (
    <section className="fresh-section" id={id} aria-labelledby={headingId}>
      <div className="fresh-inner">
        <div className="fresh-header">
          <div>
            <p className="fresh-eyebrow">
              <Icon name={eyebrowIcon} />
              <span>{section.eyebrow}</span>
            </p>
            <h2 id={headingId}>{section.title}</h2>
            <p className="fresh-subtitle">{section.subtitle}</p>
          </div>
          <a className="view-all-link" href={section.exploreHref}>
            <span>{section.exploreLabel}</span>
            <Icon name="chevronRight" />
          </a>
        </div>

        <div className="fresh-grid">
          {products.map((product) => {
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
      </div>
    </section>
  );
}
