import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './AboutMini.css';

const AboutMini = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section id="about-mini" className="about-mini" ref={ref}>
      <div className="about-mini__inner">
        
        {/* Content Side */}
        <div className={`about-mini__content animate-on-scroll animate-fade-right ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading 
            align="left"
            cursive="Welcome to"
            title="Reyhan Dental Clinic"
            subtitle=""
          />
          
          <p className="about-mini__text">
            Situated in the heart of Istanbul, Reyhan Dental Clinic is a premier destination for advanced dental treatments and cosmetic dentistry. We combine state-of-the-art technology with a passion for perfection to deliver smiles that change lives. 
            <br/><br/>
            For our international patients, we offer a comprehensive dental tourism experience, handling everything from your airport transfer to your luxury accommodation.
          </p>

          <div className="about-mini__features">
            <div className="about-mini__feature">
              <div className="about-mini__feature-icon">🏅</div>
              <span className="about-mini__feature-text">Premium<br/>Materials</span>
            </div>
            <div className="about-mini__feature">
              <div className="about-mini__feature-icon">🏥</div>
              <span className="about-mini__feature-text">Modern<br/>Facilities</span>
            </div>
            <div className="about-mini__feature">
              <div className="about-mini__feature-icon">✈️</div>
              <span className="about-mini__feature-text">Full Travel<br/>Support</span>
            </div>
            <div className="about-mini__feature">
              <div className="about-mini__feature-icon">💯</div>
              <span className="about-mini__feature-text">Guaranteed<br/>Results</span>
            </div>
          </div>

          <Link to="/about" className="btn btn--primary">
            More About Us
          </Link>
        </div>

        {/* Images Side */}
        <div className={`about-mini__images animate-on-scroll animate-fade-left ${isVisible ? 'is-visible' : ''} stagger-2`}>
          <div className="about-mini__img-wrapper">
            <img 
              src="/images/clinic/clinic-hero.png" 
              alt="Clinic Interior" 
              className="about-mini__img" 
              loading="lazy"
            />
          </div>
          <div className="about-mini__img-wrapper">
            <img 
              src="/images/istanbul/istanbul-skyline.png" 
              alt="Istanbul Tourism" 
              className="about-mini__img" 
              loading="lazy"
            />
          </div>

          <div className="about-mini__badge">
            <span className="about-mini__badge-value">15+</span>
            <span className="about-mini__badge-label">Years of<br/>Experience</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutMini;
