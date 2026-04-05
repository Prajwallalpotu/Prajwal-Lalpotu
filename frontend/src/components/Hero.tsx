import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { socialLinks } from '../data/portfolioData';

const socialIconMap: Record<string, React.ReactNode> = {
  linkedin: <FaLinkedinIn size={16} />,
  github: <FaGithub size={16} />,
  instagram: <FaInstagram size={16} />
};

const SocialIcon: React.FC<{ icon: string; url: string; label: string }> = ({ icon, url, label }) => (
  <motion.a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    whileHover={{ scale: 1.15, y: -3 }}
    whileTap={{ scale: 0.9 }}
    className="flex items-center justify-center w-11 h-11 rounded-xl bg-white dark:bg-slate-800
               border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400
               hover:text-primary-500 dark:hover:text-primary-400 hover:border-primary-300
               dark:hover:border-primary-700 hover:shadow-lg hover:shadow-primary-500/10
               transition-all duration-200"
  >
    {socialIconMap[icon]}
  </motion.a>
);

const Hero: React.FC = () => {
  const handleScrollDown = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="orb w-[600px] h-[600px] bg-primary-400/20 dark:bg-primary-600/15 top-[-100px] right-[-200px] animate-pulse-slow" />
        <div className="orb w-[400px] h-[400px] bg-blue-400/15 dark:bg-blue-600/10 bottom-[0px] left-[-150px] float-animation" />
        <div className="orb w-[300px] h-[300px] bg-purple-400/10 dark:bg-purple-600/10 top-[40%] left-[30%]" />
      </div>

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)]
                      dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)]
                      bg-[size:4rem_4rem] opacity-40 dark:opacity-20 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left order-2 lg:order-1"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
              <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30
                               border border-primary-200 dark:border-primary-700 text-primary-600 dark:text-primary-400
                               text-sm font-medium">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Available for work
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="text-lg font-semibold text-primary-500 dark:text-primary-400 uppercase tracking-widest mb-2"
            >
              Hi there 👋
            </motion.p>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl xl:text-7xl font-bold text-slate-900 dark:text-white leading-tight mb-4"
            >
              I'm{' '}
              <span className="block gradient-text">Prajwal</span>
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              variants={itemVariants}
              className="text-2xl md:text-3xl font-semibold text-slate-600 dark:text-slate-300 mb-6 h-10"
            >
              A{' '}
              <TypeAnimation
                sequence={[
                  'Web Developer', 2000,
                  'UI Designer', 2000,
                  'Creative Artist', 2000,
                  'React Engineer', 2000,
                ]}
                wrapper="span"
                cursor={true}
                repeat={Infinity}
                className="text-primary-500 dark:text-primary-400"
              />
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={itemVariants}
              className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed max-w-md mx-auto lg:mx-0 mb-8"
            >
              Passionate about crafting beautiful digital experiences — from
              pixel-perfect interfaces to full-stack applications.
            </motion.p>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-3 justify-center lg:justify-start mb-8">
              {socialLinks.map(s => (
                <SocialIcon key={s.name} icon={s.icon} url={s.url} label={s.name} />
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <motion.a
                href="#contact"
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary"
              >
                <Mail size={18} />
                Get in Touch
              </motion.a>
              <motion.a
                href="#resume"
                onClick={e => { e.preventDefault(); document.querySelector('#resume')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-outline"
              >
                View Resume
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="flex justify-center items-center order-1 lg:order-2"
          >
            <div className="relative">
              <div className="absolute inset-[-16px] rounded-full hero-gradient opacity-60 blur-xl animate-spin-slow" />
              <div className="absolute inset-[-8px] rounded-full border-2 border-dashed border-primary-300 dark:border-primary-600 animate-spin-slow" />
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl float-animation">
                <div className="absolute inset-0 hero-gradient opacity-20" />
                <img
                  src="/images/hero2.JPG"
                  alt="Prajwal Lalpotu"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Floating badges */}
              {/* <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -left-12 top-2/3 -translate-y-1/2 flex items-center gap-2 px-3 py-2
                           bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700"
              >
                <span className="text-2xl">💻</span>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Software Lead</div>
                  <div className="text-xs text-slate-400">Persistent Systemts</div>
                </div>
              </motion.div> */}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute -right-8 bottom-8 flex items-center gap-2 px-3 py-2
                           bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700"
              >
                <span className="text-2xl">💻</span>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Software Developer</div>
                  <div className="text-xs text-slate-400">Persistet Systems</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down */}
        <motion.button
          id="scroll-down-btn"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          onClick={handleScrollDown}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2
                     text-slate-400 hover:text-primary-500 transition-colors cursor-pointer group"
          aria-label="Scroll down"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}>
            <ArrowDown size={20} className="group-hover:text-primary-500 transition-colors" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
