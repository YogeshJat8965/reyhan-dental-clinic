import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import SectionHeading from '../common/SectionHeading';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './BeforeAfterSlider.css';

const CustomHandle = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%' }}>
    <div className="ba-slider__line" style={{ flexGrow: 1 }} />
    <div className="ba-slider__handle">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6" />
        <polyline points="9 6 3 12 9 18" style={{ transform: 'translateX(6px)' }} />
      </svg>
    </div>
    <div className="ba-slider__line" style={{ flexGrow: 1 }} />
  </div>
);

const BeforeAfterSlider = () => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="before-after-sec" ref={ref}>
      <SectionHeading 
        cursive="Real Results"
        title="See The Transformation"
        highlight="Transformation"
        subtitle="Drag the slider to see real before & after results from our patients."
        light={true}
      />

      <div className={`before-after__container animate-on-scroll animate-scale-up ${isVisible ? 'is-visible' : ''}`}>
        
        {/* Slider 1 (User Provided) */}
        <div>
          <div className="slider-wrapper">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src="/images/before-after/before-dental-1.png" alt="Before Veneers" />}
              itemTwo={<ReactCompareSliderImage src="/images/before-after/after-dental-1.png" alt="After Veneers" />}
              style={{ width: '100%', aspectRatio: '1/1' }}
            />
            <div className="slider-tag slider-tag--before">BEFORE</div>
            <div className="slider-tag slider-tag--after">AFTER</div>
          </div>
          <div className="slider-caption">Hollywood Smile — Dental Veneers</div>
        </div>

        {/* Slider 2 (Implants) */}
        <div>
          <div className="slider-wrapper">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src="/images/before-after/before-implants.png" alt="Before Implants" />}
              itemTwo={<ReactCompareSliderImage src="/images/before-after/after-implants.png" alt="After Implants" />}
              style={{ width: '100%', aspectRatio: '1/1' }}
            />
            <div className="slider-tag slider-tag--before">BEFORE</div>
            <div className="slider-tag slider-tag--after">AFTER</div>
          </div>
          <div className="slider-caption">Full Mouth Restoration — Implants</div>
        </div>

        {/* Slider 3 (Whitening) */}
        <div>
          <div className="slider-wrapper">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src="/images/before-after/before-whitening.png" alt="Before Whitening" />}
              itemTwo={<ReactCompareSliderImage src="/images/before-after/after-whitening.png" alt="After Whitening" />}
              style={{ width: '100%', aspectRatio: '1/1' }}
            />
            <div className="slider-tag slider-tag--before">BEFORE</div>
            <div className="slider-tag slider-tag--after">AFTER</div>
          </div>
          <div className="slider-caption">Laser Teeth Whitening</div>
        </div>

        {/* Slider 4 (Crowns) */}
        <div>
          <div className="slider-wrapper">
            <ReactCompareSlider
              itemOne={<ReactCompareSliderImage src="/images/before-after/before-crowns.png" alt="Before Crowns" />}
              itemTwo={<ReactCompareSliderImage src="/images/before-after/after-crowns.png" alt="After Crowns" />}
              style={{ width: '100%', aspectRatio: '1/1' }}
            />
            <div className="slider-tag slider-tag--before">BEFORE</div>
            <div className="slider-tag slider-tag--after">AFTER</div>
          </div>
          <div className="slider-caption">Zirconium Crowns</div>
        </div>

      </div>
    </section>
  );
};

export default BeforeAfterSlider;
