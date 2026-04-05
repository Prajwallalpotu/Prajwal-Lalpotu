import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

type Status = 'idle' | 'loading' | 'success' | 'error' | 'smtp-loading';

// We'll use a server-side API to send email (safer, avoids exposing credentials)

const Contact: React.FC = () => {
  const [name,    setName]    = useState('');
  const [email,   setEmail]   = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status,  setStatus]  = useState<Status>('idle');
  const [errMsg,  setErrMsg]  = useState('');

  // No client-side SMTP; emails are sent via server `/api/contact`.

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrMsg('');

    try {
      // POST form data to a backend API that sends email using nodemailer.
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!resp.ok) {
        const text = await resp.text().catch(() => null);
        throw new Error(text || `Server responded with ${resp.status}`);
      }

      setStatus('success');
      setName(''); setEmail(''); setSubject(''); setMessage('');
    } catch (err: unknown) {
      console.error('Contact form error:', err);
      const msg = err instanceof Error ? err.message : String(err);
      setErrMsg(msg);
      setStatus('error');
    }

    // Auto-reset status after 8 s
    setTimeout(() => {
      setStatus('idle');
      setErrMsg('');
    }, 8000);
  };

  const contactInfo = [
    { icon: Mail,   label: 'Email',    value: 'prajwal.lalpotu@gmail.com', href: 'mailto:prajwal.lalpotu@gmail.com' },
    { icon: MapPin, label: 'Location', value: 'Pune, India 🇮🇳',            href: null },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-50/80 dark:bg-slate-900/50">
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
            Let's Talk
          </p>
          <h2 className="section-title">Contact Me</h2>
          <div className="flex justify-center mb-4">
            <div className="w-16 h-1 rounded-full" style={{ background: 'linear-gradient(90deg,#70C1C4,#5AACB0)' }} />
          </div>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Have a project in mind or just want to say hi? Drop a message — I'd love to connect!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* ── Contact Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-6 justify-center"
          >
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div key={label}
                   className="card p-5 flex items-center gap-4 hover:border-primary-200 dark:hover:border-primary-800 hover:shadow-md transition-all duration-300">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md"
                     style={{ background: 'linear-gradient(135deg,#70C1C4,#5AACB0)' }}>
                  <Icon size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-0.5">{label}</p>
                  {href
                    ? <a href={href} className="text-slate-800 dark:text-slate-200 font-semibold hover:text-primary-500 dark:hover:text-primary-400 transition-colors text-sm">{value}</a>
                    : <p className="text-slate-800 dark:text-slate-200 font-semibold text-sm">{value}</p>}
                </div>
              </div>
            ))}

            {/* Availability */}
            <div className="card p-5 border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-900/10">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse flex-shrink-0" />
                <p className="text-green-700 dark:text-green-400 font-semibold text-sm">Available for work</p>
              </div>
              <p className="text-slate-500 dark:text-slate-400 text-xs mt-2 ml-6">
                Typically responds within 24 hours
              </p>
            </div>
          </motion.div>

          {/* ── Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="card p-8">
              <form onSubmit={handleSubmit} className="space-y-5">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name"
                           className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Your Name *
                    </label>
                    <input id="contact-name" type="text" required value={name}
                           onChange={e => setName(e.target.value)}
                           placeholder="John Doe" className="input-field" />
                  </div>
                  <div>
                    <label htmlFor="contact-email"
                           className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Your Email *
                    </label>
                    <input id="contact-email" type="email" required value={email}
                           onChange={e => setEmail(e.target.value)}
                           placeholder="you@example.com" className="input-field" />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject"
                         className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Subject
                  </label>
                  <input id="contact-subject" type="text" value={subject}
                         onChange={e => setSubject(e.target.value)}
                         placeholder="Project collaboration / Freelance enquiry" className="input-field" />
                </div>

                <div>
                  <label htmlFor="contact-message"
                         className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    Message *
                  </label>
                  <textarea id="contact-message" required rows={5} value={message}
                            onChange={e => setMessage(e.target.value)}
                            placeholder="Tell me about your project, idea, or just say hello..."
                            className="input-field resize-none" />
                </div>

                {/* ── Status messages ── */}
                {status === 'success' && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-3 rounded-xl bg-green-50 dark:bg-green-900/20
                              text-green-700 dark:text-green-400 text-sm font-medium
                              border border-green-200 dark:border-green-800">
                    <CheckCircle size={16} />
                    Message delivered! I'll get back to you soon 🚀
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col gap-1 p-3 rounded-xl bg-red-50 dark:bg-red-900/20
                              text-red-700 dark:text-red-400 text-sm font-medium
                              border border-red-200 dark:border-red-800">
                    <div className="flex items-center gap-2">
                      <AlertCircle size={16} />
                      Failed to send message via SMTP.
                    </div>
                    {errMsg && (
                      <p className="text-xs font-normal opacity-70 pl-6">{errMsg}</p>
                    )}
                    <p className="text-xs font-normal opacity-80 pl-6 mt-1">
                      Email directly: <a href="mailto:prajwal.lalpotu@gmail.com"
                        className="underline">prajwal.lalpotu@gmail.com</a>
                    </p>
                  </motion.div>
                )}

                {/* ── Submit button ── */}
                <motion.button
                  id="contact-submit"
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                  whileTap={{ scale: status === 'loading' ? 1 : 0.97 }}
                  className="w-full btn-primary justify-center py-3.5
                            disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === 'loading'
                    ? <><Loader2 size={18} className="animate-spin" /> Sending...</>
                    : <><Send size={18} /> Send Message</>}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
