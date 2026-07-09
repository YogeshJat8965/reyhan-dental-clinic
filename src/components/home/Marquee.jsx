import './Marquee.css';

const Marquee = () => {
  const items = [
    "Free Airport Pickup",
    "Premium Dental Care",
    "24/7 Support",
    "Hollywood Smile",
    "International Patients Welcome",
    "Best Price Guarantee"
  ];

  // Repeat items to ensure smooth infinite scroll
  const marqueeContent = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee">
      <div className="marquee__track">
        <div className="marquee__content">
          {marqueeContent.map((item, index) => (
            <div key={index} className="marquee__item">
              <span className="marquee__icon">✦</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;
