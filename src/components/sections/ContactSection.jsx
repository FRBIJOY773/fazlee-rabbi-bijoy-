'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import toast from 'react-hot-toast';
import { useSearchParams } from 'next/navigation';

const SERVICE_LABELS = {
  frontend: 'Frontend Development',
  backend: 'Backend Development',
  uiux: 'UI/UX Design',
};

export default function ContactSection() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams?.get('service') || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: serviceParam ? `Inquiry: ${SERVICE_LABELS[serviceParam] || serviceParam}` : '',
    service: serviceParam || '',
    message: serviceParam
      ? `Hi Bijoy, I'm interested in your ${SERVICE_LABELS[serviceParam] || serviceParam} service. Let's discuss the details.`
      : '',
  });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (serviceParam) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [serviceParam]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all required fields.');
      return;
    }
    setSending(true);
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID',
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          service_requested: form.service,
          message: form.message,
          to_name: 'Bijoy',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY'
      );
      toast.success('Message sent! I\'ll get back to you within 24 hours.');
      setForm({ name: '', email: '', subject: '', service: '', message: '' });
    } catch {
      toast.error('Failed to send message. Please try emailing directly.');
    } finally {
      setSending(false);
    }
  };

  const CONTACT_INFO = [
    { icon: '📧', label: 'Email', value: 'bijoy@example.com', href: 'mailto:bijoy@example.com' },
    { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/bijoy', href: 'https://linkedin.com' },
    { icon: '🐙', label: 'GitHub', value: 'github.com/bijoy', href: 'https://github.com' },
    { icon: '📍', label: 'Location', value: 'Chattogram, Bangladesh', href: null },
  ];

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="section-tag mb-3">07 / Contact</div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Let&apos;s <span className="gradient-text">Build Together</span>
          </h2>
          <p className="text-[var(--text-secondary)] mt-3 max-w-lg mx-auto">
            Have a project in mind? I&apos;d love to hear about it. Fill out the form or reach out directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {CONTACT_INFO.map((info) => (
              <div key={info.label} className="glass-card rounded-xl p-4 flex items-center gap-4 group hover:border-[rgba(6,182,212,0.3)] transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-[rgba(6,182,212,0.1)] flex items-center justify-center text-lg flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <p className="text-xs text-[var(--text-secondary)] mb-0.5">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className="text-sm text-[var(--text-primary)] hover:text-[var(--cyan)] transition-colors font-medium">
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-sm text-[var(--text-primary)] font-medium">{info.value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Availability badge */}
            <div className="glass-card rounded-xl p-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)] flex-shrink-0" />
              <div>
                <p className="text-xs text-[var(--text-secondary)]">Current Status</p>
                <p className="text-sm font-semibold text-emerald-400">Available for new projects</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Service</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="input-dark w-full px-4 py-3 rounded-xl text-sm appearance-none"
                  >
                    <option value="">Select a service...</option>
                    <option value="frontend">Frontend Development</option>
                    <option value="backend">Backend Development</option>
                    <option value="uiux">UI/UX Design</option>
                    <option value="fullstack">Full-Stack Project</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry..."
                    className="input-dark w-full px-4 py-3 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your project, timeline, and budget..."
                  className="input-dark w-full px-4 py-3 rounded-xl text-sm resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full btn-primary py-3.5 rounded-xl text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {sending ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="32" strokeDashoffset="12" />
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message →'
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
