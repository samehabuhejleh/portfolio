import { memo, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaBirthdayCake, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import FlashList from '../ui/FlashList';

const contactItems = [
  { icon: FaEnvelope, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: FaPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
  { icon: FaBirthdayCake, label: 'Birthday', value: personalInfo.birthday },
  { icon: FaMapMarkerAlt, label: 'Location', value: personalInfo.location },
];

const ContactItem = memo(function ContactItem({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="flex items-center gap-3 sm:gap-4 w-full min-w-0 glass-card p-3 xs:p-4 sm:p-5 group hover:shadow-card-hover transition-shadow duration-300"
    >
      <div
        className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-primary/10 dark:bg-secondary/10 flex items-center justify-center
                    group-hover:bg-primary transition-colors duration-300"
      >
        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary dark:text-secondary group-hover:text-white transition-colors duration-300" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-inter text-xs sm:text-sm text-gray-500 dark:text-gray-400">{item.label}</p>
        {item.href ? (
          <a
            href={item.href}
            className="font-inter font-medium text-sm sm:text-base text-primary dark:text-white hover:text-secondary transition-colors break-all"
          >
            {item.value}
          </a>
        ) : (
          <p className="font-inter font-medium text-sm sm:text-base text-primary dark:text-white break-words">
            {item.value}
          </p>
        )}
      </div>
    </motion.div>
  );
});

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setFormData((current) => {
      const mailtoLink = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${current.name}&body=${encodeURIComponent(
        `Name: ${current.name}\nEmail: ${current.email}\n\n${current.message}`
      )}`;
      window.location.href = mailtoLink;
      return current;
    });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }, []);

  const renderContact = useCallback(
    ({ item, index }) => <ContactItem item={item} index={index} />,
    []
  );

  return (
    <AnimatedSection
      id="contact"
      className="section-padding bg-background dark:bg-dark-bg transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto min-w-0">
        <SectionTitle subtitle="Contact" title="Let's Work Together" />

        <p className="text-center font-inter text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8 sm:mb-12 -mt-4 sm:-mt-6 px-1">
          Feel free to reach out if you have a project, collaboration opportunity, or just want to say hello.
        </p>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 min-w-0">
          <FlashList
            data={contactItems}
            estimatedItemSize={88}
            keyExtractor={(item) => item.label}
            renderItem={renderContact}
            className="space-y-4 sm:space-y-6 min-w-0"
          />

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card p-4 xs:p-5 sm:p-8 lg:p-10 space-y-5 sm:space-y-6 min-w-0"
            aria-label="Contact form"
          >
            <div>
              <label htmlFor="name" className="block font-inter text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full min-w-0 px-3 xs:px-4 py-3 rounded-xl bg-white/50 dark:bg-dark-card/50 border border-primary/10 dark:border-white/10
                           font-inter text-gray-800 dark:text-white placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-300"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block font-inter text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full min-w-0 px-3 xs:px-4 py-3 rounded-xl bg-white/50 dark:bg-dark-card/50 border border-primary/10 dark:border-white/10
                           font-inter text-gray-800 dark:text-white placeholder-gray-400
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-300"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="block font-inter text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full min-w-0 px-3 xs:px-4 py-3 rounded-xl bg-white/50 dark:bg-dark-card/50 border border-primary/10 dark:border-white/10
                           font-inter text-gray-800 dark:text-white placeholder-gray-400 resize-none
                           focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
                           transition-all duration-300"
                placeholder="Tell me about your project..."
              />
            </div>

            <Button type="submit" className="w-full">
              {submitted ? 'Opening email client...' : 'Send Message'}
            </Button>
          </motion.form>
        </div>
      </div>
    </AnimatedSection>
  );
}

export default memo(Contact);
