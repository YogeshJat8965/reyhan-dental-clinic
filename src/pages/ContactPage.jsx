import PageHero from '../components/common/PageHero';
import ContactForm from '../components/contact/ContactForm';
import SEO from '../components/common/SEO';

const ContactPage = () => {
  return (
    <main>
      <SEO 
        title="Contact Us & Book Free Consultation" 
        description="Get in touch with Reyhan Dental Clinic in Istanbul. Send your photos for a free online evaluation and exact price quote."
      />
      <PageHero 
        cursive="Get in Touch"
        title="Contact Our Clinic"
        description="We are here to answer all your questions. Reach out to our international patient coordinators for a free evaluation and treatment plan."
        image="/images/istanbul/istanbul-skyline.png"
      />
      
      <ContactForm />
      
      {/* Simple Map Embed */}
      <section style={{ width: '100%', height: '400px', backgroundColor: '#eee', display: 'flex' }}>
        <iframe 
          title="Clinic Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.68007502787!2d28.976378875567705!3d41.03157507134638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cab7650656bd63%3A0x8ca058b28c20b6c3!2sTaksim%20Square!5e0!3m2!1sen!2str!4v1711234567890!5m2!1sen!2str" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  );
};

export default ContactPage;
