import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BrandMark from '../BrandMark/BrandMark';
import './Navbar.css';

const navItems = [
  { label: 'About', hash: '#about', id: 'about' },
  { label: 'Products', hash: '#products', id: 'products' },
  { label: 'Contact', hash: '#contact', id: 'contact' },
];

const getStoredCart = () => {
  try {
    return JSON.parse(window.localStorage.getItem('flyoil-cart') || '[]');
  } catch {
    return [];
  }
};

export default function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [cartItems, setCartItems] = useState(getStoredCart);
  const [activeSection, setActiveSection] = useState(
    location.pathname === '/' ? location.hash.replace('#', '') || 'home' : null,
  );

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection(null);
      setIsMenuOpen(false);
      setIsCartOpen(false);
      return undefined;
    }

    const hashSection = location.hash.replace('#', '');
    if (hashSection) {
      setActiveSection(hashSection);
    } else {
      setActiveSection((current) => current || 'home');
    }

    return undefined;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 12);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const syncCart = () => setCartItems(getStoredCart());
    syncCart();

    const handleCartUpdate = () => syncCart();
    window.addEventListener('flyoil-cart-updated', handleCartUpdate);
    window.addEventListener('storage', handleCartUpdate);

    return () => {
      window.removeEventListener('flyoil-cart-updated', handleCartUpdate);
      window.removeEventListener('storage', handleCartUpdate);
    };
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      return undefined;
    }

    if (typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observedIds = navItems.map((item) => item.id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-42% 0px -48% 0px',
        threshold: 0.01,
      },
    );

    observedIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsCartOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const menuClass = `navbar__menu ${isMenuOpen ? 'navbar__menu--open' : ''}`.trim();
  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.quantity || 1), 0),
    [cartItems],
  );
  const cartTotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + Number(item.totalPrice || 0), 0),
    [cartItems],
  );

  const removeCartItem = (indexToRemove) => {
    const nextItems = cartItems.filter((_, index) => index !== indexToRemove);
    setCartItems(nextItems);
    window.localStorage.setItem('flyoil-cart', JSON.stringify(nextItems));
    window.dispatchEvent(new Event('flyoil-cart-updated'));
  };

  return (
    <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner section-inner">
        <Link
          className="navbar__brand"
          to={{ pathname: '/', hash: '#home' }}
          onClick={() => {
            setIsMenuOpen(false);
            setIsCartOpen(false);
          }}
          aria-label="FlyOil home"
        >
          <BrandMark />
          <span className="navbar__brand-text">
            <strong>FlyOil</strong>
            <small>Pure Natural Coconut Oil</small>
          </span>
        </Link>

        <div className="navbar__actions">
          <nav className={menuClass} aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.id}
                className={`nav-link ${activeSection === item.id ? 'nav-link--active' : ''}`.trim()}
                to={{ pathname: '/', hash: item.hash }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            className="navbar__cart"
            onClick={() => setIsCartOpen((current) => !current)}
            aria-label="Open cart"
            aria-expanded={isCartOpen}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L17 8H7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="19" r="1.6" fill="currentColor" />
              <circle cx="16" cy="19" r="1.6" fill="currentColor" />
            </svg>
            <span>Cart</span>
            {cartCount > 0 ? <span className="navbar__cartBadge">{cartCount}</span> : null}
          </button>

          <button
            type="button"
            className={`nav-toggle ${isMenuOpen ? 'nav-toggle--open' : ''}`.trim()}
            onClick={() => setIsMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {isCartOpen ? (
          <div className="navbar__cartPanel" id="navbar-cart-panel" role="dialog" aria-label="Shopping cart">
            <div className="navbar__cartHeader">
              <div>
                <strong>Your Cart</strong>
                <p>{cartCount} item{cartCount === 1 ? '' : 's'}</p>
              </div>
              <button type="button" className="navbar__cartClose" onClick={() => setIsCartOpen(false)}>
                ×
              </button>
            </div>

            {cartItems.length ? (
              <>
                <div className="navbar__cartList">
                  {cartItems.map((item, index) => (
                    <div key={`${item.product}-${index}`} className="navbar__cartItem">
                      <div className="navbar__cartItemContent">
                        <strong>{item.product}</strong>
                        <p>{item.quantity} bottle{item.quantity > 1 ? 's' : ''}</p>
                      </div>
                      <div className="navbar__cartItemActions">
                        <span>
                          {new Intl.NumberFormat('en-IN', {
                            style: 'currency',
                            currency: 'INR',
                            maximumFractionDigits: 0,
                          }).format(item.totalPrice || 0)}
                        </span>
                        <button
                          type="button"
                          className="navbar__cartRemove"
                          onClick={() => removeCartItem(index)}
                          aria-label={`Remove ${item.product}`}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="navbar__cartFooter">
                  <div>
                    <span>Total</span>
                    <strong>
                      {new Intl.NumberFormat('en-IN', {
                        style: 'currency',
                        currency: 'INR',
                        maximumFractionDigits: 0,
                      }).format(cartTotal)}
                    </strong>
                  </div>
                  <Link className="navbar__cartCheckout" to="/order" onClick={() => setIsCartOpen(false)}>
                    Checkout
                  </Link>
                </div>
              </>
            ) : (
              <div className="navbar__cartEmpty">
                No items yet. Add a bottle from the products section to see it here.
              </div>
            )}
          </div>
        ) : null}
      </div>
    </header>
  );
}
