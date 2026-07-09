import SectionHeading from '../common/SectionHeading';
import testimonials from '../../data/testimonials';
import './Testimonials.css';

const Testimonials = () => {
  // Duplicate for infinite scroll
  const trackItems = [...testimonials, ...testimonials];

  return (
    <section className="testimonials-sec">
      <SectionHeading 
        cursive="Patient Stories"
        title="What People Say"
        highlight="Say"
        subtitle="Don't just take our word for it. Read about the experiences of our international patients who transformed their smiles."
      />

      <div className="testi__track-wrap">
        <div className="testi__track">
          {trackItems.map((testi, idx) => (
            <div key={`${testi.id}-${idx}`} className="testi-card">
              <div className="testi-card__stars">
                {'★'.repeat(testi.rating)}{'☆'.repeat(5 - testi.rating)}
              </div>
              <p className="testi-card__text">"{testi.text}"</p>
              
              <div className="testi-card__user">
                <div className="testi-card__avatar">
                  {testi.name.charAt(0)}
                </div>
                <div className="testi-card__info">
                  <span className="testi-card__name">{testi.name}</span>
                  <span className="testi-card__country">
                    {testi.flag} {testi.country} — {testi.treatment}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
