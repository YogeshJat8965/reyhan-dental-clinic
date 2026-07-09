/**
 * Site-wide configuration — Contact info, social links, and constants.
 * All data extracted from client branding materials.
 */

const siteConfig = {
  // Clinic Identity
  name: 'Reyhan Dental Clinic',
  tagline: 'Your Smile, Our Care – Your Journey, Perfectly Planned!',
  taglineAlt: 'Your Smile, Our Passion',
  taglineCursive: 'Perfectly Planned!',
  description:
    'Premium dental care in Istanbul, Türkiye. Specializing in dental implants, Hollywood smile, veneers, and cosmetic dentistry for international patients.',
  
  // Location
  address: {
    street: 'Cumhuriyet',
    zipCode: '34520',
    district: 'Beylikdüzü',
    city: 'İstanbul',
    country: 'Türkiye',
    full: 'Cumhuriyet, 34520 Beylikdüzü / İstanbul, Türkiye',
    mapUrl: 'https://maps.google.com/?q=Reyhan+Dental+Clinic+Beylikduzu+Istanbul',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3011.123456!2d28.6!3d41.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDAwJzAwLjAiTiAyOMKwMzYnMDAuMCJF!5e0!3m2!1sen!2str!4v1234567890',
  },

  // Contact
  phone: {
    local: '0537 643 64 55',
    localRaw: '+905376436455',
    international: '+90 537 627 6455',
    internationalRaw: '+905376276455',
  },

  // Website
  website: 'www.reyhandentalclinic.com.tr',
  websiteUrl: 'https://www.reyhandentalclinic.com.tr',

  // Social Media
  social: {
    facebook: 'https://facebook.com/reyhandentalclinic',
    instagram: 'https://instagram.com/reyhandentalclinic',
    whatsapp: 'https://wa.me/905376276455?text=Hello%2C%20I%20am%20interested%20in%20dental%20treatment%20at%20Reyhan%20Dental%20Clinic.',
    whatsappLocal: 'https://wa.me/905376436455',
  },

  // Working Hours (placeholder — confirm with client)
  workingHours: {
    weekdays: '09:00 – 19:00',
    saturday: '09:00 – 17:00',
    sunday: 'Closed',
  },

  // Free Inclusions
  freeInclusions: [
    {
      icon: '✈️',
      title: 'Free Airport Drop-Off',
      description: 'Complimentary airport transfer for all international patients.',
    },
    {
      icon: '👥',
      title: 'Free Companion',
      description: '1 companion allowed free of charge during your treatment stay.',
    },
    {
      icon: '🍳',
      title: 'Free Breakfast',
      description: 'Daily breakfast included at your accommodation.',
    },
    {
      icon: '📋',
      title: 'Full Guideline',
      description: 'Complete treatment guidelines from start to end.',
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Round-the-clock care and support during your stay.',
    },
  ],

  // Stats (for counters)
  stats: [
    { value: 5000, suffix: '+', label: 'Happy Patients' },
    { value: 15, suffix: '+', label: 'Years Experience' },
    { value: 20, suffix: '+', label: 'Countries Served' },
    { value: 4.9, suffix: '⭐', label: 'Patient Rating', decimals: 1 },
  ],

  // Navigation Links
  navLinks: [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'About', path: '/about' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'International Patients', path: '/international-patients' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ],

  // Images paths
  images: {
    logo: '/images/logo/reyhan-logo.jpeg',
    drNasrat: '/images/doctors/dr-nasrat.png',
    drMerve: '/images/doctors/dr-merve.png',
  },
};

export default siteConfig;
