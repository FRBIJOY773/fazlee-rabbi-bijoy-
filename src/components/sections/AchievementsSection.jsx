'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { mockAchievements } from '@/lib/mockData';

const CATEGORY_STYLES = {
  Award: { icon: '🏆', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
  Certification: { icon: '📜', color: 'text-cyan-400', bg: 'bg-cyan-400/10 border-cyan-400/20' },
  Competition: { icon: '⚔', color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/20' },
  Publication: { icon: '📰', color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/20' },
  Other: { icon: '⭐', color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/20' },
};

function AchievementCard({ achievement, index }) {
  const style = CATEGORY_STYLES[achievement.category] || CATEGORY_STYLES.Other;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="glass-card rounded-2xl overflow-hidden group transition-all duration-300"
    >
      {/* Image */}
      {achievement.imageUrl && (
        <div className="relative h-40 overflow-hidden">
          <Image
            src={achievement.imageUrl}
            alt={achievement.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)] to-transparent" />
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className={`text-xs px-2 py-0.5 rounded-full border font-medium flex items-center gap-1 ${style.bg} ${style.color}`}>
            {style.icon} {achievement.category}
          </span>
          <span className="text-xs text-[var(--text-secondary)] font-mono">{achievement.date}</span>
        </div>

        <h3 className="font-bold text-sm text-[var(--text-primary)] mb-2 leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
          {achievement.title}
        </h3>

        {achievement.issuer && (
          <p className="text-xs text-[var(--cyan)] mb-2 font-medium">{achievement.issuer}</p>
        )}

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
          {achievement.description}
        </p>

        {achievement.link && (
          <a
            href={achievement.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[var(--cyan)] hover:underline font-mono"
          >
            View Certificate →
          </a>
        )}
      </div>
    </motion.article>
  );
}

export default function AchievementsSection() {
  const [achievements, setAchievements] = useState(mockAchievements);

  useEffect(() => {
    fetch('/api/achievements')
      .then(r => r.json())
      .then(d => { if (d.success && d.data.length) setAchievements(d.data); })
      .catch(() => {});
  }, []);

  return (
    <section id="achievements" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="section-tag mb-3">06 / Achievements</div>
          <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Awards &amp; <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-[var(--text-secondary)] mt-3 max-w-lg">
            Milestones and recognitions that mark my journey as a developer.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map((ach, i) => (
            <AchievementCard key={ach._id} achievement={ach} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
