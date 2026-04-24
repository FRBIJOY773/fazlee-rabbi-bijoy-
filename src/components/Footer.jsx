'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(6,182,212,0.1)] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">B</div>
          <span className="text-sm text-[var(--text-secondary)]" style={{ fontFamily: 'var(--font-display)' }}>
            Bijoy<span className="text-[var(--cyan)]">.</span>dev
          </span>
        </div>
        <p className="text-xs text-[var(--text-secondary)] text-center">
          © {new Date().getFullYear()} A H M Fazle Rabbi (Bijoy). Built with Next.js &amp; Django.
        </p>
        <Link
          href="/admin"
          className="text-xs text-[var(--text-secondary)] hover:text-[var(--purple)] transition-colors font-mono"
        >
          admin_panel →
        </Link>
      </div>
    </footer>
  );
}
