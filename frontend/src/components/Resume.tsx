import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Code2, BookOpen, Briefcase, Download, ExternalLink } from 'lucide-react';
import { educationData, skillsData, coursesData, experienceData } from '../data/portfolioData';
import type { ResumeTab } from '../types';

const tabs: { id: ResumeTab; label: string; icon: React.ReactNode }[] = [
  { id: 'experience', label: 'Experience', icon: <Briefcase size={16} /> },
  { id: 'education',  label: 'Education',  icon: <GraduationCap size={16} /> },
  { id: 'skills',     label: 'Skills',     icon: <Code2 size={16} /> },
  { id: 'courses',    label: 'Courses',    icon: <BookOpen size={16} /> },
];

/* ─── Skill Bar ─── */
const SkillBar: React.FC<{ name: string; percentage: number; index: number }> = ({ name, percentage, index }) => {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.4 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const gradients = [
    'from-cyan-400 to-primary-500',
    'from-blue-400 to-primary-500',
    'from-purple-400 to-blue-500',
    'from-emerald-400 to-cyan-500',
    'from-orange-400 to-amber-500',
    'from-pink-400 to-rose-500',
    'from-indigo-400 to-purple-500',
    'from-teal-400 to-emerald-500',
  ];

  return (
    <div ref={ref} className="mb-5">
      <div className="flex justify-between text-sm font-medium mb-2">
        <span className="text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-primary-500 dark:text-primary-400 font-semibold">{percentage}%</span>
      </div>
      <div className="h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r skill-bar ${gradients[index % gradients.length]}`}
          initial={{ width: 0 }}
          animate={{ width: animated ? `${percentage}%` : 0 }}
          transition={{ duration: 1.2, delay: index * 0.08, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};

/* ─── Resume ─── */
const Resume: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ResumeTab>('experience');

  return (
    <section id="resume" className="py-24 bg-slate-50/80 dark:bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <p className="text-primary-500 dark:text-primary-400 font-semibold uppercase tracking-widest text-sm mb-3">
            My Background
          </p>
          <h2 className="section-title">Resume</h2>
          <div className="flex justify-center mb-6">
            <div className="w-16 h-1 bg-gradient-to-r from-primary-400 to-cyan-400 rounded-full" />
          </div>

          {/* Download Resume Button */}
          <motion.a
            href="/docs/Prajwal_Lalpotu_Resume.pdf"
            download="Prajwal_Lalpotu_Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-cyan-500
                       text-white font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50
                       transition-all duration-200 mb-10"
          >
            <Download size={18} />
            Download Resume
            <ExternalLink size={14} className="opacity-70" />
          </motion.a>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-2 mb-10 flex-wrap"
        >
          {tabs.map(tab => (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">

          {/* ── Experience ── */}
          {activeTab === 'experience' && (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto space-y-6"
            >
              {experienceData.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="card p-6 hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-md transition-all duration-300"
                >
                  {/* Top */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-400 to-cyan-400 flex items-center justify-center shadow-md flex-shrink-0">
                        <Briefcase size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{exp.role}</h4>
                        <p className="text-primary-500 dark:text-primary-400 font-semibold text-sm">{exp.company}</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{exp.type}</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary-50 dark:bg-primary-900/30
                                     text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800 whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2 mb-4 pl-1">
                    {exp.description.map((point, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-400 flex-shrink-0 mt-2" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map(tag => (
                      <span key={tag} className="text-xs font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700
                                                 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}

              {/* Currently working on */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card p-5 border-l-4 border-primary-400 bg-primary-50/50 dark:bg-primary-900/10"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200">Currently Working On</p>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Building an intelligent <strong className="text-slate-800 dark:text-slate-300">Teams Bot</strong> at Persistent Systems using
                  Microsoft <strong className="text-primary-500">Autogen</strong> and{' '}
                  <strong className="text-primary-500">Semantic Kernel</strong> — leveraging Agentic AI to automate
                  internal workflows and assist employees.
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* ── Education ── */}
          {activeTab === 'education' && (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto space-y-4"
            >
              {educationData.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group card p-6 flex gap-5 hover:border-primary-200 dark:hover:border-primary-800
                             hover:shadow-md transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-50 dark:bg-primary-900/30
                                  flex items-center justify-center group-hover:bg-primary-100
                                  dark:group-hover:bg-primary-900/50 transition-colors">
                    <GraduationCap size={22} className="text-primary-500 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">{item.degree}</h4>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30
                                       text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{item.institution}</p>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      <span className="text-slate-400 dark:text-slate-500">{item.resultLabel}: </span>
                      <span className="text-primary-500 dark:text-primary-400 font-bold">{item.result}</span>
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* ── Skills ── */}
          {activeTab === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto card p-8"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10">
                {skillsData.map((skill, i) => (
                  <SkillBar key={skill.name} name={skill.name} percentage={skill.percentage} index={i} />
                ))}
              </div>

              {/* Tech badges */}
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-3">Also familiar with</p>
                <div className="flex flex-wrap gap-2">
                  {['MySQL', 'PHP', 'Java', 'Express.js', 'Flask', 'YOLOv8', 'Leaflet.js', 'Tailwind CSS', 'Material UI', 'Azure DevOps'].map(t => (
                    <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-700
                                             text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-600">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── Courses / Certifications ── */}
          {activeTab === 'courses' && (
            <motion.div
              key="courses"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto"
            >
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 to-transparent" />
                <div className="space-y-4">
                  {coursesData.map((course, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex gap-6 pl-4 group"
                    >
                      <div className="relative flex-shrink-0">
                        <div className="w-5 h-5 rounded-full border-2 border-primary-400 bg-white dark:bg-slate-900
                                        group-hover:bg-primary-400 transition-colors mt-4 z-10 relative" />
                      </div>
                      <div className="flex-1 card p-5 flex items-center justify-between hover:border-primary-200
                                      dark:hover:border-primary-800 hover:shadow-md transition-all duration-300">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <BookOpen size={14} className="text-primary-400" />
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm">{course.name}</h4>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Provider: <span className="font-medium text-slate-600 dark:text-slate-300">{course.duration}</span>
                          </p>
                        </div>
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/30
                                         text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800">
                          {course.year}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Resume;
