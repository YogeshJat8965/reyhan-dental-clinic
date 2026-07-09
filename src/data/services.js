/**
 * Services data — All dental services offered by Reyhan Dental Clinic.
 * Extracted from client materials + expanded descriptions.
 */

const services = [
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    shortTitle: 'Implants',
    icon: '🦷',
    shortDescription: 'Permanent tooth replacement with premium implant systems from world-leading brands.',
    description:
      'Restore your smile with state-of-the-art dental implants. We offer All-on-4 and All-on-6 full-arch implant solutions using premium systems from Straumann (Switzerland), MegaGen (South Korea), Medentika (Germany), and Bilim (Türkiye). Our implants provide a permanent, natural-looking solution for missing teeth.',
    features: [
      'All-on-4 Full Arch Implants',
      'All-on-6 Full Arch Implants',
      'Single Tooth Implants',
      'Multiple Implant Placement',
      'Bone Grafting when needed',
      'CT Scan & 3D Planning',
    ],
    image: '/images/services/dental-implants.jpg',
    beforeImage: '/images/before-after/before-implants.png',
    afterImage: '/images/before-after/after-implants.png',
    startingPrice: '€5,000',
  },
  {
    id: 'hollywood-smile',
    title: 'Hollywood Smile',
    shortTitle: 'Hollywood Smile',
    icon: '✨',
    shortDescription: 'Transform your smile with 24 premium crowns for a stunning, celebrity-worthy appearance.',
    description:
      'Achieve the perfect celebrity smile with our Hollywood Smile packages. This comprehensive makeover includes 24 premium crowns using top-quality veneer materials like Ivoclar E-max, Zolid Bion, NexxZr+, and Katana zirconia. Get a complete smile transformation in just a few days.',
    features: [
      '24 Premium Crowns',
      'Ivoclar E-max Veneers',
      'Zolid Bion High Strength',
      'NexxZr+ Translucent Zirconia',
      'Katana Advanced Zirconia',
      'Digital Smile Design',
    ],
    image: '/images/services/hollywood-smile.jpg',
    beforeImage: '/images/before-after/before-dental-1.png',
    afterImage: '/images/before-after/after-dental-1.png',
    startingPrice: '€3,000',
  },
  {
    id: 'smile-design',
    title: 'Smile Design & Aesthetics',
    shortTitle: 'Smile Design',
    icon: '💎',
    shortDescription: 'Personalized aesthetic dental treatments designed to enhance your natural beauty.',
    description:
      'Our smile design process combines artistry with advanced dental technology to create your ideal smile. Using digital imaging and mock-ups, we plan every detail before treatment begins, ensuring results that perfectly complement your facial features.',
    features: [
      'Digital Smile Design (DSD)',
      'Facial Aesthetic Analysis',
      'Custom Treatment Planning',
      'Preview Mock-ups',
      'Gum Contouring',
      'Tooth Reshaping',
    ],
    image: '/images/services/smile-design.jpg',
    startingPrice: 'Consultation Free',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    shortTitle: 'Whitening',
    icon: '🌟',
    shortDescription: 'Professional whitening treatments for a brighter, more radiant smile in just one visit.',
    description:
      'Brighten your smile with our professional teeth whitening treatments. We use advanced whitening technology to safely remove stains and discoloration, giving you a noticeably brighter smile. Results can last for months with proper care.',
    features: [
      'In-Office Professional Whitening',
      'Laser-Activated Treatment',
      'Safe Enamel-Friendly Process',
      'Immediate Visible Results',
      'Long-lasting Brightness',
      'Post-Treatment Care Kit',
    ],
    image: '/images/services/teeth-whitening.jpg',
    beforeImage: '/images/before-after/before-whitening.png',
    afterImage: '/images/before-after/after-whitening.png',
    startingPrice: '€200',
  },
  {
    id: 'zirconium-crowns',
    title: 'Zirconium Crowns & Veneers',
    shortTitle: 'Crowns & Veneers',
    icon: '👑',
    shortDescription: 'Natural-looking, durable zirconium crowns and veneers for a flawless smile.',
    description:
      'Our zirconium crowns and veneers provide the perfect combination of strength and natural aesthetics. Made from high-quality zirconia materials, these restorations are virtually indistinguishable from natural teeth and designed to last for decades.',
    features: [
      'Full Zirconia Crowns',
      'Porcelain-Fused Zirconia',
      'Ultra-Thin Veneers',
      'CAD/CAM Precision',
      'Natural Translucency',
      'Biocompatible Materials',
    ],
    image: '/images/services/zirconium-crowns.jpg',
    beforeImage: '/images/before-after/before-crowns.png',
    afterImage: '/images/before-after/after-crowns.png',
    startingPrice: '€150',
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    shortTitle: 'Root Canal',
    icon: '🔬',
    shortDescription: 'Pain-free root canal therapy to save damaged teeth using advanced techniques.',
    description:
      'Our root canal treatments use modern rotary techniques and advanced anesthesia for a virtually pain-free experience. We save damaged teeth by removing infected pulp, cleaning the canals, and sealing them to prevent further infection.',
    features: [
      'Pain-Free Procedure',
      'Rotary Endodontics',
      'Advanced Anesthesia',
      'Single Visit Treatment',
      'Digital X-Ray Guidance',
      'Crown Restoration',
    ],
    image: '/images/services/root-canal.jpg',
    startingPrice: '€100',
  },
  {
    id: 'general-dentistry',
    title: 'General & Preventive Dentistry',
    shortTitle: 'General Dentistry',
    icon: '🩺',
    shortDescription: 'Comprehensive dental check-ups, cleanings, and preventive care for lasting oral health.',
    description:
      'Maintain your oral health with our comprehensive general dentistry services. From routine check-ups and professional cleanings to fillings and preventive treatments, we provide everything you need for a healthy, beautiful smile.',
    features: [
      'Dental Check-ups & Exams',
      'Professional Cleaning',
      'Dental Fillings',
      'Gum Disease Treatment',
      'Preventive Sealants',
      'Oral Health Education',
    ],
    image: '/images/services/general-dentistry.jpg',
    startingPrice: 'Free Consultation',
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    shortTitle: 'Cosmetic',
    icon: '💫',
    shortDescription: 'Complete cosmetic transformations including bonding, contouring, and smile makeovers.',
    description:
      'Transform your appearance with our full range of cosmetic dentistry services. From minor corrections to complete smile makeovers, we combine artistry with modern dental science to give you the smile you\'ve always dreamed of.',
    features: [
      'Composite Bonding',
      'Tooth Contouring',
      'Smile Makeovers',
      'Gap Closure',
      'Gummy Smile Correction',
      'Full Mouth Rehabilitation',
    ],
    image: '/images/services/cosmetic-dentistry.jpg',
    startingPrice: 'Consultation Free',
  },
];

export default services;
