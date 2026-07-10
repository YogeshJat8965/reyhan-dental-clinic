import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

/* Shared Components */
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import WhatsAppButton from './components/common/WhatsAppButton';
import BackToTop from './components/common/BackToTop';
import LoadingScreen from './components/common/LoadingScreen';

/* Pages */
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import PricingPage from './pages/PricingPage';
import InternationalPage from './pages/InternationalPage';
import AccommodationPage from './pages/AccommodationPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';

/**
 * ScrollToTop — Scrolls to top on every route change.
 */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <>
      <LoadingScreen />
      <ScrollToTop />
      <Navbar />
      <div className="page-wrapper">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/international-patients" element={<InternationalPage />} />
          <Route path="/accommodation" element={<AccommodationPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </div>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}

export default App;
