import { useState } from 'react';
import siteConfig from '../../data/siteConfig';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import './ContactForm.css';

const ContactForm = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate form submission
    setTimeout(() => {
      setStatus('success');
      e.target.reset();
      
      setTimeout(() => {
        setStatus('');
      }, 5000);
    }, 1500);
  };

  return (
    <section className="contact-sec" ref={ref}>
      <div className="contact__container">
        
        {/* Contact Info */}
        <div className={`contact__info animate-on-scroll animate-fade-right ${isVisible ? 'is-visible' : ''}`}>
          <div className="contact__info-card">
            <span className="contact__info-icon">📍</span>
            <div className="contact__info-details">
              <h4>Clinic Location</h4>
              <p>{siteConfig.address.full}</p>
            </div>
          </div>
          
          <div className="contact__info-card">
            <span className="contact__info-icon">📞</span>
            <div className="contact__info-details">
              <h4>Phone Number</h4>
              <a href={`tel:${siteConfig.phone.internationalRaw}`}>{siteConfig.phone.international}</a>
            </div>
          </div>

          <div className="contact__info-card">
            <span className="contact__info-icon">💬</span>
            <div className="contact__info-details">
              <h4>WhatsApp (24/7)</h4>
              <a href={siteConfig.social.whatsapp} target="_blank" rel="noopener noreferrer">
                {siteConfig.phone.international}
              </a>
            </div>
          </div>
          
          <div className="contact__info-card">
            <span className="contact__info-icon">✉️</span>
            <div className="contact__info-details">
              <h4>Email Address</h4>
              <a href="mailto:info@reyhandentalclinic.com.tr">info@reyhandentalclinic.com.tr</a>
            </div>
          </div>
          
          <div className="contact__info-card">
            <span className="contact__info-icon">🕒</span>
            <div className="contact__info-details">
              <h4>Working Hours</h4>
              <p>Mon - Sat: 09:00 - 19:00</p>
              <p>Sunday: Closed</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className={`contact__form-wrapper animate-on-scroll animate-fade-left ${isVisible ? 'is-visible' : ''} stagger-2`}>
          <h3 className="contact__form-title">Send Us a Message</h3>
          <p className="contact__form-subtitle">Fill out the form below and our international patient coordinator will get back to you shortly.</p>
          
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__form-group">
              <label htmlFor="name">Full Name *</label>
              <input type="text" id="name" required placeholder="John Doe" />
            </div>
            
            <div className="contact__form-group">
              <label htmlFor="phone">Phone Number / WhatsApp *</label>
              <input type="tel" id="phone" required placeholder="+44 123 456 7890" />
            </div>
            
            <div className="contact__form-group full-width">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="john@example.com" />
            </div>
            
            <div className="contact__form-group full-width">
              <label htmlFor="service">Treatment of Interest</label>
              <select id="service">
                <option value="">Select a treatment...</option>
                <option value="hollywood-smile">Hollywood Smile / Veneers</option>
                <option value="implants">Dental Implants (All-on-4 / All-on-6)</option>
                <option value="crowns">Zirconium Crowns</option>
                <option value="other">Other / Not Sure</option>
              </select>
            </div>
            
            <div className="contact__form-group full-width">
              <label htmlFor="message">Your Message</label>
              <textarea id="message" placeholder="Please describe your current dental situation and what you're looking to achieve..."></textarea>
            </div>
            
            <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="contact__form-group full-width" style={{ color: 'var(--color-primary-teal)', textAlign: 'center', marginTop: '10px', fontWeight: 'bold' }}>
                Thank you! Your message has been sent successfully. We will contact you soon.
              </p>
            )}
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactForm;
