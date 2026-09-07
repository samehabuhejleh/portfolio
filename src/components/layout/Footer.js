import { motion } from 'framer-motion';
import { FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolio';

export default function Footer() {
  const socialLinks = [
    { icon: FaLinkedinIn, href: personalInfo.linkedin, label: 'LinkedIn' },
    { icon: FaGithub, href: personalInfo.github, label: 'GitHub' },
  ];

  return (
    <footer
      className="bg-primary dark:bg-dark-card text-white py-10 sm:py-12"
      style={{ paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 text-center min-w-0">
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-poppins text-xl sm:text-2xl font-bold mb-2 break-words"
        >
          {personalInfo.name}
        </motion.h3>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-inter text-sm sm:text-base text-white/70 mb-6 sm:mb-8 px-2"
        >
          Full-Stack Web Developer — PHP/Laravel & WordPress
        </motion.p>

        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center
                         hover:bg-secondary hover:text-primary transition-colors duration-300"
            >
              <Icon className="w-5 h-5" />
            </motion.a>
          ))}
        </div>

        <p className="font-inter text-sm text-white/50">
          © 2026 {personalInfo.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
