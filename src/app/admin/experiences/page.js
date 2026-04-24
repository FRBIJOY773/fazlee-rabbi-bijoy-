'use client';
import { useState, useEffect, useCallback } from 'react';
import CrudPanel from '@/components/admin/CrudPanel';
import { mockExperiences } from '@/lib/mockData';

const DEFAULT_FORM = {
  title: '',
  company: '',
  location: '',
  startDate: '',
  endDate: 'Present',
  description: '',
  technologies: '',
  type: 'Full-time',
  current: false,
  order: 0,
};

export default function AdminExperiences() {
  const [items, setItems] = useState([]);

  const fetchItems = useCallback(() => {
    fetch('/api/experiences')
      .then(r => r.json())
      .then(d => setItems(d.success ? d.data : mockExperiences))
      .catch(() => setItems(mockExperiences));
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const renderCard = (item) => (
    <div>
      <div className="flex items-center gap-2 mb-1">
        <p className="font-semibold text-[var(--text-primary)] text-sm">{item.title}</p>
        <span className={`text-xs px-2 py-0.5 rounded-full ${item.current ? 'bg-emerald-400/10 text-emerald-400' : 'bg-[rgba(6,182,212,0.08)] text-[var(--cyan)]'}`}>
          {item.current ? 'Current' : item.type}
        </span>
      </div>
      <p className="text-xs text-[var(--cyan)]">{item.company}</p>
      <p className="text-xs text-[var(--text-secondary)] mt-0.5 font-mono">{item.startDate} — {item.endDate}</p>
      <div className="flex flex-wrap gap-1 mt-2">
        {(Array.isArray(item.technologies) ? item.technologies : []).slice(0, 4).map(t => (
          <span key={t} className="tech-badge">{t}</span>
        ))}
      </div>
    </div>
  );

  const renderForm = (formData, setFormData) => {
    const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Job Title *</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Full-Stack Developer" />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Company *</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.company} onChange={e => set('company', e.target.value)} placeholder="e.g. TechCorp Ltd." />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Location</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.location} onChange={e => set('location', e.target.value)} placeholder="e.g. Chattogram, BD or Remote" />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Type</label>
            <select className="input-dark w-full px-4 py-2.5 rounded-xl text-sm appearance-none" value={formData.type} onChange={e => set('type', e.target.value)}>
              {['Full-time', 'Part-time', 'Freelance', 'Internship', 'Contract'].map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Start Date *</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.startDate} onChange={e => set('startDate', e.target.value)} placeholder="e.g. Jan 2024" />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">End Date</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.endDate} onChange={e => set('endDate', e.target.value)} placeholder="e.g. Present or Dec 2024" />
          </div>
        </div>
        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Description *</label>
          <textarea className="input-dark w-full px-4 py-2.5 rounded-xl text-sm resize-none" rows={4} value={formData.description} onChange={e => set('description', e.target.value)} placeholder="Describe your role and achievements..." />
        </div>
        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Technologies (comma-separated)</label>
          <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={Array.isArray(formData.technologies) ? formData.technologies.join(', ') : formData.technologies} onChange={e => set('technologies', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} placeholder="Django, Next.js, PostgreSQL, Docker" />
        </div>
        <div className="flex items-center gap-3">
          <input type="checkbox" id="current" checked={formData.current} onChange={e => set('current', e.target.checked)} className="w-4 h-4 rounded accent-cyan-500" />
          <label htmlFor="current" className="text-sm text-[var(--text-secondary)]">Currently working here</label>
        </div>
        <div className="w-24">
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Display Order</label>
          <input type="number" className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.order} onChange={e => set('order', Number(e.target.value))} />
        </div>
      </div>
    );
  };

  return (
    <CrudPanel
      title="Experiences"
      apiBase="/api/experiences"
      items={items}
      onRefresh={fetchItems}
      renderCard={renderCard}
      renderForm={renderForm}
      defaultForm={DEFAULT_FORM}
      getItemLabel={item => `${item.title} @ ${item.company}`}
    />
  );
}
