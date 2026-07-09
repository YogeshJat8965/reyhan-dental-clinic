import PageHero from '../components/common/PageHero';
import HotelList from '../components/international/HotelList';
import PricingInfo from '../components/pricing/PricingInfo';
import CTABanner from '../components/common/CTABanner';
import SEO from '../components/common/SEO';

const AccommodationPage = () => {
  return (
    <main>
      <SEO 
        title="Luxury Hotels & VIP Transfers" 
        description="Rest and recover in our partnered 4 and 5-star hotels in Istanbul. VIP transfers between airport, hotel, and clinic are included."
      />
      <PageHero 
        cursive="Comfort & Luxury"
        title="Accommodation & Transfers"
        description="We partner with Istanbul's finest hotels and provide VIP transportation to ensure your dental holiday is as relaxing and comfortable as possible."
        image="/images/istanbul/hotel.jpg"
      />
      
      <HotelList />
      
      {/* Reusing PricingInfo to show transfer routes and hotel summary */}
      <PricingInfo />
      
      <CTABanner 
        cursive="Need help choosing?"
        title="Let Us Book Everything For You"
        subtitle="Our patient coordinators can help you select the perfect hotel based on your preferences and budget. We handle all reservations."
        buttonText="Contact Coordinator"
      />
    </main>
  );
};

export default AccommodationPage;
