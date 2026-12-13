import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navigation = [
  { label: 'Home', to: '/', anchor: '#home', route: '/' },
  { label: 'Work', to: '/#work', anchor: '#work', route: '/projects' },
  { label: 'About', to: '/#about', anchor: '#about', route: '/about' },
  { label: 'Contact', to: '/#contact', anchor: '#contact', route: '/contact' },
];

const Header = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeTimerRef = useRef(null);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  useEffect(() => {
    if (!isOpen) return;

    const dismiss = () => {
      window.clearTimeout(closeTimerRef.current);
      setIsOpen(false);
      setIsClosing(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') {
        dismiss();
        menuButtonRef.current?.focus();
      }
    };
    const handleOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) dismiss();
    };
    const desktop = window.matchMedia('(min-width: 768px)');
    const handleBreakpoint = (event) => {
      if (event.matches) dismiss();
    };

    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handleOutside);
    desktop.addEventListener('change', handleBreakpoint);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handleOutside);
      desktop.removeEventListener('change', handleBreakpoint);
    };
  }, [isOpen]);

  const isCurrent = (item) => location.pathname === '/'
    ? (location.hash || '#home') === item.anchor
    : location.pathname === item.route;

  const linkClasses = (isActive) =>
    `nav-link text-sm tracking-[0.18em] uppercase ${
      isActive ? 'is-active text-white' : 'text-gray-400 hover:text-white'
    }`;

  const openMenu = () => {
    window.clearTimeout(closeTimerRef.current);
    setIsClosing(false);
    setIsOpen(true);
  };

  const closeMenu = () => {
    if (!isOpen || isClosing) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsOpen(false);
      setIsClosing(false);
      return;
    }

    setIsClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 180);
  };

  const toggleMenu = () => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const handleNavigation = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    closeMenu();
  };

  const cvPath = `${import.meta.env.BASE_URL}Sitaras_Konstantinos_Junior_Software_Engineer_CV.pdf`;

  return (
    <header ref={headerRef} className="site-gutter sticky top-0 z-[100] flex w-full items-center justify-between border-b border-white/[0.06] bg-black/95 py-3 md:py-5 lg:py-6">
      <Link to="/" onClick={handleNavigation} className="brand-link text-xl font-semibold tracking-[0.18em] sm:text-2xl" aria-label="KCODE home">
        KCODE<span className="text-orange-300">.</span>
      </Link>

      <nav className="primary-navigation hidden items-center md:flex" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link key={item.to} to={item.to} className={linkClasses(isCurrent(item))} aria-current={isCurrent(item) ? 'location' : undefined} onClick={handleNavigation}>
            {item.label}
          </Link>
        ))}
      </nav>

      <a
        href={cvPath}
        download="Sitaras_Konstantinos_Junior_Software_Engineer_CV.pdf"
        className="micro-button hidden rounded-full border border-white/20 bg-white px-4 py-2 text-sm font-medium text-black hover:bg-orange-200 md:inline-flex lg:px-5 lg:py-2.5"
        aria-label="Download Konstantinos Sitaras CV as PDF"
      >
        Download CV
      </a>

      <button
        ref={menuButtonRef}
        type="button"
        className={`min-h-11 min-w-11 rounded-lg border p-2 text-2xl transition-colors duration-200 md:hidden ${
          isOpen && !isClosing ? 'border-orange-200/40 bg-white/10' : 'border-white/15'
        }`}
        onClick={toggleMenu}
        aria-label={isOpen && !isClosing ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen && !isClosing}
        aria-controls="mobile-navigation"
      >
        <span
          className={`inline-block transition-transform duration-200 ${isOpen && !isClosing ? 'rotate-90' : 'rotate-0'}`}
          aria-hidden="true"
        >
          {isOpen && !isClosing ? <X size={23} /> : <Menu size={23} />}
        </span>
      </button>

      {isOpen && (
        <div
          inert={isClosing}
          className={`mobile-menu-panel absolute left-4 right-4 top-full z-50 mt-2 rounded-2xl border border-white/10 bg-black p-5 shadow-xl md:hidden ${
            isClosing ? 'is-closing' : ''
          }`}
        >
          <nav id="mobile-navigation" className="flex flex-col gap-2" aria-label="Mobile navigation">
            {navigation.map((item, index) => (
              <Link
                key={item.to}
                to={item.to}
                className={`${linkClasses(isCurrent(item))} mobile-menu-item`}
                aria-current={isCurrent(item) ? 'location' : undefined}
                style={{ animationDelay: `${60 + index * 55}ms` }}
                onClick={handleNavigation}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={cvPath}
              download="Sitaras_Konstantinos_Junior_Software_Engineer_CV.pdf"
              onClick={closeMenu}
              className="micro-button mobile-menu-item mt-2 rounded-full bg-white px-5 py-3 text-center text-sm font-medium text-black"
              style={{ animationDelay: '280ms' }}
              aria-label="Download Konstantinos Sitaras CV as PDF"
            >
              Download CV
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
