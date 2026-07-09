import { Link } from 'react-router-dom';
import siteConfig from '../../data/siteConfig';
import { useCountUp } from '../../hooks/useCountUp';
import './HeroSection.css';

const StatItem = ({ stat }) => {
  const [ref, count] = useCountUp(stat.value, { decimals: stat.decimals });
  
  return (
    <div className="hero__stat-item" ref={ref}>
      <span className="hero__stat-value">
        {count}{stat.suffix}
      </span>
      <span className="hero__stat-label">{stat.label}</span>
    </div>
  );
};

const HeroSection = () => {
  const scrollToNext = (e) => {
    e.preventDefault();
    const nextSection = document.getElementById('about-mini');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      {/* Background Image & Overlay */}
      <img 
        src="/images/clinic/clinic-hero.png" 
        alt="Premium Dental Clinic" 
        className="hero__bg"
      />
      <div className="hero__overlay" />

      {/* Content */}
      <div className="hero__content">
        <h1 className="hero__title heading-serif animate-on-scroll animate-fade-up is-visible">
          Your Smile, Our Care
          <span className="hero__title-cursive stagger-2">Perfectly Planned!</span>
        </h1>
        
        <p className="hero__subtitle animate-on-scroll animate-fade-up is-visible stagger-3">
          Experience world-class dental treatments in Istanbul. 
          From airport pickup to your final perfect smile, we take care of your entire journey.
        </p>
        
        <div className="hero__actions animate-on-scroll animate-fade-up is-visible stagger-4">
          <a href={siteConfig.social.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
            Book Free Consultation
          </a>
          <Link to="/pricing" className="btn btn--outline btn--white btn--lg" style={{ borderColor: 'rgba(255,255,255,0.5)', color: 'white' }}>
            Explore Packages
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a href="#about-mini" className="hero__scroll" onClick={scrollToNext}>
        Scroll
        <svg className="hero__scroll-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </a>

      {/* Floating Stats */}
      <div className="hero__stats animate-on-scroll animate-fade-up is-visible stagger-5">
        <StatItem stat={siteConfig.stats[0]} />
        <div className="hero__stat-divider" />
        <StatItem stat={siteConfig.stats[1]} />
        <div className="hero__stat-divider" />
        <StatItem stat={siteConfig.stats[3]} />
      </div>
    </section>
  );
};

export default HeroSection;
