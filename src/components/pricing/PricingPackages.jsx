import { allOn4Packages, allOn6Packages, hollywoodSmilePackages } from '../../data/pricing';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './PricingPackages.css';

const PricingCard = ({ pkg, index }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div 
      className={`pricing-card animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
      ref={ref}
    >
      <div className="pricing-card__origin">
        {pkg.flag} {pkg.origin}
      </div>
      <h3 className="pricing-card__brand">{pkg.brand}</h3>
      <div className="pricing-card__treatment">{pkg.treatment}</div>
      <div className="pricing-card__price">
        <span className="pricing-card__price-currency">€</span>
        {pkg.price.toLocaleString()}
      </div>
      
      <div className="pricing-card__features">
        <p style={{ color: 'var(--color-text-medium)', lineHeight: 1.5 }}>{pkg.description}</p>
      </div>
      
      <a href="#contact" className="btn btn--primary pricing-card__btn">
        Book This Package
      </a>
    </div>
  );
};

const PricingPackages = () => {
  return (
    <section className="pricing-packages">
      <div className="pricing-packages__container">
        
        {/* All-on-4 Category */}
        <div className="pricing__category">
          <div className="pricing__category-header">
            <h2 className="pricing__category-title">All-on-4 Implants</h2>
            <p className="pricing__category-desc">Full arch restoration using 4 premium implants. Includes extraction, implants, temporary prostheses, and permanent crowns.</p>
          </div>
          <div className="pricing__grid">
            {allOn4Packages.map((pkg, idx) => (
              <PricingCard key={pkg.id} pkg={pkg} index={idx} />
            ))}
          </div>
        </div>

        {/* All-on-6 Category */}
        <div className="pricing__category">
          <div className="pricing__category-header">
            <h2 className="pricing__category-title">All-on-6 Implants</h2>
            <p className="pricing__category-desc">Maximum stability full arch restoration using 6 premium implants. Perfect for robust, long-lasting results.</p>
          </div>
          <div className="pricing__grid">
            {allOn6Packages.map((pkg, idx) => (
              <PricingCard key={pkg.id} pkg={pkg} index={idx} />
            ))}
          </div>
        </div>

        {/* Hollywood Smile Category */}
        <div className="pricing__category">
          <div className="pricing__category-header">
            <h2 className="pricing__category-title">Hollywood Smile Makeover</h2>
            <p className="pricing__category-desc">Complete smile transformation with 24 premium crowns/veneers. Includes digital smile design and scaling.</p>
          </div>
          <div className="pricing__grid">
            {hollywoodSmilePackages.map((pkg, idx) => (
              <PricingCard key={pkg.id} pkg={pkg} index={idx} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PricingPackages;
