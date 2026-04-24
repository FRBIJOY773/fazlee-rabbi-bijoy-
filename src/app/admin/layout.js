'use client';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: '⬡', exact: true },
  { href: '/admin/experiences', label: 'Experiences', icon: '💼' },
  { href: '/admin/projects', label: 'Projects', icon: '🗂' },
  { href: '/admin/achievements', label: 'Achievements', icon: '🏆' },
];

function AdminLogin({ onLogin }) {
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const correctPwd = process.env.NEXT_PUBLIC_ADMIN_SECRET || 'bijoy2024';
    if (pwd === correctPwd) {
      sessionStorage.setItem('admin_auth', '1');
      onLogin();
    } else {
      setError('Invalid password.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 grid-bg">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #bf00ff, transparent 70%)' }} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card rounded-2xl p-8 w-full max-w-sm relative"
      >
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl mx-auto mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            B
          </div>
          <h1 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Admin Panel</h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1 font-mono">bijoy.dev / restricted</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Password</label>
            <input
              type="password"
              value={pwd}
              onChange={e => { setPwd(e.target.value); setError(''); }}
              placeholder="Enter admin password..."
              className="input-dark w-full px-4 py-3 rounded-xl text-sm"
              autoComplete="current-password"
            />
            {error && <p className="text-xs text-rose-400 mt-1.5">{error}</p>}
          </div>
          <button type="submit" className="w-full btn-primary py-3 rounded-xl text-sm font-semibold">
            Access Panel →
          </button>
        </form>
        <p className="text-center mt-4">
          <Link href="/" className="text-xs text-[var(--text-secondary)] hover:text-[var(--cyan)] transition-colors">
            ← Back to portfolio
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default function AdminLayout({ children }) {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setAuthed(sessionStorage.getItem('admin_auth') === '1');
    setChecked(true);
  }, []);

  const handleLogout = () => {
    sessionStorage.removeItem('admin_auth');
    setAuthed(false);
    router.push('/');
  };

  if (!checked) return null;
  if (!authed) return <AdminLogin onLogin={() => setAuthed(true)} />;

  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -240 }}
        animate={{ x: 0 }}
        className={`fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-300 ${sidebarOpen ? 'w-56' : 'w-16'}`}
        style={{
          background: 'linear-gradient(180deg, rgba(5,11,20,0.98) 0%, rgba(2,4,8,0.98) 100%)',
          borderRight: '1px solid rgba(6,182,212,0.12)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-[rgba(6,182,212,0.1)]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">B</div>
          {sidebarOpen && (
            <span className="ml-2 text-sm font-semibold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>Admin</span>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto text-[var(--text-secondary)] hover:text-[var(--cyan)] transition-colors text-xs"
          >
            {sidebarOpen ? '←' : '→'}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 group ${
                  isActive
                    ? 'bg-[rgba(6,182,212,0.12)] text-[var(--cyan)] border border-[rgba(6,182,212,0.2)]'
                    : 'text-[var(--text-secondary)] hover:bg-[rgba(6,182,212,0.06)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span className="flex-shrink-0 text-base">{item.icon}</span>
                {sidebarOpen && <span className="text-xs font-medium">{item.label}</span>}
                {isActive && sidebarOpen && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--cyan)]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom actions */}
        <div className="p-3 border-t border-[rgba(6,182,212,0.1)] space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-[var(--text-secondary)] hover:text-[var(--cyan)] transition-colors"
          >
            <span>🔗</span>
            {sidebarOpen && 'View Site'}
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
          >
            <span>⊗</span>
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </motion.aside>

      {/* Main */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-56' : 'ml-16'} min-h-screen`}>
        {children}
      </main>
    </div>
  );
}
