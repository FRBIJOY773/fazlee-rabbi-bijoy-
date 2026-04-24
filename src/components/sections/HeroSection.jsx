'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const SKILLS = ['Python / Django', 'Next.js / React', 'REST APIs', 'PostgreSQL', 'Docker', 'Tailwind CSS'];

function ParticleField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: -Math.random() * 0.4 - 0.1,
      alpha: Math.random() * 0.5 + 0.1,
      cyan: Math.random() > 0.5,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan
          ? `rgba(0,229,255,${p.alpha})`
          : `rgba(191,0,255,${p.alpha})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        if (p.y < -10) { p.y = H + 10; p.x = Math.random() * W; }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }} />;
}

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      <ParticleField />

      {/* Radial glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #00e5ff, transparent 70%)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl"
        style={{ background: 'radial-gradient(circle, #bf00ff, transparent 70%)' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 flex flex-col lg:flex-row items-center gap-16">

        {/* Left: Text */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-tag mb-4 inline-block"
          >
            ⬡ Available for work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            A H M{' '}
            <span className="gradient-text">Fazle Rabbi</span>
            <br />
            <span className="text-[var(--text-secondary)] text-3xl sm:text-4xl font-medium">(Bijoy)</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed"
          >
            Full-Stack Developer crafting scalable web applications with{' '}
            <span className="neon-cyan font-medium">Python / Django</span> backends
            and pixel-perfect{' '}
            <span className="text-purple-400 font-medium">Next.js</span> frontends.
          </motion.p>

          {/* Skill pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8"
          >
            {SKILLS.map((s, i) => (
              <span key={i} className="tech-badge">{s}</span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-wrap gap-3 justify-center lg:justify-start"
          >
            <a
              href="#projects"
              className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
            >
              View My Work
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M1 7h12M8 3l5 4-5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a
              href="#contact"
              className="btn-outline px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex gap-8 justify-center lg:justify-start"
          >
            {[
              { num: '3+', label: 'Years Exp.' },
              { num: '30+', label: 'Projects' },
              { num: '15+', label: 'Clients' },
            ].map(({ num, label }) => (
              <div key={label} className="text-center lg:text-left">
                <div className="text-2xl font-bold gradient-text" style={{ fontFamily: 'var(--font-display)' }}>{num}</div>
                <div className="text-xs text-[var(--text-secondary)]">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Profile Picture */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="flex-shrink-0 relative"
        >
          {/* Outer rotating ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-4 rounded-full"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, #00e5ff 25%, transparent 50%, #bf00ff 75%, transparent 100%)',
              opacity: 0.5,
            }}
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-2 rounded-full"
            style={{
              background: 'conic-gradient(from 180deg, transparent 0%, #bf00ff 25%, transparent 50%, #00e5ff 75%, transparent 100%)',
              opacity: 0.3,
            }}
          />

          {/* Profile image container */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full overflow-hidden profile-glow"
            style={{
              background: 'linear-gradient(135deg, #050b14 0%, #0a1628 100%)',
            }}
          >
            {/* Placeholder avatar with initials */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div
                className="text-5xl sm:text-6xl font-bold gradient-text mb-1"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                B
              </div>
              <div className="text-xs text-[var(--text-secondary)] font-mono tracking-widest">BIJOY</div>
            </div>
            {/* Scan line */}
            <div className="absolute inset-0 overflow-hidden">
              <motion.div
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
                className="w-full h-0.5 opacity-30"
                style={{ background: 'linear-gradient(90deg, transparent, var(--cyan), transparent)' }}
              />
            </div>
          </motion.div>

          {/* Floating badges */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="absolute -left-8 top-8 glass-card px-3 py-2 rounded-xl text-xs font-mono text-[var(--cyan)] shadow-[0_0_15px_rgba(0,229,255,0.15)]"
          >
            🐍 Django Dev
          </motion.div>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute -right-10 bottom-8 glass-card px-3 py-2 rounded-xl text-xs font-mono text-purple-400 shadow-[0_0_15px_rgba(191,0,255,0.15)]"
          >
            ⚡ Next.js
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[var(--text-secondary)] font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-[var(--cyan)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
