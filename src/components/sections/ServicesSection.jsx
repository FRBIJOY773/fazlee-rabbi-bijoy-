'use client';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const SERVICES = [
  {
    id: 'frontend',
    icon: '⬡',
    title: 'Frontend Development',
    tagline: 'Pixel-perfect interfaces',
    price: '$500',
    unit: 'per project',
    color: 'cyan',
    gradient: 'from-cyan-500/20 to-cyan-500/5',
    border: 'border-cyan-500/20 hover:border-cyan-500/50',
    glow: '0_0_40px_rgba(6,182,212,0.1)',
    features: [
      'Next.js / React Applications',
      'Responsive & Mobile-First',
      'Tailwind CSS + Animations',
      'Performance Optimization',
      'SEO Best Practices',
      '2 Revision Rounds',
    ],
    cta: 'Get Frontend Quote',
  },
  {
    id: 'backend',
    icon: '⚙',
    title: 'Backend Development',
    tagline: 'Scalable API architecture',
    price: '$700',
    unit: 'per project',
    color: 'purple',
    gradient: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/20 hover:border-purple-500/50',
    glow: '0_0_40px_rgba(168,85,247,0.12)',
    featured: true,
    features: [
      'Django REST Framework APIs',
      'Database Design & Optimization',
      'Authentication & Authorization',
      'Celery Background Tasks',
      'Docker Deployment',
      'Unlimited Revisions',
    ],
    cta: 'Get Backend Quote',
  },
  {
    id: 'uiux',
    icon: '◈',
    title: 'UI/UX Design',
    tagline: 'Beautiful, intuitive design',
    price: '$300',
    unit: 'per project',
    color: 'emerald',
    gradient: 'from-emerald-500/20 to-emerald-500/5',
    border: 'border-emerald-500/20 hover:border-emerald-500/50',
    glow: '0_0_40px_rgba(52,211,153,0.1)',
    features: [
      'Figma / Adobe XD Designs',
      'Design System Creation',
      'User Flow & Wireframing',
      'Prototyping & Testing',
      'Component Libraries',
      '3 Revision Rounds',
    ],
    cta: 'Get Design Quote',
  },
];

const COLOR_MAP = {
  cyan: {
    badge: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20',
    price: 'text-cyan-400',
    icon: 'text-cyan-400',
    btn: 'from-cyan-500 to-cyan-600',
    check: 'text-cyan-400',
  },
  purple: {
    badge: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    price: 'text-purple-400',
    icon: 'text-purple-300',
    btn: 'from-purple-500 to-purple-600',
    check: 'text-purple-400',
  },
  emerald: {
    badge: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    price: 'text-emerald-400',
    icon: 'text-emerald-400',
    btn: 'from-emerald-500 to-emerald-600',
    check: 'text-emerald-400',
  },
};

export default function ServicesSection() {
  const router = useRouter();

  const handleCta = (serviceId, serviceTitle) => {
    router.push(`/contact?service=${serviceId}&title=${encodeURIComponent(serviceTitle)}`);
  };

  return (
    <section id="services" className="py-24 px-6 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="section-tag mb-3">04 / Services</div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            What I <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-[var(--text-secondary)] mt-3 max-w-lg mx-auto">
            Transparent pricing, professional delivery. Choose the service that fits your project needs.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {SERVICES.map((service, i) => {
            const c = COLOR_MAP[service.color];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className={`relative rounded-2xl border bg-gradient-to-b ${service.gradient} ${service.border} backdrop-blur-lg p-7 transition-all duration-300`}
                style={{ boxShadow: service.featured ? `${service.glow}` : 'none' }}
              >
                {/* Featured label */}
                {service.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="text-xs px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 text-white font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Icon + title */}
                <div className="mb-5">
                  <div className={`text-3xl mb-3 ${c.icon}`}>{service.icon}</div>
                  <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${c.badge} mb-2 inline-block`}>
                    {service.tagline}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] mt-1" style={{ fontFamily: 'var(--font-display)' }}>
                    {service.title}
                  </h3>
                </div>

                {/* Price */}
                <div className="mb-6 pb-6 border-b border-white/5">
                  <div className="flex items-baseline gap-2">
                    <span className={`text-4xl font-bold ${c.price}`} style={{ fontFamily: 'var(--font-display)' }}>
                      {service.price}
                    </span>
                    <span className="text-xs text-[var(--text-secondary)]">{service.unit}</span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">Starting price · Custom quotes available</p>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-7">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                      <span className={`flex-shrink-0 mt-0.5 ${c.check}`}>✓</span>
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  onClick={() => handleCta(service.id, service.title)}
                  className={`w-full py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r ${c.btn} hover:opacity-90 transition-all duration-200 shadow-lg`}
                >
                  {service.cta} →
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
