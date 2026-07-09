import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './AboutClinic.css';

const AboutClinic = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="about-story" ref={ref}>
      <div className="about-story__inner">
        <div className={`about-story__content animate-on-scroll animate-fade-right ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading 
            align="left"
            cursive="Our Story"
            title="Excellence in Dental Care"
            highlight="Excellence"
          />
          
          <p className="about-story__text">
            Reyhan Dental Clinic was founded with a single vision: to provide world-class dental care in a comfortable, luxurious environment. Located in the beautiful city of Istanbul, we have grown to become a leading destination for both local patients and dental tourists from around the globe.
          </p>
          <p className="about-story__text">
            Our clinic is equipped with the latest dental technology, from 3D intraoral scanners to digital smile design software. This allows our specialists to plan and execute treatments with unmatched precision, ensuring results that are both aesthetically perfect and functionally sound.
          </p>
          <p className="about-story__text">
            But technology is only part of our story. What truly sets us apart is our team's dedication to personalized care. We understand that every smile is unique, and we take the time to listen to your goals, concerns, and expectations to craft a treatment plan tailored just for you.
          </p>
        </div>

        <div className={`about-story__images animate-on-scroll animate-fade-left ${isVisible ? 'is-visible' : ''} stagger-2`}>
          <img 
            src="/images/clinic/clinic-hero.png" 
            alt="Reyhan Dental Clinic Interior" 
            className="about-story__img-main"
          />
          <img 
            src="/images/services/dental-implants.jpg" 
            alt="Dental Tools" 
            className="about-story__img-float"
          />
        </div>
      </div>
    </section>
  );
};

export default AboutClinic;
