import { useEffect, useState } from 'react';
import { Icon } from './icons';
import { CATEGORIES_SECTION, FLASH_SALE, SEAFOOD_CATEGORIES } from '@/data/content';

function formatTimer(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return {
    hrs: String(hrs).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
  };
}

interface CategoriesFlashSaleProps {
  onNavigateCategories?: () => void;
  onSelectCategory?: (category: string) => void;
}

export default function CategoriesFlashSale({
  onNavigateCategories,
  onSelectCategory,
}: CategoriesFlashSaleProps) {
  const [secondsLeft, setSecondsLeft] = useState(FLASH_SALE.initialSeconds);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const { hrs, mins, secs } = formatTimer(secondsLeft);

  return (
    <section className="categories-section" id="categories" aria-labelledby="categories-title">
      <div className="categories-inner">
        <div className="categories-header">
          <div>
            <p className="categories-eyebrow">{CATEGORIES_SECTION.eyebrow}</p>
            <h2 id="categories-title">{CATEGORIES_SECTION.title}</h2>
          </div>
          <a
            className="view-all-link"
            href={CATEGORIES_SECTION.viewAllHref}
            onClick={(event) => {
              if (onNavigateCategories) {
                event.preventDefault();
                onNavigateCategories();
              }
            }}
          >
            <span>{CATEGORIES_SECTION.viewAllLabel}</span>
            <Icon name="chevronRight" />
          </a>
        </div>

        <div className="categories-grid">
          {SEAFOOD_CATEGORIES.map((category) => (
            <a
              className="category-card"
              key={category.name}
              href={category.href}
              onClick={(event) => {
                if (onSelectCategory) {
                  event.preventDefault();
                  onSelectCategory(category.name);
                }
              }}
            >
              <div className="category-thumb">
                <img src={category.image} alt={category.name} loading="lazy" />
              </div>
              <strong className="category-name">{category.name}</strong>
              <span className="category-count">
                {category.count === 1 ? '1 item' : `${category.count} items`}
              </span>
            </a>
          ))}
        </div>

        <article className="flash-banner" id="flash-sale" aria-label={FLASH_SALE.badge}>
          <div className="flash-copy">
            <div className="flash-badge">
              <Icon name="flame" />
              <span>{FLASH_SALE.badge}</span>
            </div>
            <h3>{FLASH_SALE.title}</h3>
            <p>{FLASH_SALE.subtitle}</p>
          </div>

          <div className="flash-countdown" role="timer" aria-live="polite" aria-label={`${hrs} hours ${mins} minutes ${secs} seconds remaining`}>
            <div className="timer-box">
              <strong>{hrs}</strong>
              <span>HRS</span>
            </div>
            <span className="timer-sep" aria-hidden="true">:</span>
            <div className="timer-box">
              <strong>{mins}</strong>
              <span>MINS</span>
            </div>
            <span className="timer-sep" aria-hidden="true">:</span>
            <div className="timer-box is-secs">
              <strong>{secs}</strong>
              <span>SECS</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
