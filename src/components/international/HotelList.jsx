import SectionHeading from '../common/SectionHeading';
import { hotelPackages } from '../../data/pricing';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './HotelList.css';

const HotelList = () => {
  const [ref, isVisible] = useScrollAnimation();

  // Add some descriptive text to the raw pricing data
  const hotelDetails = [
    {
      ...hotelPackages[0],
      stars: 3,
      desc: 'Comfortable, clean, and centrally located local hotels. Perfect for patients looking for budget-friendly accommodation without compromising on safety and basic amenities.',
      image: '/images/hotel/3-star.png'
    },
    {
      ...hotelPackages[1],
      stars: 4,
      desc: 'Premium international hotel chains offering spacious rooms, fitness centers, and excellent dining options. A perfect balance of luxury and value.',
      image: '/images/hotel/4-star.png'
    },
    {
      ...hotelPackages[2],
      stars: 5,
      desc: 'The ultimate luxury experience. World-renowned 5-star hotels offering spa services, Bosphorus views, and VIP concierge services for an unforgettable stay.',
      image: '/images/hotel/5-star.png'
    }
  ];

  return (
    <section className="hotel-list" ref={ref}>
      <SectionHeading 
        cursive="Rest & Recover"
        title="Our Partner Hotels"
        highlight="Hotels"
        subtitle="We have partnered with the best hotels in Istanbul to ensure your stay is as comfortable as your treatment."
      />

      <div className="hotel-list__container">
        {hotelDetails.map((hotel, idx) => (
          <div 
            key={idx} 
            className={`hotel-card animate-on-scroll ${idx % 2 === 0 ? 'animate-fade-right' : 'animate-fade-left'} ${isVisible ? 'is-visible' : ''}`}
          >
            <div className="hotel-card__img-wrap">
              <img src={hotel.image} alt={hotel.tier} className="hotel-card__img" loading="lazy" />
            </div>
            
            <div className="hotel-card__content">
              <h3 className="hotel-card__tier">
                {hotel.label}
                <span className="hotel-card__stars">
                  {'★'.repeat(hotel.stars)}
                </span>
              </h3>
              <p className="hotel-card__desc">{hotel.desc}</p>
              
              <div className="hotel-card__price">
                {hotel.currency}{hotel.doubleRoom}
                <span className="hotel-card__price-sub">/ night (Breakfast Included)</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HotelList;
