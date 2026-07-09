import PageHero from '../components/common/PageHero';
import FullGallery from '../components/gallery/FullGallery';
import CTABanner from '../components/common/CTABanner';
import SEO from '../components/common/SEO';

const GalleryPage = () => {
  return (
    <main>
      <SEO 
        title="Smile Transformations Gallery" 
        description="View our before and after photos of Hollywood smile makeovers, dental implants, and zirconium crowns at Reyhan Dental Clinic."
      />
      <PageHero 
        cursive="Our Portfolio"
        title="Gallery & Results"
        description="Browse through our successful smile transformations and take a look inside our modern dental clinic in Istanbul."
        image="/images/services/smile-design.jpg"
      />
      
      <FullGallery />
      
      <CTABanner 
        cursive="Want these results?"
        title="Get Your Own Hollywood Smile"
        subtitle="Contact us today for a free evaluation. Our experts will design the perfect smile tailored to your facial features."
        buttonText="Book Free Consultation"
      />
    </main>
  );
};

export default GalleryPage;
