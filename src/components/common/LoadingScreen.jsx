import { useState, useEffect } from 'react';
import siteConfig from '../../data/siteConfig';
import './LoadingScreen.css';

const LoadingScreen = () => {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    // Hide after animation completes
    const hideTimer = setTimeout(() => setHidden(true), 2000);
    // Remove from DOM after fade-out transition
    const removeTimer = setTimeout(() => setRemoved(true), 2600);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div className={`loading-screen ${hidden ? 'loading-screen--hidden' : ''}`}>
      <div className="loading-screen__content">
        <img
          src={siteConfig.images.logo}
          alt="Reyhan Dental Clinic"
          className="loading-screen__logo"
          width="100"
          height="100"
        />
        <div className="loading-screen__text">
          <span className="loading-screen__name">REYHAN</span>
          <span className="loading-screen__subtitle">— Dental Clinic —</span>
        </div>
        <div className="loading-screen__progress">
          <div className="loading-screen__progress-bar" />
        </div>
        <span className="loading-screen__tagline">
          Your Smile, Our Care
        </span>
      </div>
    </div>
  );
};

export default LoadingScreen;
