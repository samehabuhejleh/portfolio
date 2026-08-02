import { motion } from 'framer-motion';
import { FaGraduationCap, FaGlobeAmericas } from 'react-icons/fa';
import { education, languages } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.15 },
  }),
};

export default function EducationSection() {
  return (
    <AnimatedSection
      id="education"
      className="section-padding bg-background dark:bg-dark-bg transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Background" title="Education & Languages" />

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Education Card */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            whileHover={{ y: -8, boxShadow: '0 12px 40px rgba(14, 77, 67, 0.18)' }}
            className="glass-card p-8 group cursor-default"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-secondary/10 flex items-center justify-center mb-6
                            group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <FaGraduationCap className="w-7 h-7 text-primary dark:text-secondary group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="font-poppins text-xl font-bold text-primary dark:text-white mb-4">Education</h3>
            <p className="font-inter font-semibold text-gray-800 dark:text-gray-200 mb-2">{education.degree}</p>
            <p className="font-inter text-gray-600 dark:text-gray-400 mb-1">{education.institution}</p>
            <p className="font-inter text-secondary font-medium">{education.period}</p>
          </motion.div>

          {/* Languages Card */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            whileHover={{ y: -8, boxShadow: '0 12px 40px rgba(14, 77, 67, 0.18)' }}
            className="glass-card p-8 group cursor-default"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-secondary/10 flex items-center justify-center mb-6
                            group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <FaGlobeAmericas className="w-7 h-7 text-primary dark:text-secondary group-hover:text-white transition-colors duration-300" />
            </div>
            <h3 className="font-poppins text-xl font-bold text-primary dark:text-white mb-4">Languages</h3>
            <div className="space-y-4">
              {languages.map((lang) => (
                <div key={lang.name} className="flex items-start justify-between gap-4">
                  <span className="font-inter font-semibold text-gray-800 dark:text-gray-200">{lang.name}</span>
                  <span className="font-inter text-sm text-gray-500 dark:text-gray-400 text-right">{lang.level}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
