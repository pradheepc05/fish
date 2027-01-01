import { Icon, Logo } from './icons';
import { BRAND, BRAND_TAGLINE, MENU_NOTE, NAV, PLAN } from '@/data/content';

type PageKey = 'home' | 'catalog' | 'categories' | 'orders' | 'profile' | 'about' | 'contact' | 'auth';

interface MobileMenuProps {
  activePage?: PageKey;
  onNavigate?: (page: PageKey, hash?: string) => void;
}

/* full-screen menu for phones; opened by the round button in the top bar */
export default function MobileMenu({ activePage = 'home', onNavigate }: MobileMenuProps) {
  const handleNavClick = (label: string, href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate) return;
    if (label === 'Buy Now') {
      e.preventDefault();
      onNavigate('catalog');
    } else if (label === 'Categories') {
      e.preventDefault();
      onNavigate('categories');
    } else if (label === 'Orders') {
      e.preventDefault();
      onNavigate('orders');
    } else if (label === 'About Us') {
      e.preventDefault();
      onNavigate('about');
    } else if (label === 'Contact Us') {
      e.preventDefault();
      onNavigate('contact');
    } else if (label === 'Home') {
      e.preventDefault();
      onNavigate('home');
    } else if (href.startsWith('#') && href !== '#') {
      e.preventDefault();
      onNavigate('home', href);
    }
  };
  return (
    <div className="sheet" id="sheet" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="bar">
        <span className="brand"><Logo /><span className="brand-name"><strong>{BRAND}</strong><small>{BRAND_TAGLINE}</small></span></span>
        <button className="close" id="menuClose" type="button" aria-label="Close menu"><Icon name="close" /></button>
      </div>
      <nav aria-label="Menu">
        {NAV.map((l, i) => {
          const isCurrent =
            (activePage === 'home' && l.label === 'Home') ||
            (activePage === 'catalog' && l.label === 'Buy Now') ||
            (activePage === 'categories' && l.label === 'Categories') ||
            (activePage === 'orders' && l.label === 'Orders') ||
            (activePage === 'about' && l.label === 'About Us') ||
            (activePage === 'contact' && l.label === 'Contact Us');
          return (
            <a
              key={l.label}
              href={l.href}
              aria-current={isCurrent ? 'page' : undefined}
              onClick={(e) => handleNavClick(l.label, l.href, e)}
            >
              <small>{String(i + 1).padStart(2, '0')}</small>{l.label}
            </a>
          );
        })}
      </nav>
      <div className="sfoot">
        <p>{MENU_NOTE}</p>
        <a
          className="pill"
          href="#account"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('auth');
            }
          }}
        >
          {PLAN.label} <Icon name="arrow" />
        </a>
      </div>
    </div>
  );
}
