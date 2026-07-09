import PageHero from '../components/common/PageHero';
import AboutClinic from '../components/about/AboutClinic';
import WhyChooseUs from '../components/home/WhyChooseUs';
import DoctorsList from '../components/about/DoctorsList';
import Testimonials from '../components/home/Testimonials';
import CTABanner from '../components/common/CTABanner';
import SEO from '../components/common/SEO';

const AboutPage = () => {
  return (
    <main>
      <SEO 
        title="About Our Clinic & Doctors" 
        description="Learn more about Reyhan Dental Clinic, our state-of-the-art facilities, and meet our internationally experienced dental specialists."
      />
      <PageHero 
        cursive="Who We Are"
        title="About Reyhan Dental"
        description="Combining advanced dental science with Turkish hospitality to give you the perfect smile in a luxurious environment."
        image="/images/istanbul/istanbul-skyline.png"
      />
      
      <AboutClinic />
      
      {/* Reusing WhyChooseUs from Home Page */}
      <WhyChooseUs />
      
      <DoctorsList />
      
      <Testimonials />
      
      <CTABanner 
        cursive="Ready to meet our team?"
        title="Start Your Smile Journey Today"
        subtitle="Contact us for a free online consultation. Our doctors will review your case and provide a personalized treatment plan."
        buttonText="Get Free Consultation"
      />
    </main>
  );
};

export default AboutPage;
