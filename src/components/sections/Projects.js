import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaPlay } from 'react-icons/fa';
import { projects } from '../../data/portfolio';
import AnimatedSection from '../ui/AnimatedSection';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import VideoModal from '../ui/VideoModal';

export default function Projects() {
  const [activeVideo, setActiveVideo] = useState(null);
  return (
    <AnimatedSection
      id="projects"
      className="section-padding bg-background dark:bg-dark-bg transition-colors duration-500"
    >
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Portfolio" title="Selected Projects" />

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card overflow-hidden group"
            >
              {/* Project image placeholder */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                    className="text-white/90 font-poppins text-2xl font-bold text-center px-4"
                  >
                    {project.title}
                  </motion.div>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
              </div>

              <div className="p-6 lg:p-8">
                <p className="font-inter text-sm text-secondary mb-1">{project.subtitle}</p>
                <h3 className="font-poppins text-xl font-bold text-primary dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="font-inter text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-inter font-medium rounded-full
                                 bg-primary/10 dark:bg-secondary/10 text-primary dark:text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.website && (
                    <Button
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm px-4 py-2"
                      ariaLabel={`Visit ${project.title} website`}
                    >
                      <FaExternalLinkAlt className="w-3.5 h-3.5" />
                      Visit Website
                    </Button>
                  )}
                  {project.github && (
                    <Button
                      variant="secondary"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm px-4 py-2"
                      ariaLabel={`View ${project.title} on GitHub`}
                    >
                      <FaGithub className="w-4 h-4" />
                      GitHub
                    </Button>
                  )}
                  {project.video && (
                    <Button
                      variant="secondary"
                      onClick={() => setActiveVideo(project)}
                      className="text-sm px-4 py-2"
                      ariaLabel={`Watch ${project.title} demo video`}
                    >
                      <FaPlay className="w-3.5 h-3.5" />
                      View Video
                    </Button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <VideoModal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        videoSrc={activeVideo?.video}
        title={activeVideo?.title}
      />
    </AnimatedSection>
  );
}
