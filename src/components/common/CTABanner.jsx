import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import siteConfig from '../../data/siteConfig';
import './CTABanner.css';

/**
 * Reusable CTA Banner — full-width gradient section with heading + CTA button.
 *
 * @param {string} cursive - Optional cursive text
 * @param {string} title - Main heading
 * @param {string} subtitle - Optional description
 * @param {string} buttonText - CTA button text
 * @param {string} buttonLink - CTA button URL
 * @param {boolean} showPhone - Whether to show phone number
 */
const CTABanner = ({
  cursive = 'Ready to transform?',
  title = 'Book Your Free Consultation Today',
  subtitle = 'Take the first step towards your perfect smile. Contact us for a free consultation and personalized treatment plan.',
  buttonText = 'Get Free Consultation',
  buttonLink,
  showPhone = true,
}) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="cta-banner" ref={ref}>
      <div className={`cta-banner__inner animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}>
        {cursive && <span className="cta-banner__cursive">{cursive}</span>}
        <h2 className="cta-banner__title">{title}</h2>
        {subtitle && <p className="cta-banner__subtitle">{subtitle}</p>}
        <div className="cta-banner__actions">
          <a
            href={buttonLink || siteConfig.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--white btn--lg"
          >
            {buttonText}
          </a>
          {showPhone && (
            <div className="cta-banner__phone">
              📞{' '}
              <a href={`tel:${siteConfig.phone.internationalRaw}`}>
                {siteConfig.phone.international}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
