import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './IstanbulGallery.css';

const IstanbulGallery = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="ist-gallery-sec" ref={ref}>
      <SectionHeading 
        cursive="Dental Tourism"
        title="Discover Beautiful Istanbul"
        highlight="Istanbul"
        subtitle="Combine your dental treatment with an unforgettable holiday in one of the world's most beautiful and historic cities."
      />

      <div className={`ist-gallery__grid animate-on-scroll animate-scale-up ${isVisible ? 'is-visible' : ''}`}>
        <div className="ist-gallery__item ist-gallery__item--large">
          <img src="/images/istanbul/bosphorus.png" alt="Istanbul Bosphorus" className="ist-gallery__img" loading="lazy" />
          <div className="ist-gallery__overlay">Bosphorus Sunset</div>
        </div>
        
        <div className="ist-gallery__item">
          <img src="/images/istanbul/hagia.png" alt="Hagia Sophia" className="ist-gallery__img" loading="lazy" />
          <div className="ist-gallery__overlay">Historic Landmarks</div>
        </div>
        
        <div className="ist-gallery__item">
          <img src="/images/istanbul/istanbul-skyline.png" alt="Istanbul Golden Hour" className="ist-gallery__img" loading="lazy" />
          <div className="ist-gallery__overlay">Golden Horn View</div>
        </div>
        
        <div className="ist-gallery__item ist-gallery__item--wide">
          <img src="/images/istanbul/galata.png" alt="Galata Tower" className="ist-gallery__img" loading="lazy" />
          <div className="ist-gallery__overlay">Galata District</div>
        </div>
      </div>
    </section>
  );
};

export default IstanbulGallery;
