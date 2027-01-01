import { Icon, Logo } from './icons';
import { SITE_FOOTER } from '@/data/content';

export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div className="footer-features">
          {SITE_FOOTER.features.map((feat) => (
            <article className="footer-feat-card" key={feat.title}>
              <span className="footer-feat-icon">
                <Icon name={feat.icon} />
              </span>
              <h3>{feat.title}</h3>
              <p>{feat.description}</p>
            </article>
          ))}
        </div>

        <hr className="footer-divider" />

        <div className="footer-main">
          <div className="footer-brand-col">
            <div className="footer-brand-row">
              <span className="footer-logo-box">
                <Logo />
              </span>
              <div>
                <strong className="footer-brand-title">{SITE_FOOTER.brand}</strong>
                <span className="footer-brand-eyebrow">
                  <Icon name="anchor" />
                  <span>{SITE_FOOTER.eyebrow}</span>
                </span>
              </div>
            </div>
            <p className="footer-brand-desc">{SITE_FOOTER.description}</p>
          </div>

          <ul className="footer-contact">
            <li>
              <Icon name="mapPin" />
              <span>{SITE_FOOTER.address}</span>
            </li>
            <li>
              <Icon name="phone" />
              <a href="tel:+919128012005">{SITE_FOOTER.phone}</a>
            </li>
            <li>
              <Icon name="mail" />
              <a href={`mailto:${SITE_FOOTER.email}`}>{SITE_FOOTER.email}</a>
            </li>
          </ul>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          <p>{SITE_FOOTER.copyright}</p>
          <p className="footer-crafted">
            <span>Crafted with</span>
            <Icon name="heart" />
            <span>for Coastal Seafood Lovers</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
