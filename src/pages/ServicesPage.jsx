import PageHero from '../components/common/PageHero';
import ServicesList from '../components/services/ServicesList';
import CTABanner from '../components/common/CTABanner';
import SEO from '../components/common/SEO';

const ServicesPage = () => {
  return (
    <main>
      <SEO 
        title="Dental Services & Treatments" 
        description="Comprehensive dental services including All-on-4 implants, Zirconium crowns, Hollywood smile makeovers, and more."
      />
      <PageHero 
        cursive="Our Expertise"
        title="Comprehensive Dental Services"
        description="From routine care to complete smile transformations, discover our wide range of world-class dental treatments in Istanbul."
        image="/images/services/services-hero.png"
      />
      
      <ServicesList />
      
      <CTABanner 
        cursive="Not sure what you need?"
        title="Get a Free Online Evaluation"
        subtitle="Send us your photos or X-rays via WhatsApp, and our specialists will create a custom treatment plan for you."
        buttonText="Chat on WhatsApp"
      />
    </main>
  );
};

export default ServicesPage;
