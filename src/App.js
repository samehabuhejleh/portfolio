import { useState, Suspense, lazy, memo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import LoadingScreen from './components/layout/LoadingScreen';
import Header from './components/layout/Header';
import ScrollProgress from './components/layout/ScrollProgress';
import ScrollToTop from './components/layout/ScrollToTop';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';

const About = lazy(() => import('./components/sections/About'));
const Education = lazy(() => import('./components/sections/Education'));
const Experience = lazy(() => import('./components/sections/Experience'));
const Projects = lazy(() => import('./components/sections/Projects'));
const Skills = lazy(() => import('./components/sections/Skills'));
const Contact = lazy(() => import('./components/sections/Contact'));

const SectionFallback = memo(function SectionFallback() {
  return <div className="section-padding" aria-hidden="true" />;
});

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <ThemeProvider>
      <AnimatePresence mode="wait">
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <ScrollProgress />
          <Header />
          <main>
            <Hero />
            <Suspense fallback={<SectionFallback />}>
              <About />
              <Education />
              <Experience />
              <Projects />
              <Skills />
              <Contact />
            </Suspense>
          </main>
          <Footer />
          <ScrollToTop />
        </>
      )}
    </ThemeProvider>
  );
}

export default App;
