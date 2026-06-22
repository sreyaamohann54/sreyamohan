import React from 'react';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import EducationSection from '../components/EducationSection';
import ProjectsSection from '../components/ProjectsSection';
import InternshipSection from '../components/InternshipSection';
import SkillsSection from '../components/SkillsSection';
import CertificationsSection from '../components/CertificationsSection';
import ContactSection from '../components/ContactSection';

const Home = () => {
  return (
    <div className="flex flex-col bg-circuit">
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <ProjectsSection />
      <InternshipSection />
      <SkillsSection />
      <CertificationsSection />
      <ContactSection />
    </div>
  );
};

export default Home;
