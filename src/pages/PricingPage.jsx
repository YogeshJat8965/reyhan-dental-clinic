import PageHero from '../components/common/PageHero';
import PricingPackages from '../components/pricing/PricingPackages';
import HotelList from '../components/international/HotelList';
import PricingInfo from '../components/pricing/PricingInfo';
import CTABanner from '../components/common/CTABanner';
import SEO from '../components/common/SEO';

const PricingPage = () => {
  return (
    <main>
      <SEO 
        title="Dental Packages & Prices" 
        description="Transparent pricing for dental implants, veneers, and full Hollywood smile packages. Save up to 70% compared to UK/US prices."
      />
      <PageHero 
        cursive="Transparent Costs"
        title="Pricing & Packages"
        description="Premium dental care in Istanbul at a fraction of the cost in the UK, Europe, or the US. No hidden fees, just honest pricing."
        image="/images/istanbul/istanbul-skyline.png"
      />
      
      <PricingPackages />
      
      <HotelList />
      
      <PricingInfo />
      
      <CTABanner 
        cursive="Get a custom quote"
        title="Your Personalized Treatment Plan"
        subtitle="Send us your X-ray or photos. Our medical team will evaluate your case and provide an exact quote with all travel details included."
        buttonText="Get Free Quote"
      />
    </main>
  );
};

export default PricingPage;
