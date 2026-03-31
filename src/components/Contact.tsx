'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function Contact() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.message) return;

    setStatus('sending');

    // Construct mailto link as a working fallback
    // Replace with fetch('/api/contact', ...) when a backend is available
    const subject = encodeURIComponent(`Contact from ${form.firstName} ${form.lastName} — ${form.company}`);
    const body = encodeURIComponent(
      `Name: ${form.firstName} ${form.lastName}\nCompany: ${form.company}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:contact@goodplastics.com.au?subject=${subject}&body=${body}`;

    setStatus('sent');
    setTimeout(() => setStatus('idle'), 3000);
  };

  const inputClasses =
    'w-full px-4 py-3.5 bg-bg border border-[rgb(var(--color-border))] rounded-lg text-foreground ' +
    'font-sans text-small outline-none transition-all duration-300 placeholder:text-foreground-muted ' +
    'focus:border-accent focus:ring-1 focus:ring-[rgb(var(--color-accent)/0.2)]';

  return (
    <section className="py-24 md:py-36" id="contact">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        <span className="inline-flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-accent" />
          <span className="text-caption font-semibold uppercase tracking-[0.15em] text-accent">
            Get In Touch
          </span>
        </span>
        <h2 className="font-serif text-heading-1 mb-6 max-w-[600px]">
          Let&apos;s build a greener future together
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mt-14">
          {/* Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="flex flex-col justify-center"
          >
            <h3 className="font-serif text-heading-2 mb-5">
              Ready to make the switch?
            </h3>
            <p className="text-body text-foreground-secondary mb-10 max-w-[480px]">
              Whether you&apos;re exploring bioplastic alternatives or ready to start your
              transition, our team is here to guide you every step of the way.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[rgb(var(--color-accent)/0.08)] flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--color-accent))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <span className="block text-caption text-foreground-muted uppercase tracking-wider mb-0.5">Email</span>
                  <a href="mailto:contact@goodplastics.com.au" className="text-body text-foreground hover:text-accent transition-colors">
                    contact@goodplastics.com.au
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[rgb(var(--color-accent)/0.08)] flex items-center justify-center flex-shrink-0">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgb(var(--color-accent))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
                  </svg>
                </div>
                <div>
                  <span className="block text-caption text-foreground-muted uppercase tracking-wider mb-0.5">LinkedIn</span>
                  <a
                    href="https://www.linkedin.com/company/goodplastics"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-body text-foreground hover:text-accent transition-colors"
                  >
                    GoodPlastics
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="bg-surface border border-[rgb(var(--color-border))] rounded-2xl p-8 md:p-10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <div>
                <label htmlFor="first-name" className="block text-caption font-medium uppercase tracking-wider text-foreground-muted mb-2">
                  First Name
                </label>
                <input
                  id="first-name"
                  name="firstName"
                  type="text"
                  placeholder="John"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className={inputClasses}
                />
              </div>
              <div>
                <label htmlFor="last-name" className="block text-caption font-medium uppercase tracking-wider text-foreground-muted mb-2">
                  Last Name
                </label>
                <input
                  id="last-name"
                  name="lastName"
                  type="text"
                  placeholder="Doe"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="mb-5">
              <label htmlFor="email" className="block text-caption font-medium uppercase tracking-wider text-foreground-muted mb-2">
                Email <span className="text-accent">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="john@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClasses}
              />
            </div>

            <div className="mb-5">
              <label htmlFor="company" className="block text-caption font-medium uppercase tracking-wider text-foreground-muted mb-2">
                Company
              </label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder="Your company name"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className={inputClasses}
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-caption font-medium uppercase tracking-wider text-foreground-muted mb-2">
                Message <span className="text-accent">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${inputClasses} resize-vertical`}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-3.5 bg-accent text-white font-semibold text-small rounded-lg
                         transition-all duration-300 hover:bg-accent-hover disabled:opacity-60"
            >
              {status === 'sent' ? 'Opening email client...' : status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
