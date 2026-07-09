import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './SectionHeading.css';

/**
 * Reusable section heading with optional cursive accent.
 *
 * @param {string} cursive - Optional cursive text above the title
 * @param {string} title - Main heading text
 * @param {string} highlight - Text within title to highlight in teal
 * @param {string} subtitle - Optional subtitle text below
 * @param {'center'|'left'} align - Text alignment
 * @param {boolean} light - If true, uses white text (for dark backgrounds)
 */
const SectionHeading = ({
  cursive,
  title,
  highlight,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const [ref, isVisible] = useScrollAnimation();

  // Build title with highlight
  const renderTitle = () => {
    if (!highlight) return title;

    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="section-heading__highlight">{highlight}</span>
        {parts[1] || ''}
      </>
    );
  };

  return (
    <div
      ref={ref}
      className={`section-heading ${align === 'left' ? 'section-heading--left' : ''} animate-on-scroll animate-fade-up ${isVisible ? 'is-visible' : ''}`}
    >
      {cursive && (
        <span className="section-heading__cursive">{cursive}</span>
      )}
      <h2 className={`section-heading__title ${light ? 'section-heading__title--white' : ''}`}>
        {renderTitle()}
      </h2>
      <div className="section-heading__line" />
      {subtitle && (
        <p className={`section-heading__subtitle ${light ? 'section-heading__subtitle--white' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
