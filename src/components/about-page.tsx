import { Icon } from './icons';
import { ABOUT_PAGE } from '@/data/content';

export default function AboutPage() {
  return (
    <section className="about-page" id="about" aria-labelledby="about-title">
      <div className="about-inner">
        <div
          className="about-hero"
          style={{ backgroundImage: `url(${ABOUT_PAGE.image})` }}
        >
          <div className="about-hero-content">
            <span className="about-pill">{ABOUT_PAGE.eyebrow}</span>
            <h1 id="about-title">{ABOUT_PAGE.title}</h1>
            <p>{ABOUT_PAGE.description}</p>
          </div>
        </div>

        <div className="about-grid">
          {ABOUT_PAGE.pillars.map((pillar) => (
            <article className="about-card" key={pillar.title}>
              <span className="about-card-icon">
                <Icon name={pillar.icon} />
              </span>
              <h2>{pillar.title}</h2>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
