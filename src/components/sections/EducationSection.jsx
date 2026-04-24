'use client';
import { motion } from 'framer-motion';

const EDUCATION = [
  {
    degree: 'B.Sc. in Computer Science & Engineering',
    institution: 'University of Chittagong',
    period: '2020 — 2024',
    grade: 'CGPA: 3.75 / 4.00',
    description: 'Focused on Software Engineering, Algorithms, Database Systems, and Web Technologies. Final year project: Distributed Task Scheduling System using Django and Celery.',
    highlight: true,
    icon: '🎓',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Chittagong College',
    period: '2018 — 2020',
    grade: 'GPA: 5.00 / 5.00',
    description: 'Science group with Mathematics, Physics, and Chemistry. Graduated with full GPA.',
    highlight: false,
    icon: '📚',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Chittagong Government High School',
    period: '2016 — 2018',
    grade: 'GPA: 5.00 / 5.00',
    description: 'Completed with distinction in Science group. Class representative and math olympiad participant.',
    highlight: false,
    icon: '🏫',
  },
];

const CERTIFICATIONS = [
  { name: 'Django REST Framework Advanced', issuer: 'Udemy', year: '2023', icon: '🐍' },
  { name: 'Next.js 14 Complete Guide', issuer: 'Coursera', year: '2023', icon: '⚡' },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon', year: '2024', icon: '☁' },
  { name: 'Docker & Kubernetes', issuer: 'Linux Foundation', year: '2024', icon: '🐳' },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="section-tag mb-3">05 / Education</div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Academic <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Education Timeline */}
          <div className="lg:col-span-2 space-y-5">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className={`glass-card rounded-2xl p-6 relative overflow-hidden ${edu.highlight ? 'border-[rgba(6,182,212,0.3)]' : ''}`}
              >
                {edu.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--cyan)] to-transparent" />
                )}
                <div className="flex items-start gap-4">
                  <div className="text-2xl flex-shrink-0 mt-0.5">{edu.icon}</div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <div>
                        <h3 className="font-bold text-[var(--text-primary)] text-sm leading-tight" style={{ fontFamily: 'var(--font-display)' }}>
                          {edu.degree}
                        </h3>
                        <p className="text-[var(--cyan)] text-sm mt-0.5">{edu.institution}</p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs font-mono text-[var(--text-secondary)]">{edu.period}</span>
                        <span className={`text-xs font-semibold ${edu.highlight ? 'neon-cyan' : 'text-emerald-400'}`}>
                          {edu.grade}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{edu.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6"
            >
              <h3 className="font-bold text-sm text-[var(--text-primary)] mb-5 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)' }}>
                <span className="neon-cyan">◈</span> Certifications
              </h3>
              <div className="space-y-4">
                {CERTIFICATIONS.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[rgba(6,182,212,0.04)] border border-[rgba(6,182,212,0.1)] hover:border-[rgba(6,182,212,0.25)] transition-colors"
                  >
                    <span className="text-xl">{cert.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[var(--text-primary)] truncate">{cert.name}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{cert.issuer} · {cert.year}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
