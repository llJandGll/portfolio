import { MotionConfig } from 'framer-motion';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { AboutBento } from '@/components/sections/AboutBento';
import { TechStack } from '@/components/sections/TechStack';
import { Projects } from '@/components/sections/Projects';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';
import { BackToTopButton } from '@/components/ui/BackToTopButton';
import { useTheme } from '@/hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col bg-canvas text-ink">
        {/* Continuous atmospheric lighting layer replicated across the whole portfolio */}
        <div
          aria-hidden="true"
          className="page-ambient-glow pointer-events-none fixed inset-0 z-0"
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          <a
            href="#contenido-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
          >
            Saltar al contenido principal
          </a>

          <Navbar theme={theme} onToggleTheme={toggleTheme} />

          <main id="contenido-principal" className="flex-1">
            <Hero />
            <AboutBento />
            <TechStack />
            <Projects />
            <Experience />
            <Contact />
          </main>

          <Footer />
        </div>

        <BackToTopButton />
      </div>
    </MotionConfig>
  );
}

export default App;
