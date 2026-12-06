import Navbar from './Navbar';
import About from './About';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import SkillsSection from './sections/SkillsSection';
import EducationSection from './sections/EducationSection';
import ContactSection from './sections/ContactSection';
import Footer from './Footer';

export default function Home() {
  return (
    <>
      <header>
        <Navbar />
      </header>

      <About />

      <div className="page-container">
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </div>

      <Footer />
    </>
  );
}
