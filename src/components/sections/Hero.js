import { motion } from 'framer-motion';
import { HiDownload, HiMail } from 'react-icons/hi';
import { personalInfo } from '../../data/portfolio';
import Button from '../ui/Button';
import FloatingShapes from '../ui/FloatingShapes';
import Typewriter from '../ui/Typewriter';

function HeroIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative w-full max-w-lg mx-auto"
    >
      <div className="relative glass-card p-6 lg:p-8">
        {/* Window chrome */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="ml-2 text-xs text-gray-400 font-mono">developer.js</span>
        </div>

        {/* Code lines */}
        <div className="font-mono text-sm space-y-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="overflow-hidden whitespace-nowrap"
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
            className="pl-4"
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
            className="pl-4"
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
            className="pl-4"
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
            className="pl-4"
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

      {/* Floating badges */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute -top-4 -right-4 glass-card px-4 py-2 text-sm font-poppins font-semibold text-primary dark:text-secondary"
      >
        Laravel
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        className="absolute -bottom-4 -left-4 glass-card px-4 py-2 text-sm font-poppins font-semibold text-primary dark:text-secondary"
      >
        WordPress
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center section-padding overflow-hidden
                 bg-background dark:bg-dark-bg transition-colors duration-500"
    >
      <FloatingShapes />

      {/* Animated gradient overlay */}
      <div
        className="absolute inset-0 opacity-30 dark:opacity-20 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, #0e4d43 0%, #e4f0ed 50%, #c7a379 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 8s ease infinite',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-inter text-lg text-secondary font-medium mb-2"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-poppins text-4xl sm:text-5xl lg:text-6xl font-bold text-primary dark:text-white mb-4"
          >
            <Typewriter text={personalInfo.name} speed={60} />
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="font-poppins text-2xl sm:text-3xl font-semibold gradient-text mb-6"
          >
            {personalInfo.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="font-inter text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8 max-w-xl"
          >
            {personalInfo.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              href={personalInfo.cv}
              download="Sameh_AbuHejleh_CV.pdf"
              ariaLabel="Download CV"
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
