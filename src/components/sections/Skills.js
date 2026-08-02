import { motion } from 'framer-motion';
import { skillCategories } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';

export default function Skills() {
  return (
    <AnimatedSection
      id="skills"
      className="section-padding bg-white dark:bg-dark-card/50 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Expertise" title="Technical Skills" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(14, 77, 67, 0.15)' }}
              className={`glass-card p-6 ${catIndex >= 3 ? 'lg:col-span-1' : ''}`}
            >
              <h3 className="font-poppins text-lg font-bold text-primary dark:text-white mb-4 pb-3 border-b border-primary/10 dark:border-white/10">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: catIndex * 0.1 + skillIndex * 0.03 }}
                    whileHover={{ scale: 1.08 }}
                    className="px-3 py-1.5 text-sm font-inter rounded-lg
                               bg-primary/5 dark:bg-white/5 text-gray-700 dark:text-gray-300
                               hover:bg-primary/15 dark:hover:bg-secondary/15
                               transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
