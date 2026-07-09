import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import services from '../../data/services';
import './ServicesCarousel.css';

const ServicesCarousel = () => {
  // Duplicate services to create infinite loop effect
  const trackItems = [...services, ...services];

  return (
    <section className="services-sec">
      <div className="services-sec__header">
        <SectionHeading 
          cursive="Our Expertise"
          title="Transform Your Smile"
          highlight="Smile"
          subtitle="From routine care to full mouth restorations, our specialists provide world-class treatments using the latest technology."
        />
      </div>

      <div className="services-sec__track-wrap">
        <div className="services-sec__track">
          {trackItems.map((service, idx) => (
            <div key={`${service.id}-${idx}`} className="service-card">
              <div className="service-card__icon">{service.icon}</div>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__desc">{service.shortDesc}</p>
              <Link to={`/services#${service.id}`} className="service-card__link">
                Learn More <span>→</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCarousel;
