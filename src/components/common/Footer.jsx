import { Link } from 'react-router-dom';
import siteConfig from '../../data/siteConfig';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { label: 'Dental Implants', path: '/services#dental-implants' },
    { label: 'Hollywood Smile', path: '/services#hollywood-smile' },
    { label: 'Teeth Whitening', path: '/services#teeth-whitening' },
    { label: 'Zirconium Crowns', path: '/services#zirconium-crowns' },
    { label: 'Root Canal', path: '/services#root-canal' },
    { label: 'Cosmetic Dentistry', path: '/services#cosmetic-dentistry' },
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
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/>
              </svg>
            </a>
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="Instagram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__social-link"
              aria-label="WhatsApp"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12.031 0h-.033C5.385 0 .016 5.37.016 11.984c0 2.126.554 4.195 1.606 6.015L.03 24l6.155-1.614c1.761.954 3.754 1.457 5.813 1.457h.031c6.613 0 11.983-5.368 11.983-11.983C24.012 5.372 18.644 0 12.031 0zm6.57 17.15c-.279.788-1.619 1.472-2.222 1.545-.558.067-1.282.165-4.148-1.025-3.463-1.439-5.69-5.011-5.864-5.244-.173-.233-1.4-1.865-1.4-3.555 0-1.69.885-2.529 1.2-2.855.315-.327.683-.409.911-.409.227 0 .454.004.646.013.204.01.477-.079.746.568.279.669.957 2.342 1.042 2.516.084.175.14.379.034.589-.104.21-.158.339-.315.526-.157.186-.33.408-.472.559-.158.163-.326.342-.14.663.186.321.826 1.365 1.77 2.207 1.218 1.087 2.235 1.42 2.562 1.583.327.163.519.14.717-.087.198-.227.85-1.002 1.083-1.347.234-.344.467-.286.76-.175.293.111 1.844.869 2.159 1.026.315.158.525.234.601.362.076.128.076.74-.203 1.528z"/>
              </svg>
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
