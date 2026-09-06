import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaBirthdayCake, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';

const contactItems = [
  { icon: FaEnvelope, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: FaPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
  { icon: FaBirthdayCake, label: 'Birthday', value: personalInfo.birthday },
  { icon: FaMapMarkerAlt, label: 'Location', value: personalInfo.location },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${formData.name}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <AnimatedSection
      id="contact"
      className="section-padding bg-background dark:bg-dark-bg transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Contact" title="Let's Work Together" />

        <p className="text-center font-inter text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12 -mt-6">
          Feel free to reach out if you have a project, collaboration opportunity, or just want to say hello.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 min-w-0">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 min-w-0"
          >
            {contactItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center gap-3 sm:gap-4 w-full min-w-0 glass-card p-4 sm:p-5 max-[360px]:p-3 max-[360px]:gap-2.5 group hover:shadow-card-hover transition-shadow duration-300"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-primary/10 dark:bg-secondary/10 flex items-center justify-center
                                group-hover:bg-primary transition-colors duration-300">
                  <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary dark:text-secondary group-hover:text-white transition-colors duration-300" />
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
                    <p className="font-inter font-medium text-sm sm:text-base text-primary dark:text-white break-words">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-card p-5 sm:p-8 lg:p-10 max-[360px]:p-4 space-y-6 min-w-0"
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
                className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-dark-card/50 border border-primary/10 dark:border-white/10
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
                className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-dark-card/50 border border-primary/10 dark:border-white/10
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
                className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-dark-card/50 border border-primary/10 dark:border-white/10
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
