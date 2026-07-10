import { Link } from 'react-router-dom';
import siteConfig from '../../data/siteConfig';
import { useCountUp } from '../../hooks/useCountUp';
import reyhanVideo from '../../assets/reyhan.mp4';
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
  return (
    <section className="hero">
      {/* Background Video & Overlay */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="hero__bg"
      >
        <source src={reyhanVideo} type="video/mp4" />
      </video>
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
          <Link to="/pricing" className="btn btn--white btn--lg" style={{ color: 'var(--color-primary-navy)' }}>
            Explore Packages
          </Link>
        </div>
      </div>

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
