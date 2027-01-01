import { useEffect, useRef, useState } from 'react';
import BackgroundFilm from '@/components/background-film';
import SiteHeader from '@/components/site-header';
import HeadlineBlock from '@/components/headline-block';
import BottomBar from '@/components/bottom-bar';
import MobileMenu from '@/components/mobile-menu';
import SideWords from '@/components/side-words';
import CategoriesFlashSale from '@/components/categories-flash-sale';
import FreshCatchToday from '@/components/fresh-catch-today';
import FreshGuarantee from '@/components/fresh-guarantee';
import SiteFooter from '@/components/site-footer';
import CatalogPage from '@/components/catalog-page';
import CategoriesPage from '@/components/categories-page';
import AboutPage from '@/components/about-page';
import ContactPage from '@/components/contact-page';
import OrdersPage from '@/components/orders-page';
import ProfilePage from '@/components/profile-page';
import AuthPage from '@/components/auth-page';
import {
  BRAND,
  FRESH_CATCH_PRODUCTS,
  MOST_ORDERED_PRODUCTS,
  MOST_ORDERED_SECTION,
} from '@/data/content';
import { startScene } from '@/lib/scene';

export default function App() {
  const root = useRef<HTMLElement>(null);
  const [activePage, setActivePage] = useState<'home' | 'catalog' | 'categories' | 'orders' | 'profile' | 'about' | 'contact' | 'auth'>('home');
  const [catalogCategory, setCatalogCategory] = useState<string>('All Categories');
  const [signedInUser, setSignedInUser] = useState<string | null>(null);
  const [pendingPage, setPendingPage] = useState<'orders' | 'profile' | null>(null);
  const [authRedirectMsg, setAuthRedirectMsg] = useState<string | null>(null);
  const [cartTotal, setCartTotal] = useState(0);
  const [wishlistedIds, setWishlistedIds] = useState<string[]>(() =>
    FRESH_CATCH_PRODUCTS.filter((p) => p.defaultWishlisted).map((p) => p.id),
  );

  useEffect(() => {
    if (!root.current) return;
    return startScene(root.current);
  }, []);

  const handleNavigate = (page: 'home' | 'catalog' | 'categories' | 'orders' | 'profile' | 'about' | 'contact' | 'auth', hash?: string) => {
    if (page === 'catalog' && !hash) {
      setCatalogCategory('All Categories');
    }
    if (page === 'orders' && !signedInUser) {
      setPendingPage('orders');
      setAuthRedirectMsg('Please sign in to view your Orders.');
      setActivePage('auth');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (page === 'profile' && !signedInUser) {
      setPendingPage('profile');
      setAuthRedirectMsg('Please sign in to view Profile Settings.');
      setActivePage('auth');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setPendingPage(null);
    setAuthRedirectMsg(null);
    setActivePage(page);
    if (hash) {
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSignInSuccess = (userEmail: string) => {
    setSignedInUser(userEmail);
    const nextPage = pendingPage ?? 'home';
    setPendingPage(null);
    setAuthRedirectMsg(null);
    setActivePage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setSignedInUser(null);
    setPendingPage(null);
    if (activePage === 'orders' || activePage === 'profile') {
      setActivePage('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddToCart = (price: number) => {
    setCartTotal((prev) => prev + price);
  };

  return (
    <main id="top" ref={root}>
      <SiteHeader
        wishlistCount={wishlistedIds.length}
        cartTotal={cartTotal}
        signedInUser={signedInUser}
        onSignOut={handleSignOut}
        activePage={activePage}
        onNavigate={handleNavigate}
      />
      {activePage === 'catalog' ? (
        <CatalogPage
          initialCategory={catalogCategory}
          wishlistedIds={wishlistedIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
        />
      ) : activePage === 'categories' ? (
        <CategoriesPage
          onSelectCategory={(category) => {
            setCatalogCategory(category);
            setActivePage('catalog');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : activePage === 'orders' ? (
        <OrdersPage />
      ) : activePage === 'profile' ? (
        <ProfilePage
          email={signedInUser || 'client@freshcatch.com'}
          onNavigateOrders={() => handleNavigate('orders')}
        />
      ) : activePage === 'about' ? (
        <AboutPage />
      ) : activePage === 'contact' ? (
        <ContactPage />
      ) : activePage === 'auth' ? (
        <AuthPage
          redirectMessage={authRedirectMsg}
          onSignInSuccess={handleSignInSuccess}
          onContinueAsGuest={() => {
            setAuthRedirectMsg(null);
            handleNavigate('catalog');
          }}
        />
      ) : (
        <>
          <section className="scene" aria-label={`${BRAND} seafood store`}>
            <BackgroundFilm />
            <div className="inner">
              <HeadlineBlock
                onNavigateCatalog={() => handleNavigate('catalog')}
                onNavigateCategories={() => handleNavigate('categories')}
              />
              <BottomBar onOpenFreshCatch={() => handleNavigate('home', '#fresh-catch')} />
            </div>
            <SideWords />
          </section>
          <CategoriesFlashSale
            onNavigateCategories={() => handleNavigate('categories')}
            onSelectCategory={(category) => {
              setCatalogCategory(category);
              setActivePage('catalog');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
          <FreshCatchToday
            wishlistedIds={wishlistedIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />
          <FreshCatchToday
            id="most-ordered"
            eyebrowIcon="flame"
            section={MOST_ORDERED_SECTION}
            products={MOST_ORDERED_PRODUCTS}
            wishlistedIds={wishlistedIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />
          <FreshGuarantee />
        </>
      )}
      <SiteFooter />
      <MobileMenu activePage={activePage} onNavigate={handleNavigate} />
    </main>
  );
}
