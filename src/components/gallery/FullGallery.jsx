import { useState } from 'react';
import SectionHeading from '../common/SectionHeading';
import './FullGallery.css';

const galleryItems = [
  // Before / After
  { id: 1, type: 'before-after', src: '/images/before-after/after-implants.png', alt: 'Dental Implants Result' },
  { id: 2, type: 'before-after', src: '/images/before-after/after-crowns.png', alt: 'Zirconium Crowns Result' },
  { id: 3, type: 'before-after', src: '/images/before-after/after-whitening.png', alt: 'Teeth Whitening Result' },
  { id: 4, type: 'before-after', src: '/images/before-after/after-dental-1.png', alt: 'Hollywood Smile Transformation' },
  
  // Clinic & Team
  { id: 5, type: 'clinic', src: '/images/clinic/clinic-hero.png', alt: 'Modern Clinic Interior' },
  { id: 6, type: 'clinic', src: '/images/services/services-hero.png', alt: 'Advanced Treatment Room' },
  { id: 7, type: 'clinic', src: '/images/services/smile-design.jpg', alt: 'Digital Smile Design' },
  { id: 8, type: 'clinic', src: '/images/doctors/dr-merve.png', alt: 'Dr. Merve Kandemir', alignTop: true },
  { id: 81, type: 'clinic', src: '/images/doctors/dr-nasrat.png', alt: 'Dr. Nasrat', alignTop: true },
  
  // Hotels & Transfers
  { id: 9, type: 'hotel-transfer', src: '/images/hotel/5-star.png', alt: '5-Star Luxury Partner Hotel' },
  { id: 10, type: 'hotel-transfer', src: '/images/hotel/4-star.png', alt: 'Premium 4-Star Hotel Room' },
  { id: 11, type: 'hotel-transfer', src: '/images/hotel/3-star.png', alt: 'Comfortable 3-Star Hotel' },
  { id: 12, type: 'hotel-transfer', src: '/images/mercedes_vito.png', alt: 'VIP Mercedes Vito Transfer' },
  
  // Istanbul Views
  { id: 13, type: 'istanbul', src: '/images/istanbul/hagia.png', alt: 'Hagia Sophia, Istanbul' },
  { id: 14, type: 'istanbul', src: '/images/istanbul/bosphorus.png', alt: 'Bosphorus View' },
  { id: 15, type: 'istanbul', src: '/images/istanbul/galata.png', alt: 'Galata Tower' },
  { id: 16, type: 'istanbul', src: '/images/istanbul/istanbul-skyline.png', alt: 'Istanbul Skyline' },
];

const FullGallery = () => {
  const [filter, setFilter] = useState('all');
  const [lightboxImg, setLightboxImg] = useState(null);

  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.type === filter);

  return (
    <section className="full-gallery">
      <div className="gallery__container">
        
        <SectionHeading 
          cursive="Our Work"
          title="Smile Transformations & Clinic"
          highlight="Transformations"
          subtitle="Explore our state-of-the-art facilities and see the life-changing results we've achieved for our patients."
        />

        <div className="gallery__filters">
          <button 
            className={`gallery__filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Photos
          </button>
          <button 
            className={`gallery__filter-btn ${filter === 'before-after' ? 'active' : ''}`}
            onClick={() => setFilter('before-after')}
          >
            Before / After
          </button>
          <button 
            className={`gallery__filter-btn ${filter === 'clinic' ? 'active' : ''}`}
            onClick={() => setFilter('clinic')}
          >
            Clinic & Team
          </button>
          <button 
            className={`gallery__filter-btn ${filter === 'hotel-transfer' ? 'active' : ''}`}
            onClick={() => setFilter('hotel-transfer')}
          >
            Hotels & VIP Transfers
          </button>
          <button 
            className={`gallery__filter-btn ${filter === 'istanbul' ? 'active' : ''}`}
            onClick={() => setFilter('istanbul')}
          >
            Istanbul Views
          </button>
        </div>

        <div className="gallery__grid">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="gallery__item animate-fade-up"
              onClick={() => setLightboxImg(item.src)}
            >
              <img 
                src={item.src} 
                alt={item.alt} 
                className={`gallery__img ${item.alignTop ? 'gallery__img--top' : ''}`} 
                loading="lazy" 
              />
              <div className="gallery__overlay">
                <span className="gallery__icon">🔍</span>
                <span className="gallery__title">{item.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <div 
        className={`lightbox ${lightboxImg ? 'is-open' : ''}`}
        onClick={() => setLightboxImg(null)}
      >
        {lightboxImg && (
          <div className="lightbox__content" onClick={e => e.stopPropagation()}>
            <button className="lightbox__close" onClick={() => setLightboxImg(null)}>✕</button>
            <img src={lightboxImg} alt="Enlarged" className="lightbox__img" />
          </div>
        )}
      </div>
    </section>
  );
};

export default FullGallery;
