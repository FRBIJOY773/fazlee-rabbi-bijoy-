'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { mockExperiences } from '@/lib/mockData';

const TYPE_COLORS = {
  'Full-time': 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
  'Freelance': 'text-cyan-400 border-cyan-400/30 bg-cyan-400/10',
  'Internship': 'text-purple-400 border-purple-400/30 bg-purple-400/10',
  'Part-time': 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10',
  'Contract': 'text-orange-400 border-orange-400/30 bg-orange-400/10',
};

function ExperienceCard({ exp, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative flex gap-6"
    >
      {/* Timeline dot + line */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${exp.current ? 'bg-[var(--cyan)] shadow-[0_0_10px_rgba(0,229,255,0.8)]' : 'bg-[var(--bg-tertiary)] border-2 border-[var(--cyan-dim)]'}`} />
        <div className="flex-1 w-px bg-gradient-to-b from-[var(--cyan-dim)] to-transparent mt-2 min-h-full" style={{ minHeight: '40px' }} />
      </div>

      {/* Card */}
      <div className="glass-card rounded-2xl p-5 mb-6 flex-1 group hover:border-[rgba(6,182,212,0.35)] transition-all duration-300">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-bold text-[var(--text-primary)] text-base" style={{ fontFamily: 'var(--font-display)' }}>
              {exp.title}
            </h3>
            <p className="text-sm text-[var(--cyan)] font-medium">{exp.company}</p>
            {exp.location && (
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">{exp.location}</p>
            )}
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${TYPE_COLORS[exp.type] || TYPE_COLORS['Full-time']}`}>
              {exp.type}
            </span>
            <span className="text-xs text-[var(--text-secondary)] font-mono whitespace-nowrap">
              {exp.startDate} — {exp.endDate}
            </span>
          </div>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          {exp.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {exp.technologies.map((tech) => (
            <span key={tech} className="tech-badge">{tech}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const [experiences, setExperiences] = useState(mockExperiences);

  useEffect(() => {
    fetch('/api/experiences')
      .then(r => r.json())
      .then(d => { if (d.success && d.data.length) setExperiences(d.data); })
      .catch(() => {});
  }, []);

  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="section-tag mb-3">02 / Experience</div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Recent <span className="gradient-text">Experiences</span>
          </h2>
          <p className="text-[var(--text-secondary)] mt-3 max-w-lg">
            A track record of building production-grade applications and delivering value across different domains.
          </p>
        </motion.div>

        {/* Timeline */}
        <div>
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp._id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
