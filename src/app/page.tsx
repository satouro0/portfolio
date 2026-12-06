import MotionProvider from "../components/MotionProvider";
import Navbar from "../components/Navbar";
import ScrollProgress from "../components/ScrollProgress";
import Hero from "../components/Hero";
import ProjectsSection from "../components/ProjectsSection";
import SkillsMarquee from "../components/SkillsMarquee";
import AboutSection from "../components/AboutSection";
import ToeflSection from "../components/ToeflSection";
import ContactSection from "../components/ContactSection";

export default function Page() {
  return (
    <MotionProvider>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <SkillsMarquee />
        <AboutSection />
        <ToeflSection />
        <ContactSection />
      </main>
    </MotionProvider>
  );
}
