import { Link } from 'react-router-dom';
import siteConfig from '../../data/siteConfig';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { label: 'Dental Implants', path: '/services' },
    { label: 'Hollywood Smile', path: '/services' },
    { label: 'Teeth Whitening', path: '/services' },
    { label: 'Zirconium Crowns', path: '/services' },
    { label: 'Root Canal', path: '/services' },
    { label: 'Cosmetic Dentistry', path: '/services' },
  ];

  return (
    <footer className="footer" role="contentinfo">
      {/* Wave Divider */}
      <div className="footer__wave">
        <svg viewBox="0 0 1440 55" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 C360,55 720,55 1080,27.5 C1260,13.75 1440,0 1440,0 L1440,55 L0,55 Z" />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="footer__main">
        {/* Column 1: Brand */}
        <div className="footer__brand">
          <Link to="/" className="footer__logo">
            <img
              src={siteConfig.images.logo}
              alt="Reyhan Dental Clinic"
              className="footer__logo-img"
              width="50"
              height="50"
            />
            <div className="footer__logo-text">
              <span className="footer__logo-name">REYHAN</span>
              <span className="footer__logo-subtitle">Dental Clinic</span>
            </div>
          </Link>
          <p className="footer__description">
            Premium dental care in Istanbul, Türkiye. Specializing in dental implants,
            Hollywood smile, veneers, and cosmetic dentistry. Your complete dental
            journey — perfectly planned.
          </p>
          <div className="footer__socials">
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Facebook"
            >
              f
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Instagram"
            >
              📷
            </a>
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="WhatsApp"
            >
              💬
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="footer__column-title">Quick Links</h4>
          <ul className="footer__links">
            {siteConfig.navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="footer__link">
                  <span className="footer__link-arrow">›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Services */}
        <div>
          <h4 className="footer__column-title">Our Services</h4>
          <ul className="footer__links">
            {serviceLinks.map((link, i) => (
              <li key={i}>
                <Link to={link.path} className="footer__link">
                  <span className="footer__link-arrow">›</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h4 className="footer__column-title">Contact Us</h4>
          <div className="footer__contact-list">
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📍</span>
              <div className="footer__contact-text">
                <span className="footer__contact-label">Address</span>
                <span className="footer__contact-value">{siteConfig.address.full}</span>
              </div>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📞</span>
              <div className="footer__contact-text">
                <span className="footer__contact-label">Phone</span>
                <span className="footer__contact-value">
                  <a href={`tel:${siteConfig.phone.localRaw}`}>{siteConfig.phone.local}</a>
                </span>
              </div>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">🌍</span>
              <div className="footer__contact-text">
                <span className="footer__contact-label">International</span>
                <span className="footer__contact-value">
                  <a href={`tel:${siteConfig.phone.internationalRaw}`}>{siteConfig.phone.international}</a>
                </span>
              </div>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">🌐</span>
              <div className="footer__contact-text">
                <span className="footer__contact-label">Website</span>
                <span className="footer__contact-value">
                  <a href={siteConfig.websiteUrl} target="_blank" rel="noopener noreferrer">
                    {siteConfig.website}
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <span className="footer__copyright">
          © {currentYear} Reyhan Dental Clinic. All rights reserved.
        </span>
        <span className="footer__bottom-tagline">
          Your Smile Journey, Our Priority ✨
        </span>
      </div>
    </footer>
  );
};

export default Footer;
