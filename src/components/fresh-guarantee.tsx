import { Icon } from './icons';
import { FRESH_GUARANTEE } from '@/data/content';

export default function FreshGuarantee() {
  return (
    <section className="guarantee-section" id="guarantee" aria-labelledby="guarantee-title">
      <div className="guarantee-inner">
        <div className="guarantee-card">
          <div className="guarantee-head">
            <div>
              <p className="guarantee-eyebrow">
                <Icon name="anchor" />
                <span>{FRESH_GUARANTEE.eyebrow}</span>
              </p>
              <h2 id="guarantee-title">{FRESH_GUARANTEE.title}</h2>
              <p className="guarantee-subtitle">{FRESH_GUARANTEE.subtitle}</p>
            </div>
            <a className="guarantee-cta" href={FRESH_GUARANTEE.ctaHref}>
              {FRESH_GUARANTEE.ctaLabel}
            </a>
          </div>

          <div className="guarantee-grid">
            {FRESH_GUARANTEE.steps.map((step) => (
              <article className="guarantee-item" key={step.num}>
                <span className="guarantee-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
