'use client';
import { useState, useEffect, useCallback } from 'react';
import CrudPanel from '@/components/admin/CrudPanel';
import { mockProjects } from '@/lib/mockData';

const DEFAULT_FORM = {
  title: '',
  description: '',
  longDescription: '',
  imageUrl: '',
  liveUrl: '',
  githubUrl: '',
  technologies: '',
  category: 'Full-Stack',
  featured: false,
  order: 0,
};

export default function AdminProjects() {
  const [items, setItems] = useState([]);

  const fetchItems = useCallback(() => {
    fetch('/api/projects')
      .then(r => r.json())
      .then(d => setItems(d.success ? d.data : mockProjects))
      .catch(() => setItems(mockProjects));
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const renderCard = (item) => (
    <div>
      <div className="flex items-center gap-2 mb-1">
        <p className="font-semibold text-[var(--text-primary)] text-sm">{item.title}</p>
        <span className="text-xs px-2 py-0.5 rounded-full bg-[rgba(6,182,212,0.08)] text-[var(--cyan)]">{item.category}</span>
        {item.featured && <span className="text-xs px-2 py-0.5 rounded-full bg-purple-400/10 text-purple-400">★ Featured</span>}
      </div>
      <p className="text-xs text-[var(--text-secondary)] line-clamp-1 mb-1">{item.description}</p>
      <div className="flex flex-wrap gap-1 mt-1.5">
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
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Project Title *</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.title} onChange={e => set('title', e.target.value)} placeholder="e.g. E-Commerce Platform" />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Category</label>
            <select className="input-dark w-full px-4 py-2.5 rounded-xl text-sm appearance-none" value={formData.category} onChange={e => set('category', e.target.value)}>
              {['Full-Stack', 'Frontend', 'Backend', 'UI/UX', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Short Description *</label>
          <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.description} onChange={e => set('description', e.target.value)} placeholder="One-line project description" />
        </div>
        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Long Description</label>
          <textarea className="input-dark w-full px-4 py-2.5 rounded-xl text-sm resize-none" rows={3} value={formData.longDescription} onChange={e => set('longDescription', e.target.value)} placeholder="Detailed description for project detail page..." />
        </div>
        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Image URL (Cloudinary or direct)</label>
          <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.imageUrl} onChange={e => set('imageUrl', e.target.value)} placeholder="https://res.cloudinary.com/..." />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Live URL</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.liveUrl} onChange={e => set('liveUrl', e.target.value)} placeholder="https://your-project.com" />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">GitHub URL</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.githubUrl} onChange={e => set('githubUrl', e.target.value)} placeholder="https://github.com/..." />
          </div>
        </div>
        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Technologies (comma-separated)</label>
          <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={Array.isArray(formData.technologies) ? formData.technologies.join(', ') : formData.technologies} onChange={e => set('technologies', e.target.value.split(',').map(s => s.trim()).filter(Boolean))} placeholder="Django, Next.js, PostgreSQL" />
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <input type="checkbox" id="featured" checked={formData.featured} onChange={e => set('featured', e.target.checked)} className="w-4 h-4 rounded accent-purple-500" />
            <label htmlFor="featured" className="text-sm text-[var(--text-secondary)]">Featured project</label>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-xs text-[var(--text-secondary)] font-mono">Order:</label>
            <input type="number" className="input-dark w-16 px-3 py-2 rounded-lg text-sm" value={formData.order} onChange={e => set('order', Number(e.target.value))} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <CrudPanel
      title="Projects"
      apiBase="/api/projects"
      items={items}
      onRefresh={fetchItems}
      renderCard={renderCard}
      renderForm={renderForm}
      defaultForm={DEFAULT_FORM}
      getItemLabel={item => item.title}
    />
  );
}
