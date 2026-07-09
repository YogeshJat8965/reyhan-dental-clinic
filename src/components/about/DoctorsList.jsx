import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import doctors from '../../data/doctors';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './DoctorsList.css';

const DoctorProfile = ({ doc, index }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div id={doc.id} className="doc-profile" ref={ref}>
      <div className={`doc-profile__image-wrap animate-on-scroll ${index % 2 === 0 ? 'animate-fade-right' : 'animate-fade-left'} ${isVisible ? 'is-visible' : ''}`}>
        <img src={doc.image} alt={doc.name} className="doc-profile__image" loading="lazy" />
      </div>

      <div className={`doc-profile__content animate-on-scroll ${index % 2 === 0 ? 'animate-fade-left' : 'animate-fade-right'} ${isVisible ? 'is-visible' : ''}`}>
        <h2 className="doc-profile__name">{doc.name}</h2>
        <span className="doc-profile__title">{doc.title}</span>
        
        <p className="doc-profile__bio">{doc.bio}</p>

        <h3 className="doc-profile__section-title">Specializations</h3>
        <ul className="doc-profile__list">
          {doc.specializations.map((spec, i) => (
            <li key={i} className="doc-profile__list-item">{spec}</li>
          ))}
        </ul>
        
        <h3 className="doc-profile__section-title">Highlights</h3>
        <ul className="doc-profile__list">
          {doc.highlights.map((highlight, i) => (
            <li key={i} className="doc-profile__list-item">{highlight}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const DoctorsList = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          const y = element.getBoundingClientRect().top + window.scrollY - 100;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 100);
    }
  }, [hash]);

  return (
    <section className="doctors-list">
      <SectionHeading 
        cursive="Meet The Experts"
        title="Our Medical Team"
        highlight="Medical Team"
        subtitle="Highly qualified and internationally experienced specialists dedicated to your smile."
      />
      
      <div className="doctors-list__container">
        {doctors.map((doc, idx) => (
          <DoctorProfile key={doc.id} doc={doc} index={idx} />
        ))}
      </div>
    </section>
  );
};

export default DoctorsList;
