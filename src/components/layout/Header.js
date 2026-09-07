import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { navLinks } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';
import ThemeToggle from '../ui/ThemeToggle';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = useMemo(() => navLinks.map((l) => l.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = useCallback((id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/80 dark:bg-dark-bg/90 backdrop-blur-xl shadow-lg py-2.5 sm:py-3'
          : 'bg-transparent py-3 sm:py-5'
      }`}
      style={{ paddingTop: 'max(0.65rem, env(safe-area-inset-top))' }}
    >
      <nav
        className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2 min-w-0"
        aria-label="Main navigation"
      >
        <motion.a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-poppins text-base xs:text-lg sm:text-xl font-bold text-primary dark:text-white shrink-0"
          whileHover={{ scale: 1.05 }}
        >
          Portfolio
        </motion.a>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link.id)}
                className={`relative px-4 py-2 font-inter text-sm font-medium transition-colors duration-300 rounded-full
                  ${
                    activeSection === link.id
                      ? 'text-primary dark:text-secondary'
                      : 'text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-secondary'
                  }`}
                aria-current={activeSection === link.id ? 'page' : undefined}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-0 bg-primary/10 dark:bg-secondary/10 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <ThemeToggle />

          <button
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full
                       bg-primary/10 dark:bg-white/10 text-primary dark:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <HiX className="w-5 h-5 sm:w-6 sm:h-6" /> : <HiMenuAlt3 className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white/95 dark:bg-dark-bg/95 backdrop-blur-xl border-t border-primary/10"
          >
            <ul className="px-3 xs:px-4 py-3 sm:py-4 space-y-1 max-h-[70vh] overflow-y-auto">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl font-inter text-sm font-medium transition-colors
                      ${
                        activeSection === link.id
                          ? 'bg-primary/10 dark:bg-secondary/10 text-primary dark:text-secondary'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-primary/5'
                      }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default memo(Header);
