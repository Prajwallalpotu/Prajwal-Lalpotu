import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, CheckCircle, AlertCircle, Loader2, Wifi } from 'lucide-react';

// Gmail credentials from .env
const SMTP_USER     = import.meta.env.VITE_SMTP_USER     as string;
const SMTP_PASSWORD = import.meta.env.VITE_SMTP_PASSWORD as string;
const CONTACT_TO    = import.meta.env.VITE_CONTACT_TO    as string;

type Status = 'idle' | 'loading' | 'success' | 'error' | 'smtp-loading';

declare global {
  interface Window {
    Email?: {
      send: (config: Record<string, unknown>) => Promise<string>;
    };
  }
}

// Load smtp.js CDN script once
let smtpLoadPromise: Promise<void> | null = null;
function ensureSmtpJs(): Promise<void> {
  if (smtpLoadPromise) return smtpLoadPromise;
  smtpLoadPromise = new Promise((resolve, reject) => {
    if (window.Email) { resolve(); return; }
    const script = document.createElement('script');
    script.src = 'https://smtpjs.com/v3/smtp.js';
    script.async = true;
    script.onload  = () => resolve();
    script.onerror = () => reject(new Error('smtp.js CDN failed to load'));
    document.head.appendChild(script);
  });
  return smtpLoadPromise;
}

const Contact: React.FC = () => {
  const [name,    setName]    = useState('');
  const [email,   setEmail]   = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status,  setStatus]  = useState<Status>('idle');
  const [errMsg,  setErrMsg]  = useState('');

  // Pre-load smtp.js in the background the moment this section is visible
  useEffect(() => {
    ensureSmtpJs().catch(() => {
      console.warn('smtp.js pre-load failed — will retry on submit');
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrMsg('');

    try {
      // Ensure smtp.js is loaded (or wait for it)
      await ensureSmtpJs();

      if (!window.Email) throw new Error('smtp.js did not expose window.Email');

      const result = await window.Email.send({
        Host:     'smtp.gmail.com',
        Username:  SMTP_USER,
        Password:  SMTP_PASSWORD,
        To:        CONTACT_TO,
        From:      SMTP_USER,          // Gmail requires From = your own address
        ReplyTo:   email,              // replies will go back to the sender
        Subject:  `[Portfolio] ${subject || `Message from ${name}`}`,
        Body: `
          <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0;">

            <!-- Header -->
            <div style="background:linear-gradient(135deg,#70C1C4,#4A9599);padding:28px 32px;">
              <h2 style="color:#fff;margin:0;font-size:20px;font-weight:700;">
                📩 New Portfolio Message
              </h2>
              <p style="color:rgba(255,255,255,0.8);margin:4px 0 0;font-size:13px;">
                Via prajwallalpotu.dev contact form
              </p>
            </div>

            <!-- Details -->
            <div style="background:#f8fafc;padding:28px 32px;">
              <table style="width:100%;border-collapse:collapse;">
                <tr>
                  <td style="padding:10px 0;color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;width:90px;border-bottom:1px solid #e2e8f0;">Name</td>
                  <td style="padding:10px 0;color:#0f172a;font-weight:600;border-bottom:1px solid #e2e8f0;">${name}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;border-bottom:1px solid #e2e8f0;">Email</td>
                  <td style="padding:10px 0;border-bottom:1px solid #e2e8f0;">
                    <a href="mailto:${email}" style="color:#70C1C4;font-weight:600;text-decoration:none;">${email}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#64748b;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;">Subject</td>
                  <td style="padding:10px 0;color:#0f172a;">${subject || '—'}</td>
                </tr>
              </table>

              <!-- Message body -->
              <div style="margin-top:20px;padding:20px;background:#fff;border-left:4px solid #70C1C4;border-radius:0 8px 8px 0;box-shadow:0 1px 4px rgba(0,0,0,.05);">
                <p style="margin:0;color:#334155;line-height:1.8;white-space:pre-wrap;font-size:14px;">${message}</p>
              </div>

              <p style="color:#94a3b8;font-size:11px;margin-top:20px;border-top:1px solid #e2e8f0;padding-top:14px;">
                Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })} IST
              </p>
            </div>
          </div>
        `,
      });

      if (result === 'OK') {
        setStatus('success');
        setName(''); setEmail(''); setSubject(''); setMessage('');
      } else {
        throw new Error(`smtp.js returned: ${result}`);
      }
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
                    ? <><Loader2 size={18} className="animate-spin" /> Sending via Gmail SMTP...</>
                    : <><Send size={18} /> Send Message</>}
                </motion.button>

                <p className="text-center text-xs text-slate-400 dark:text-slate-500 flex items-center justify-center gap-1">
                  <Wifi size={12} />
                  Sent securely via Gmail SMTP
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
