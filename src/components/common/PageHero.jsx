import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './PageHero.css';

/**
 * Reusable hero section for inner pages (Services, About, Pricing, etc.)
 */
const PageHero = ({ title, cursive, description, image }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="page-hero" ref={ref}>
      <img src={image} alt={title} className="page-hero__bg" />
      <div className="page-hero__overlay" />
      
      <div className={`page-hero__content animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}>
        {cursive && <span className="page-hero__cursive">{cursive}</span>}
        <h1 className="page-hero__title">{title}</h1>
        {description && <p className="page-hero__desc">{description}</p>}
      </div>
    </section>
  );
};

export default PageHero;
