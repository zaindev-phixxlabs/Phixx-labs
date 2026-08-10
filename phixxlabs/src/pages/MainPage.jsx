import Hero from '../components/Home';
import AboutPhixxLabs from '../components/AboutPhixxLabs';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection'; 
import TeamSection from '../components/TeamSection';
import ContactSection from '../components/ContactSection';

export default function MainPage() {
  return (
    <>
      <Hero />
      <AboutPhixxLabs />
      <ServicesSection />
      <ProjectsSection />
      <TeamSection />
      <ContactSection />
    </>
  );
}