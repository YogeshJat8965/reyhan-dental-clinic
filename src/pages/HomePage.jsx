import HeroSection from '../components/home/HeroSection';
import Marquee from '../components/home/Marquee';
import AboutMini from '../components/home/AboutMini';
import ServicesCarousel from '../components/home/ServicesCarousel';
import BeforeAfterSlider from '../components/home/BeforeAfterSlider';
import WhyChooseUs from '../components/home/WhyChooseUs';
import DoctorsMini from '../components/home/DoctorsMini';
import PatientJourney from '../components/home/PatientJourney';
import Testimonials from '../components/home/Testimonials';
import IstanbulGallery from '../components/home/IstanbulGallery';
import CTABanner from '../components/common/CTABanner';
import BrandMarquee from '../components/home/BrandMarquee';
import SEO from '../components/common/SEO';

const HomePage = () => {
  return (
    <main>
      <SEO 
        title="Premium Dental Care in Istanbul" 
        description="Get a Hollywood Smile in Istanbul with Reyhan Dental Clinic. We offer top-tier implants, veneers, and full VIP travel packages."
      />
      <HeroSection />
      <Marquee />
      <AboutMini />
      <ServicesCarousel />
      <BeforeAfterSlider />
      <WhyChooseUs />
      <DoctorsMini />
      <PatientJourney />
      <Testimonials />
      <IstanbulGallery />
      <CTABanner />
      <BrandMarquee />
    </main>
  );
};

export default HomePage;
