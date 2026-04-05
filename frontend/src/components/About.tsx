import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, GraduationCap, Lightbulb } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const stats = [
  { value: '6+', label: 'Projects', icon: Code2 },
  { value: '4+', label: 'Yrs Coding', icon: GraduationCap },
];

const badges = [
  'HTML', 'CSS', 'JavaScript', 'TypeScript', 'ReactJS', 'Python', 'Agentic Ai', 'MySQL', 'MongoDB', 'Figma',
];

const socialLinks = [
  { icon: FaGithub, url: 'https://github.com/Prajwallalpotu', label: 'GitHub' },
  { icon: FaLinkedinIn, url: 'https://linkedin.com/in/prajwal-lalpotu', label: 'LinkedIn' },
  { icon: FaInstagram, url: 'https://www.instagram.com/prajwal_lalpotu_5933_', label: 'Instagram' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent dark:via-slate-900/30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.p variants={fadeInUp} className="text-primary-500 dark:text-primary-400 font-semibold uppercase tracking-widest text-sm mb-3">
            Get to know me
          </motion.p>
          <motion.h2 variants={fadeInUp} className="section-title">About Me</motion.h2>
          <motion.div variants={fadeInUp} className="flex justify-center">
            <div className="w-16 h-1 bg-gradient-to-r from-primary-400 to-cyan-400 rounded-full" />
          </motion.div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-3xl
                              bg-gradient-to-br from-primary-400/30 to-cyan-400/30 dark:from-primary-600/20 dark:to-cyan-600/20" />
              <div className="relative w-72 md:w-96 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-700">
                <div className="absolute inset-0 hero-gradient opacity-10" />
                <img src="/images/hero1.png" alt="About Prajwal Lalpotu" className="w-full h-full object-cover object-top" />
              </div>

              {/* Social row pinned below image */}
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
                {socialLinks.map(({ icon: Icon, url, label }) => (
                  <motion.a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center justify-center w-10 h-10 rounded-xl bg-white dark:bg-slate-800
                               border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400
                               hover:text-primary-500 dark:hover:text-primary-400 shadow-md transition-all duration-200"
                  >
                    <Icon size={15} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.h3 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4 leading-snug">
              I craft creative web designs and
              <span className="gradient-text"> eye-catching art.</span>
            </motion.h3>

            <motion.p variants={fadeInUp} className="text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              I'm passionate about web development and have had the opportunity to create some eye-catching
              websites. I currently serve as the <strong className="text-slate-700 dark:text-slate-300">Design Lead at GDSC</strong>,
              where I craft visually appealing posters and certificates.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              Beyond the digital realm, I'm an avid painter, finding joy and inspiration in the world of art.
              My current focus is mastering ReactJS and deepening my expertise in modern web development.
            </motion.p>
            <motion.p variants={fadeInUp} className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
              My ultimate goal is to channel my skills and creativity into entrepreneurship, building
              innovative and impactful projects at the intersection of technology and design.
            </motion.p>

            {/* Tech badges */}
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-2 mb-8">
              {badges.map(badge => (
                <span
                  key={badge}
                  className="px-3 py-1 text-xs font-semibold rounded-full bg-primary-50 dark:bg-primary-900/30
                             text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800"
                >
                  {badge}
                </span>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map(({ value, label, icon: Icon }) => (
                <div
                  key={label}
                  className="text-center p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100
                             dark:border-slate-700 shadow-sm hover:shadow-md hover:border-primary-200
                             dark:hover:border-primary-800 transition-all duration-200"
                >
                  <Icon size={20} className="text-primary-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold gradient-text">{value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
