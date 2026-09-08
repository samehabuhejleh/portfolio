import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import { aboutContent, personalInfo } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';

const stats = [
  { value: '3+', label: 'Years Exp.' },
  { value: '10+', label: 'Projects' },
  { value: '2', label: 'Languages' },
];

function About() {
  const paragraphs = useMemo(() => aboutContent.paragraphs, []);

  return (
    <AnimatedSection
      id="about"
      className="section-padding bg-white dark:bg-dark-surface transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto min-w-0">
        <SectionTitle subtitle={aboutContent.subtitle} title={aboutContent.title} centered={false} />

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative min-w-0"
          >
            <div className="glass-card p-4 xs:p-6 sm:p-8 lg:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
              <div className="relative">
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="w-24 h-24 xs:w-28 xs:h-28 sm:w-32 sm:h-32 mx-auto mb-5 sm:mb-6 rounded-2xl object-cover object-top ring-4 ring-primary/20 dark:ring-secondary/20"
                />
                <div className="grid grid-cols-3 gap-2 xs:gap-3 sm:gap-4 text-center">
                  {stats.map((stat) => (
                    <div key={stat.label} className="glass-card p-2 xs:p-3 min-w-0">
                      <p className="font-poppins text-base xs:text-lg sm:text-xl font-bold text-primary dark:text-secondary">
                        {stat.value}
                      </p>
                      <p className="font-inter text-[10px] xs:text-xs text-gray-500 dark:text-gray-400 leading-tight">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 min-w-0"
          >
            {paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="font-inter text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default memo(About);
