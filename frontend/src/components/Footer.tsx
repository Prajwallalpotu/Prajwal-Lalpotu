import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { socialLinks } from '../data/portfolioData';

const socialIconMap: Record<string, React.ReactNode> = {
  linkedin: <FaLinkedinIn size={16} />,
  github: <FaGithub size={16} />,
  instagram: <FaInstagram size={16} />,
  twitter: <FaXTwitter size={16} />,
};

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-slate-900 dark:bg-slate-950 text-white overflow-hidden">
      {/* Gradient top edge */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-400 to-transparent" />
      {/* Orb decoration */}
      <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[300px]
                      bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold gradient-text mb-4"
            >
              Prajwal Lalpotu
            </motion.h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Web Developer · UI Designer · Creative Artist.
              Building beautiful and meaningful digital experiences.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(s => (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-800 text-slate-400
                             hover:text-primary-400 hover:bg-slate-700 border border-slate-700
                             hover:border-primary-700 transition-all duration-200"
                >
                  {socialIconMap[s.icon]}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-200 mb-4 uppercase tracking-widest text-xs">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={e => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-slate-400 hover:text-primary-400 text-sm transition-colors duration-200
                               flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-primary-400 group-hover:w-4 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-slate-200 mb-4 uppercase tracking-widest text-xs">
              Get in Touch
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:prajwal.lalpotu@gmail.com"
                className="block text-slate-400 hover:text-primary-400 text-sm transition-colors"
              >
                📧 prajwal.lalpotu@gmail.com
              </a>
              <p className="text-slate-400 text-sm">📍 India 🇮🇳</p>
              <div className="flex items-center gap-2 mt-4">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm font-medium">Open to opportunities</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider + copyright */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm flex items-center gap-1.5">
            Made with <Heart size={13} className="text-red-500 fill-red-500" /> by{' '}
            <span className="text-primary-400 font-semibold">Prajwal Lalpotu</span> © {new Date().getFullYear()}
          </p>
          <motion.button
            id="scroll-to-top"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Scroll to top"
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary-500/20
                       hover:bg-primary-500/30 text-primary-400 border border-primary-500/30
                       hover:border-primary-500/50 transition-all duration-200"
          >
            <ArrowUp size={18} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
