import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './TourismInfo.css';

const features = [
  {
    icon: '🗣️',
    title: 'Multilingual Support',
    desc: 'Our staff speaks fluent English, Arabic, and Russian. A dedicated patient coordinator will translate and assist you throughout your entire journey.'
  },
  {
    icon: '🏨',
    title: 'Luxury Accommodation',
    desc: 'Stay comfortably in our partner 4 and 5-star hotels located in the heart of Istanbul, carefully selected for our patients.'
  },
  {
    icon: '🚙',
    title: 'VIP Transfers',
    desc: 'From the moment you land, our private VIP vehicles will transport you safely between the airport, hotel, and our clinic.'
  }
];

const TourismInfo = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="tourism-info" ref={ref}>
      <div className="tourism-info__container">
        <SectionHeading 
          cursive="Beyond Dentistry"
          title="Your Complete Travel Experience"
          highlight="Travel Experience"
          subtitle="We take care of every detail so you can focus on enjoying your new smile and your vacation in Turkey."
        />

        <div className="tourism__grid">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className={`tourism-card animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${idx * 0.2}s` }}
            >
              <div className="tourism-card__icon">{feature.icon}</div>
              <h3 className="tourism-card__title">{feature.title}</h3>
              <p className="tourism-card__desc">{feature.desc}</p>
            </div>
          ))}
        </div>

        <div className={`tourism-banner animate-on-scroll animate-scale-up ${isVisible ? 'is-visible' : ''} stagger-3`}>
          <img src="/images/istanbul/istanbul-skyline.png" alt="Istanbul City" className="tourism-banner__img" />
          <div className="tourism-banner__content">
            <h2 className="tourism-banner__title">Discover the Magic of Istanbul</h2>
            <p className="tourism-banner__desc">
              Combine your dental treatment with a holiday in one of the world's most historic and beautiful cities. Visit the Grand Bazaar, cruise the Bosphorus, and enjoy world-renowned Turkish cuisine while we craft your perfect smile.
            </p>
            <div>
              <Link to="/accommodation" className="btn btn--primary">
                View Accommodation Options
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourismInfo;
