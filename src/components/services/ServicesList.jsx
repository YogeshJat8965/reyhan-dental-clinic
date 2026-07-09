import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import services from '../../data/services';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './ServicesList.css';

const ServiceBlock = ({ service, index }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div id={service.id} className="service-block" ref={ref}>
      <div className={`service-block__image animate-on-scroll ${index % 2 === 0 ? 'animate-fade-right' : 'animate-fade-left'} ${isVisible ? 'is-visible' : ''}`}>
        
        {service.beforeImage && service.afterImage ? (
          <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src={service.beforeImage} alt={`Before ${service.title}`} />}
              itemTwo={<ReactCompareSliderImage src={service.afterImage} alt={`After ${service.title}`} />}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{ position: 'absolute', bottom: '15px', left: '15px', padding: '4px 12px', background: '#ef4444', color: 'white', fontSize: '0.75rem', fontWeight: 'bold', borderRadius: '20px', pointerEvents: 'none', zIndex: 10, letterSpacing: '0.1em' }}>BEFORE</div>
            <div style={{ position: 'absolute', bottom: '15px', right: '15px', padding: '4px 12px', background: '#10b981', color: 'white', fontSize: '0.75rem', fontWeight: 'bold', borderRadius: '20px', pointerEvents: 'none', zIndex: 10, letterSpacing: '0.1em' }}>AFTER</div>
          </div>
        ) : (
          <img src={service.image} alt={service.title} loading="lazy" />
        )}

        {service.startingPrice && (
          <div className="service-block__price-tag">
            From {service.startingPrice}
          </div>
        )}
      </div>

      <div className={`service-block__content animate-on-scroll ${index % 2 === 0 ? 'animate-fade-left' : 'animate-fade-right'} ${isVisible ? 'is-visible' : ''}`}>
        <h2 className="service-block__title">{service.title}</h2>
        <p className="service-block__desc">{service.description}</p>
        
        <ul className="service-block__features">
          {service.features.map((feature, idx) => (
            <li key={idx} className="service-block__feature">
              {feature}
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn btn--outline">
          Consult Our Experts
        </a>
      </div>
    </div>
  );
};

const ServicesList = () => {
  const { hash } = useLocation();

  // Handle hash scrolling for when user clicks a service from Home page
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          // Adjust for fixed navbar
          const y = element.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  }, [hash]);

  return (
    <section className="services-page-list">
      <div className="services-page__container">
        {services.map((service, idx) => (
          <ServiceBlock key={service.id} service={service} index={idx} />
        ))}
      </div>
    </section>
  );
};

export default ServicesList;
