/* Home page - Landing page with hero, client logos, stats, services, working process, AI section, testimonials, KPIs, featured products, and CTA */
import React from 'react';
import Hero from '../components/Hero';
import ClientLogos from '../components/ClientLogos';
import StatsSection from '../components/StatsSection';
import ServicesSection from '../components/ServicesSection';
import ProjectsShowcase from '../components/ProjectsShowcase';
import WorkingProcessSection from '../components/WorkingProcessSection';
import AISection from '../components/AISection';
import TechCapabilities from '../components/TechCapabilities';
import TestimonialsSection from '../components/TestimonialsSection';
import CTASection from '../components/CTASection';
import './Home.css';

const Home = () => {
  return (
    <div className="Home">
      <Hero />
      <ClientLogos />
      <StatsSection />
      <ServicesSection />
      <ProjectsShowcase />
      <WorkingProcessSection />
      <AISection />
      <TechCapabilities />
      <TestimonialsSection />
      <CTASection />
    </div>
  );
};

export default Home;

