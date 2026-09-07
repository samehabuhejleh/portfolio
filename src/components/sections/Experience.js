import { memo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import { experience } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import FlashList from '../ui/FlashList';

const ResponsibilityItem = memo(function ResponsibilityItem({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.08, 0.32) }}
      className="flex items-start gap-3 font-inter text-sm sm:text-base text-gray-600 dark:text-gray-300"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
      <span className="min-w-0 break-words">{item}</span>
    </motion.div>
  );
});

function Experience() {
  const renderResponsibility = useCallback(
    ({ item, index }) => <ResponsibilityItem item={item} index={index} />,
    []
  );

  return (
    <AnimatedSection
      id="experience"
      className="section-padding bg-white dark:bg-dark-card/50 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto min-w-0">
        <SectionTitle subtitle="Career" title="Professional Experience" />

        <div className="max-w-3xl mx-auto relative min-w-0">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary hidden sm:block" />

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-0 sm:pl-16 min-w-0"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute left-4 sm:left-4 top-8 w-5 h-5 rounded-full bg-primary border-4 border-background dark:border-dark-bg hidden sm:block"
            />

            <motion.div whileHover={{ y: -4 }} className="glass-card p-4 xs:p-6 sm:p-8 lg:p-10 min-w-0">
              <div className="flex items-start gap-3 sm:gap-4 mb-5 sm:mb-6">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary/10 dark:bg-secondary/10 flex items-center justify-center shrink-0 sm:hidden">
                  <FaBriefcase className="w-5 h-5 text-primary dark:text-secondary" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-poppins text-xl sm:text-2xl font-bold text-primary dark:text-white break-words">
                    {experience.title}
                  </h3>
                  <p className="font-inter text-secondary font-semibold mt-1 break-words">{experience.company}</p>
                  <p className="font-inter text-gray-500 dark:text-gray-400 text-sm mt-1">
                    {experience.location} · {experience.period}
                  </p>
                </div>
              </div>

              <FlashList
                data={experience.responsibilities}
                estimatedItemSize={48}
                keyExtractor={(_, index) => String(index)}
                renderItem={renderResponsibility}
                className="space-y-3 list-none"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default memo(Experience);
