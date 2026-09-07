import { memo } from 'react';
import { motion } from 'framer-motion';
import { HiDownload, HiMail } from 'react-icons/hi';
import { personalInfo } from '../../data/portfolio';
import Button from '../ui/Button';
import FloatingShapes from '../ui/FloatingShapes';
import Typewriter from '../ui/Typewriter';

const HeroIllustration = memo(function HeroIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative w-full max-w-lg mx-auto px-1 xs:px-2 sm:px-4 min-w-0"
    >
      <div className="relative glass-card p-3 xs:p-4 sm:p-6 lg:p-8 overflow-hidden min-w-0">
        <div className="flex items-center gap-2 mb-4 min-w-0">
          <div className="w-2.5 h-2.5 xs:w-3 xs:h-3 rounded-full bg-red-400 shrink-0" />
          <div className="w-2.5 h-2.5 xs:w-3 xs:h-3 rounded-full bg-yellow-400 shrink-0" />
          <div className="w-2.5 h-2.5 xs:w-3 xs:h-3 rounded-full bg-green-400 shrink-0" />
          <span className="ml-1 xs:ml-2 text-[10px] xs:text-xs text-gray-400 font-mono truncate">developer.js</span>
        </div>

        <div className="font-mono text-[10px] xs:text-xs sm:text-sm space-y-1.5 xs:space-y-2 overflow-x-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="break-words"
          >
            <span className="text-purple-500 dark:text-purple-400">const</span>{' '}
            <span className="text-primary dark:text-secondary">developer</span>{' '}
            <span className="text-gray-500">=</span>{' '}
            <span className="text-gray-500">{'{'}</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="pl-3 xs:pl-4 break-words"
          >
            <span className="text-secondary">name</span>
            <span className="text-gray-500">: </span>
            <span className="text-green-600 dark:text-green-400">&apos;Sameh&apos;</span>
            <span className="text-gray-500">,</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="pl-3 xs:pl-4 break-words"
          >
            <span className="text-secondary">role</span>
            <span className="text-gray-500">: </span>
            <span className="text-green-600 dark:text-green-400">&apos;Full Stack Developer&apos;</span>
            <span className="text-gray-500">,</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="pl-3 xs:pl-4 break-words"
          >
            <span className="text-secondary">skills</span>
            <span className="text-gray-500">: [</span>
            <span className="text-green-600 dark:text-green-400">&apos;Laravel&apos;</span>
            <span className="text-gray-500">, </span>
            <span className="text-green-600 dark:text-green-400">&apos;WordPress&apos;</span>
            <span className="text-gray-500">, </span>
            <span className="text-green-600 dark:text-green-400">&apos;PHP&apos;</span>
            <span className="text-gray-500">],</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="pl-3 xs:pl-4 break-words"
          >
            <span className="text-secondary">passion</span>
            <span className="text-gray-500">: </span>
            <span className="text-green-600 dark:text-green-400">&apos;Building great products&apos;</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.0 }}
          >
            <span className="text-gray-500">{'}'}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-2 h-4 bg-primary dark:bg-secondary ml-1 align-middle"
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute top-2 right-2 sm:-top-4 sm:-right-4 glass-card px-2.5 xs:px-4 py-1.5 xs:py-2 text-xs xs:text-sm font-poppins font-semibold text-primary dark:text-secondary"
      >
        Laravel
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        className="absolute bottom-2 left-2 sm:-bottom-4 sm:-left-4 glass-card px-2.5 xs:px-4 py-1.5 xs:py-2 text-xs xs:text-sm font-poppins font-semibold text-primary dark:text-secondary"
      >
        WordPress
      </motion.div>
    </motion.div>
  );
});

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center section-padding overflow-hidden
                 bg-background dark:bg-dark-bg transition-colors duration-500 pt-24 sm:pt-28"
    >
      <FloatingShapes />

      <div
        className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, #0e4d43 0%, #e4f0ed 50%, #B8794B 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 8s ease infinite',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto w-full min-w-0 grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
        <div className="min-w-0 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-inter text-base sm:text-lg text-secondary font-medium mb-2"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-poppins text-[1.75rem] xs:text-4xl sm:text-5xl lg:text-6xl font-bold text-primary dark:text-white mb-3 sm:mb-4 break-words"
          >
            <Typewriter text={personalInfo.name} speed={60} />
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="font-poppins text-xl xs:text-2xl sm:text-3xl font-semibold gradient-text mb-4 sm:mb-6"
          >
            {personalInfo.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="font-inter text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0"
          >
            {personalInfo.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start"
          >
            <Button
              href={personalInfo.cv}
              download="Sameh_AbuHejleh_CV.pdf"
              ariaLabel="Download CV"
              className="w-full xs:w-auto"
            >
              <HiDownload className="w-5 h-5" />
              Download CV
            </Button>
            <Button
              variant="secondary"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              ariaLabel="Contact me"
              className="w-full xs:w-auto"
            >
              <HiMail className="w-5 h-5" />
              Contact Me
            </Button>
          </motion.div>
        </div>

        <HeroIllustration />
      </div>
    </section>
  );
}

export default memo(Hero);
