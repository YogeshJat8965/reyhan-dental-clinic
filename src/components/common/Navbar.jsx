import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import useScrollPosition from '../../hooks/useScrollPosition';
import siteConfig from '../../data/siteConfig';
import './Navbar.css';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isScrolled } = useScrollPosition(80);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isHome = location.pathname === '/';
  const navClass = `navbar ${
    isScrolled || !isHome || mobileOpen ? 'navbar--solid' : 'navbar--transparent'
  }`;

  return (
    <nav className={navClass} role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="Reyhan Dental Clinic - Home">
          <img
            src={siteConfig.images.logo}
            alt="Reyhan Dental Clinic Logo"
            className="navbar__logo-img"
            width="48"
            height="48"
          />
          <div className="navbar__logo-text">
            <span className="navbar__logo-name">REYHAN</span>
            <span className="navbar__logo-subtitle">Dental Clinic</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="navbar__links">
          {siteConfig.navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
                end={link.path === '/'}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="navbar__cta">
          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            Book Free Consultation
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`navbar__hamburger ${mobileOpen ? 'navbar__hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
        </button>
      </div>

      {/* Mobile Backdrop */}
      <div
        className={`navbar__mobile-backdrop ${mobileOpen ? 'navbar__mobile-backdrop--visible' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Menu */}
      <div className={`navbar__mobile-menu ${mobileOpen ? 'navbar__mobile-menu--open' : ''}`}>
        <ul className="navbar__mobile-links">
          {siteConfig.navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                }
                end={link.path === '/'}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar__mobile-cta">
          <a
            href={siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            Book Free Consultation
          </a>
        </div>

        <div className="navbar__mobile-contact">
          <div className="navbar__mobile-contact-item">
            📞 <a href={`tel:${siteConfig.phone.internationalRaw}`}>{siteConfig.phone.international}</a>
          </div>
          <div className="navbar__mobile-contact-item">
            📍 {siteConfig.address.district}, {siteConfig.address.city}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
