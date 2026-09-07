import { memo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import FlashList from '../ui/FlashList';

const SkillCard = memo(function SkillCard({ item: category, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.1, 0.3) }}
      whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(14, 77, 67, 0.15)' }}
      className="glass-card p-4 xs:p-5 sm:p-6 h-full min-w-0"
    >
      <h3 className="font-poppins text-base sm:text-lg font-bold text-primary dark:text-white mb-4 pb-3 border-b border-primary/10 dark:border-white/10">
        {category.title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className="px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-inter rounded-lg
                       bg-primary/5 dark:bg-white/5 text-gray-700 dark:text-gray-300
                       hover:bg-primary/15 dark:hover:bg-secondary/15
                       transition-colors duration-200 cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
});

function Skills() {
  const renderSkill = useCallback(
    ({ item, index }) => <SkillCard item={item} index={index} />,
    []
  );

  return (
    <AnimatedSection
      id="skills"
      className="section-padding bg-white dark:bg-dark-card/50 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto min-w-0">
        <SectionTitle subtitle="Expertise" title="Technical Skills" />

        <FlashList
          data={skillCategories}
          estimatedItemSize={220}
          keyExtractor={(category) => category.title}
          renderItem={renderSkill}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
        />
      </div>
    </AnimatedSection>
  );
}

export default memo(Skills);
