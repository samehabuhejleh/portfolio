import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import { experience } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';

export default function Experience() {
  return (
    <AnimatedSection
      id="experience"
      className="section-padding bg-white dark:bg-dark-card/50 transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Career" title="Professional Experience" />

        <div className="max-w-3xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary hidden sm:block" />

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative pl-0 sm:pl-16"
          >
            {/* Timeline dot */}
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="absolute left-4 sm:left-4 top-8 w-5 h-5 rounded-full bg-primary border-4 border-background dark:border-dark-bg hidden sm:block"
            />

            <motion.div
              whileHover={{ y: -4 }}
              className="glass-card p-8 lg:p-10"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-secondary/10 flex items-center justify-center shrink-0 sm:hidden">
                  <FaBriefcase className="w-5 h-5 text-primary dark:text-secondary" />
                </div>
                <div>
                  <h3 className="font-poppins text-2xl font-bold text-primary dark:text-white">
                    {experience.title}
                  </h3>
                  <p className="font-inter text-secondary font-semibold mt-1">{experience.company}</p>
                  <p className="font-inter text-gray-500 dark:text-gray-400 text-sm mt-1">
                    {experience.location} · {experience.period}
                  </p>
                </div>
              </div>

              <ul className="space-y-3">
                {experience.responsibilities.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.08 }}
                    className="flex items-start gap-3 font-inter text-gray-600 dark:text-gray-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5 shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
