'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const STATS = [
  { label: 'Experiences', href: '/admin/experiences', color: 'cyan', icon: '💼', apiPath: '/api/experiences' },
  { label: 'Projects', href: '/admin/projects', color: 'purple', icon: '🗂', apiPath: '/api/projects' },
  { label: 'Achievements', href: '/admin/achievements', color: 'emerald', icon: '🏆', apiPath: '/api/achievements' },
];

const COLOR_MAP = {
  cyan: 'from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 text-cyan-400',
  purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/20 text-purple-400',
  emerald: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400',
};

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ experiences: 0, projects: 0, achievements: 0 });

  useEffect(() => {
    Promise.all(STATS.map(s =>
      fetch(s.apiPath).then(r => r.json()).then(d => ({ label: s.label.toLowerCase(), count: d.data?.length || 0 }))
    )).then(results => {
      const obj = {};
      results.forEach(r => { obj[r.label] = r.count; });
      setCounts(obj);
    }).catch(() => {});
  }, []);

  const QUICK_LINKS = [
    { href: '/admin/experiences', label: 'Add Experience', icon: '+ 💼' },
    { href: '/admin/projects', label: 'Add Project', icon: '+ 🗂' },
    { href: '/admin/achievements', label: 'Add Achievement', icon: '+ 🏆' },
  ];

  return (
    <div className="p-8">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <p className="section-tag mb-1">Admin Panel</p>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
          Dashboard <span className="gradient-text">Overview</span>
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">Manage your portfolio content from here.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link href={stat.href} className={`block glass-card bg-gradient-to-br rounded-2xl p-6 border transition-all duration-300 hover:scale-105 ${COLOR_MAP[stat.color]}`}>
              <div className="flex items-start justify-between mb-4">
                <span className="text-2xl">{stat.icon}</span>
                <span className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                  {counts[stat.label.toLowerCase()]}
                </span>
              </div>
              <p className="text-sm font-semibold">{stat.label}</p>
              <p className="text-xs opacity-60 mt-0.5">Click to manage →</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass-card rounded-2xl p-6">
        <h2 className="text-sm font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {QUICK_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="btn-outline px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2"
            >
              {link.icon} {link.label}
            </Link>
          ))}
          <Link href="/" target="_blank" className="btn-outline px-4 py-2 rounded-xl text-sm font-medium">
            🔗 View Live Site
          </Link>
        </div>
      </motion.div>

      {/* Info */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-6 glass-card rounded-2xl p-6 border-[rgba(191,0,255,0.15)]">
        <h2 className="text-sm font-bold mb-3 text-purple-400" style={{ fontFamily: 'var(--font-display)' }}>⚙ Setup Guide</h2>
        <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
          <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">1.</span> Copy <code className="font-mono bg-[rgba(6,182,212,0.08)] px-1.5 py-0.5 rounded">.env.local.example</code> to <code className="font-mono bg-[rgba(6,182,212,0.08)] px-1.5 py-0.5 rounded">.env.local</code> and fill in your credentials.</li>
          <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">2.</span> Set <code className="font-mono bg-[rgba(6,182,212,0.08)] px-1.5 py-0.5 rounded">MONGODB_URI</code> for database persistence. Without it, mock data is displayed.</li>
          <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">3.</span> Configure <code className="font-mono bg-[rgba(6,182,212,0.08)] px-1.5 py-0.5 rounded">CLOUDINARY_*</code> keys to enable image uploads for achievements.</li>
          <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">4.</span> Set up EmailJS and add keys to enable the contact form.</li>
          <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">5.</span> Change <code className="font-mono bg-[rgba(6,182,212,0.08)] px-1.5 py-0.5 rounded">NEXT_PUBLIC_ADMIN_SECRET</code> from default for security.</li>
        </ul>
      </motion.div>
    </div>
  );
}
