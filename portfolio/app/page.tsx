import HeroSection from '@/components/hero_section/HeroSection';
import AIAssistant from '@/components/ai_assistant/AIAssistant';
import ExperienceSection from '@/components/experience/ExperienceSection';
import AboutSection from '@/components/about/AboutSection';
import ProjectsSection from '@/components/projects/ProjectsSection';
import Footer from '@/components/footer/Footer';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <Footer />
      <AIAssistant />
    </main>
  );
}
