import { motion } from 'framer-motion';

export default function SectionTitle({ subtitle, title, centered = true }) {
  return (
    <div className={`mb-8 sm:mb-12 lg:mb-16 ${centered ? 'text-center' : ''}`}>
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="inline-block text-secondary font-poppins font-semibold text-xs sm:text-sm uppercase tracking-widest mb-2 sm:mb-3"
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="font-poppins text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold text-primary dark:text-white break-words"
      >
        {title}
      </motion.h2>
    </div>
  );
}
