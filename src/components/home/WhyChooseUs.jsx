import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './WhyChooseUs.css';

const features = [
  {
    icon: '👨‍⚕️',
    title: 'Expert Specialists',
    desc: 'Our team consists of highly qualified dental surgeons and cosmetic specialists with international experience.',
    image: '/images/why-choose-us/expert.png',
    tags: ['Highly Qualified', 'International', 'Experienced']
  },
  {
    icon: '💎',
    title: 'Premium Materials',
    desc: 'We use only top-tier global brands like Straumann, Ivoclar, and MegaGen for guaranteed longevity.',
    image: '/images/why-choose-us/materials.png',
    tags: ['Straumann', 'Ivoclar', 'MegaGen']
  },
  {
    icon: '✈️',
    title: 'Dental Tourism',
    desc: 'From VIP airport transfers to 5-star hotel stays, we organize your entire trip seamlessly.',
    image: '/images/istanbul/bosphorus.png',
    tags: ['VIP Transfers', '5-Star Hotels', 'Full Itinerary']
  },
  {
    icon: '🔬',
    title: 'Advanced Tech',
    desc: '3D scanning, digital smile design, and state-of-the-art panoramic X-rays for perfect precision.',
    image: '/images/services/smile-design.jpg',
    tags: ['3D Scanning', 'Digital Design', 'Panoramic X-rays']
  }
];

const WhyChooseUs = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="why-sec" ref={ref}>
      <SectionHeading 
        cursive="The Reyhan Difference"
        title="Why Choose Us"
        highlight="Choose"
        subtitle="We blend world-class dental expertise with Turkish hospitality to offer you an unmatched medical experience."
      />

      <div className="why-sec__grid">
        {features.map((feature, idx) => (
          <div 
            key={idx} 
            className={`why-card animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: `${idx * 0.15}s` }}
          >
            <div className="why-card__image-wrap">
              <img src={feature.image} alt={feature.title} className="why-card__image" loading="lazy" />
              <div className="why-card__image-overlay"></div>
            </div>

            <div className="why-card__body">
              <div className="why-card__icon-badge">
                <span>{feature.icon}</span>
              </div>

              <h3 className="why-card__title">{feature.title}</h3>
              <p className="why-card__desc">{feature.desc}</p>

              <div className="why-card__tags">
                {feature.tags.map((tag, tagIdx) => (
                  <span key={tagIdx} className="why-card__tag">
                    <span className="why-card__tag-dot"></span>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
