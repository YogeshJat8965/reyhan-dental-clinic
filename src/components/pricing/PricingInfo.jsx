import { transferPricing, hotelPackages } from '../../data/pricing';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './PricingInfo.css';

const InfoIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pricing-info__note-icon"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>);

const PricingInfo = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="pricing-info" ref={ref}>
      <div className="pricing-info__container">
        
        {/* Transfers */}
        <div className={`pricing-info__card animate-on-scroll animate-fade-right ${isVisible ? 'is-visible' : ''}`}>
          <div className="pricing-info__img-wrap">
            <img src="/images/mercedes_vito.png" alt="Mercedes Vito VIP Transfer" className="pricing-info__img" />
          </div>
          <div className="pricing-info__content">
            <h2 className="pricing-info__title">VIP Transfers</h2>
            <table className="pricing-info__table">
              <thead>
                <tr>
                  <th>Route</th>
                  <th style={{ textAlign: 'right' }}>Price</th>
                </tr>
              </thead>
              <tbody>
                {Object.values(transferPricing).map((rate, idx) => (
                  <tr key={idx}>
                    <td>{rate.name}</td>
                    <td>€{rate.airportToHotel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="pricing-info__note">
              <InfoIcon />
              <p>Transfers are often included for free in our comprehensive treatment packages. Contact us to verify.</p>
            </div>
          </div>
        </div>

        {/* Hotels */}
        <div className={`pricing-info__card animate-on-scroll animate-fade-left ${isVisible ? 'is-visible' : ''} stagger-2`}>
          <div className="pricing-info__img-wrap">
            <img src="/images/hotel/5-star.png" alt="Luxury Partner Hotels" className="pricing-info__img" />
          </div>
          <div className="pricing-info__content">
            <h2 className="pricing-info__title">Partner Hotels</h2>
            <table className="pricing-info__table">
              <thead>
                <tr>
                  <th>Hotel Tier</th>
                  <th style={{ textAlign: 'right' }}>Price per night</th>
                </tr>
              </thead>
              <tbody>
                {hotelPackages.map((hotel, idx) => (
                  <tr key={idx}>
                    <td>
                      {hotel.label} <br/>
                    </td>
                    <td>{hotel.currency}{hotel.doubleRoom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="pricing-info__note">
              <InfoIcon />
              <p>Breakfast is included in all hotel stays. We handle all bookings for you.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PricingInfo;
