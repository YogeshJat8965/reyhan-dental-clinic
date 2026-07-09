import PageHero from '../components/common/PageHero';
import TourismInfo from '../components/international/TourismInfo';
import PatientJourney from '../components/home/PatientJourney';
import IstanbulGallery from '../components/home/IstanbulGallery';
import CTABanner from '../components/common/CTABanner';
import SEO from '../components/common/SEO';

const InternationalPage = () => {
  return (
    <main>
      <SEO 
        title="International Dental Tourism" 
        description="Experience world-class dental care in Istanbul. We provide free VIP airport transfers, multilingual support, and full itinerary planning."
      />
      <PageHero 
        cursive="Welcome to Turkey"
        title="Dental Tourism in Istanbul"
        description="Experience world-class dental care while enjoying a luxurious holiday in one of the most beautiful cities in the world. We take care of everything from your flights to your final smile."
        image="/images/istanbul/istanbul-skyline.png"
      />
      
      <TourismInfo />
      
      {/* Reusing PatientJourney from Home Page */}
      <PatientJourney />
      
      {/* Reusing IstanbulGallery from Home Page */}
      <IstanbulGallery />
      
      <CTABanner 
        cursive="Ready for your trip?"
        title="Let's Plan Your Journey"
        subtitle="Contact our international patient coordinators. We will provide a free evaluation and a full itinerary for your treatment in Istanbul."
        buttonText="Get Free Itinerary"
      />
    </main>
  );
};

export default InternationalPage;
