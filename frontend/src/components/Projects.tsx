import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projectsData } from '../data/portfolioData';

const tagColors: Record<string, string> = {
  HTML:       'bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800',
  CSS:        'bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
  JavaScript: 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800',
  TypeScript: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
  React:      'bg-cyan-50 text-cyan-600 border-cyan-200 dark:bg-cyan-900/20 dark:text-cyan-400 dark:border-cyan-800',
  PHP:        'bg-purple-50 text-purple-600 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800',
  MySQL:      'bg-green-50 text-green-600 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800',
};

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary-500 dark:text-primary-400 font-semibold uppercase tracking-widest text-sm mb-3">
            What I've Built
          </p>
          <h2 className="section-title">Projects</h2>
          <div className="flex justify-center">
            <div className="w-16 h-1 bg-gradient-to-r from-primary-400 to-cyan-400 rounded-full" />
          </div>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projectsData.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group card p-6 flex flex-col hover:shadow-xl hover:border-primary-200
                         dark:hover:border-primary-800 transition-all duration-300"
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-cyan-400
                                flex items-center justify-center shadow-md">
                  <FaGithub size={18} className="text-white" />
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-700
                                 text-slate-500 dark:text-slate-400">
                  {project.year}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3
                             group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1 mb-5">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className={`text-xs font-medium px-2 py-0.5 rounded-md border ${
                      tagColors[tag] ?? 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:border-slate-600'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border-2 border-slate-200
                           dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold
                           group-hover:border-primary-400 dark:group-hover:border-primary-600
                           group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-all duration-200"
              >
                <FaGithub size={15} />
                Source Code
                <ExternalLink size={13} className="ml-auto opacity-50 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
