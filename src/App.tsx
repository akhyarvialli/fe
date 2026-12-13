import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from './data/portfolioData';

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState<string | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleNavigateModal = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = PORTFOLIO_PROJECTS.findIndex(
      (item) => item.id === selectedProject.id
    );
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % PORTFOLIO_PROJECTS.length
        : (currentIndex - 1 + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
    setSelectedProject(PORTFOLIO_PROJECTS[nextIndex]);
  };

  const handleDiscussProject = (projectTitle: string) => {
    setSelectedProject(null);
    setPrefilledSubject(projectTitle);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300">
        <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

        <main>
          <HeroSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <CapabilitiesSection />
          <TestimonialsSection />
          <ContactSection prefilledSubject={prefilledSubject} />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleNavigateModal}
          onDiscussProject={handleDiscussProject}
        />
      </div>
    </MotionConfig>
  );
}
