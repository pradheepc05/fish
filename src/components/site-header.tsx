import { useEffect, useRef, useState } from 'react';
import { Icon, Logo } from './icons';
import {
  ANNOUNCEMENT,
  BRAND,
  BRAND_TAGLINE,
  DELIVERY_FROM,
  LANGUAGE,
  NAV,
  PHONE,
  PLAN,
  SEARCH_PLACEHOLDER,
  WISHLIST_COUNT,
} from '@/data/content';

type PageKey = 'home' | 'catalog' | 'categories' | 'orders' | 'profile' | 'about' | 'contact' | 'auth';

interface SiteHeaderProps {
  wishlistCount?: number;
  cartTotal?: number;
  signedInUser?: string | null;
  onSignOut?: () => void;
  activePage?: PageKey;
  onNavigate?: (page: PageKey, hash?: string) => void;
}

export default function SiteHeader({
  wishlistCount = WISHLIST_COUNT,
  cartTotal = 0,
  signedInUser = null,
  onSignOut,
  activePage = 'home',
  onNavigate,
}: SiteHeaderProps) {
  const formattedCart = `₹${cartTotal.toLocaleString('en-IN')}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuWrapRef.current && !menuWrapRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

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
    <header className="top">
      <div className="announcement">
        <div className="announce-copy">
          <span className="announce-catch"><Icon name="bolt" />{ANNOUNCEMENT}</span>
          <span className="delivery-from"><Icon name="mapPin" />{DELIVERY_FROM}</span>
        </div>
        <div className="announce-tools">
          <a className="hotline" href="tel:+919128012005"><Icon name="phone" />{PHONE}</a>
          {signedInUser ? (
            <div className="account-menu-wrap" ref={menuWrapRef}>
              <button
                type="button"
                className="announce-account account-trigger"
                aria-expanded={menuOpen}
                aria-haspopup="menu"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <Icon name="user" />
                <span>Demo Customer</span>
                <Icon name="chevronDown" />
              </button>

              {menuOpen && (
                <div className="account-dropdown" role="menu">
                  <div className="account-dropdown-head">
                    <strong>Demo Customer</strong>
                    <span>{signedInUser}</span>
                  </div>
                  <hr className="account-dropdown-sep" />
                  <button
                    type="button"
                    role="menuitem"
                    className="account-dropdown-item"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate?.('orders');
                    }}
                  >
                    <Icon name="box" />
                    <span>My Orders</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className="account-dropdown-item"
                    onClick={() => {
                      setMenuOpen(false);
                      onNavigate?.('profile');
                    }}
                  >
                    <Icon name="user" />
                    <span>Profile Settings</span>
                  </button>
                  <hr className="account-dropdown-sep" />
                  <button
                    type="button"
                    role="menuitem"
                    className="account-dropdown-item is-danger"
                    onClick={() => {
                      setMenuOpen(false);
                      onSignOut?.();
                    }}
                  >
                    <Icon name="logOut" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <a
              className="announce-account"
              href="#account"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('auth');
                }
              }}
            >
              <Icon name="user" />{PLAN.label}
            </a>
          )}
          <button className="theme-toggle" id="themeToggle" type="button" aria-label="Toggle dark mode" aria-pressed="false">
            <Icon name="moon" /><span>Dark</span>
          </button>
          <a className="language" href="#" lang="ta">{LANGUAGE}</a>
        </div>
      </div>
      <a
        className="brand"
        href="#top"
        aria-label={`${BRAND} home`}
        onClick={(e) => {
          if (onNavigate) {
            e.preventDefault();
            onNavigate('home');
          }
        }}
      >
        <Logo />
        <span className="brand-name"><strong>{BRAND}</strong><small>{BRAND_TAGLINE}</small></span>
      </a>
      <nav className="links" aria-label="Main">
        {NAV.map((l) => {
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
              {l.label}
            </a>
          );
        })}
      </nav>
      <div className="tools">
        <label className="search-field">
          <Icon name="search" />
          <input type="search" aria-label="Search seafood" placeholder={SEARCH_PLACEHOLDER} />
        </label>
        <a className="icon wishlist" href="#" aria-label={`Wishlist (${wishlistCount})`}>
          <Icon name="heart" /><span className="count">{wishlistCount}</span>
        </a>
        <a className="cart" href="#" aria-label={`Cart, total ${formattedCart}`}><Icon name="basket" /><span>{formattedCart}</span></a>
        <button className="menu" id="menuBtn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="sheet">
          <Icon name="menu" />
        </button>
      </div>
    </header>
  );
}
