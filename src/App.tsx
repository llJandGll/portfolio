import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { AboutBento } from '@/components/sections/AboutBento';
import { TechStack } from '@/components/sections/TechStack';
import { Projects } from '@/components/sections/Projects';
import { ExperienceEducation } from '@/components/sections/ExperienceEducation';
import { Certifications } from '@/components/sections/Certifications';
import { Contact } from '@/components/sections/Contact';
import { BackToTopButton } from '@/components/ui/BackToTopButton';
import { useTheme } from '@/hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--text-primary)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[var(--bg-canvas)]"
        >
          Saltar al contenido principal
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="contenido-principal" className="flex-1">
          <Hero />
          <AboutBento />
          <TechStack />
          <Projects />
          <ExperienceEducation />
          <Certifications />
          <Contact />
        </main>

        <Footer />
        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}

export default App;
