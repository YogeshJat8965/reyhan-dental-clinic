import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import doctors from '../../data/doctors';
import './DoctorsMini.css';

const DoctorsMini = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="doc-mini-sec" ref={ref}>
      <SectionHeading 
        cursive="Our Experts"
        title="Meet Your Doctors"
        highlight="Doctors"
        subtitle="Our highly skilled specialists are dedicated to providing you with the best possible care."
      />

      <div className="doc-mini__grid">
        {doctors.map((doc, idx) => (
          <div 
            key={doc.id} 
            className={`doc-card animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: `${idx * 0.2}s` }}
          >
            <div className="doc-card__img-wrap">
              <img src={doc.image} alt={doc.name} className="doc-card__img" loading="lazy" />
            </div>
            <div className="doc-card__content">
              {doc.cursivePrefix && <span className="doc-card__cursive">{doc.cursivePrefix}</span>}
              <h3 className="doc-card__name">{doc.name}</h3>
              <span className="doc-card__title">{doc.title}</span>
              <p className="doc-card__tagline">"{doc.tagline}"</p>
              <Link to={`/about#${doc.id}`} className="btn btn--outline doc-card__link">
                View Profile
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DoctorsMini;
