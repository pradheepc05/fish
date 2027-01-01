import { Icon } from './icons';
import { HEADLINE, HEADLINE_ACCENT, HERO_BADGE, LEDE, PRIMARY, WATCH } from '@/data/content';

interface HeadlineBlockProps {
  onNavigateCatalog?: () => void;
  onNavigateCategories?: () => void;
}

export default function HeadlineBlock({ onNavigateCatalog, onNavigateCategories }: HeadlineBlockProps) {
  return (
    <div className="copy">
      <div className="hero-badge"><Icon name="bolt" />{HERO_BADGE}</div>
      <h1>
        {HEADLINE.map((line) => (
          <span key={line} className="ln"><span>{line === HEADLINE_ACCENT ? <em>{line}</em> : line}</span></span>
        ))}
      </h1>
      <p className="lede">{LEDE}</p>
      <div className="ctas">
        <a
          className="pill"
          href={PRIMARY.href}
          onClick={(event) => {
            if (onNavigateCatalog) {
              event.preventDefault();
              onNavigateCatalog();
            }
          }}
        >
          {PRIMARY.label} <Icon name="arrow" />
        </a>
        <a
          className="play"
          href={WATCH.href}
          aria-label={WATCH.label}
          onClick={(event) => {
            if (onNavigateCategories) {
              event.preventDefault();
              onNavigateCategories();
            }
          }}
        >
          <span className="disc"><Icon name="categories" /></span>
          <span className="label">{WATCH.label}</span>
        </a>
      </div>
    </div>
  );
}
