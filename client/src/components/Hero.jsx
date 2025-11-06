/* Hero component - Homepage hero section with video background */
import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="Hero">
      <video 
        className="Hero__video" 
        autoPlay 
        loop 
        muted 
        playsInline
      >
        <source src="/Video/banner.mp4" type="video/mp4" />
      </video>
      <div className="Hero__overlay"></div>
    </section>
  );
};

export default Hero;

