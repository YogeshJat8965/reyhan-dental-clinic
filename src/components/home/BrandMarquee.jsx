import './BrandMarquee.css';

const brands = [
  "Straumann",
  "Ivoclar",
  "MegaGen",
  "Medentika",
  "Invisalign",
  "Nobel Biocare",
  "Zolid Bion"
];

const BrandMarquee = () => {
  // Triple the array for smooth infinite scroll
  const trackItems = [...brands, ...brands, ...brands];

  return (
    <section className="brands-sec">
      <h4 className="brands__title">Trusted Global Partners</h4>
      
      <div className="brands__track-wrap">
        <div className="brands__track">
          {trackItems.map((brand, idx) => (
            <div key={idx} className="brands__item">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandMarquee;
