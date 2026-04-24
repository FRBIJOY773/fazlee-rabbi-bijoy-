'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#education', label: 'Education' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass border-b border-[rgba(6,182,212,0.12)]' : ''
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm" style={{ fontFamily: 'var(--font-display)' }}>
            B
          </div>
          <span className="text-sm font-semibold tracking-wide text-[var(--text-primary)] group-hover:text-[var(--cyan)] transition-colors" style={{ fontFamily: 'var(--font-display)' }}>
            Bijoy<span className="text-[var(--cyan)]">.</span>dev
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setActive(href)}
                className={`text-sm transition-all duration-200 hover:text-[var(--cyan)] ${
                  active === href ? 'text-[var(--cyan)]' : 'text-[var(--text-secondary)]'
                }`}
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        {/* Admin + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/admin"
            className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--purple)] transition-colors px-3 py-1.5 rounded-md border border-transparent hover:border-[rgba(191,0,255,0.3)]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            admin_panel
          </Link>
          <a
            href="#contact"
            className="btn-primary text-xs font-medium px-4 py-2 rounded-lg transition-all"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-px bg-[var(--cyan)] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-px bg-[var(--cyan)] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-[var(--cyan)] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-[rgba(6,182,212,0.12)]"
          >
            <ul className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="text-sm text-[var(--text-secondary)] hover:text-[var(--cyan)] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-[rgba(6,182,212,0.12)]">
                <Link href="/admin" className="text-xs text-[var(--purple)] font-mono">
                  → admin_panel
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
