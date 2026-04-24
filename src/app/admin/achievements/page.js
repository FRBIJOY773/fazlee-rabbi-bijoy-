'use client';
import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import CrudPanel from '@/components/admin/CrudPanel';
import { mockAchievements } from '@/lib/mockData';

const DEFAULT_FORM = {
  title: '',
  description: '',
  date: '',
  imageUrl: '',
  cloudinaryPublicId: '',
  category: 'Award',
  issuer: '',
  link: '',
  order: 0,
};

function ImageUploader({ value, onChange }) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(value || '');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'bijoy-portfolio/achievements');
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Upload failed');
      setPreview(data.data.url);
      onChange({ imageUrl: data.data.url, cloudinaryPublicId: data.data.publicId });
      toast.success('Image uploaded!');
    } catch (err) {
      toast.error(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Achievement Image (Cloudinary)</label>
      <div className="flex gap-3 items-center">
        <label className={`btn-outline px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${uploading ? 'opacity-50' : ''}`}>
          {uploading ? 'Uploading...' : '↑ Upload Image'}
          <input type="file" accept="image/*" className="hidden" onChange={handleFile} disabled={uploading} />
        </label>
        <span className="text-xs text-[var(--text-secondary)]">or paste URL below</span>
      </div>
      {preview && (
        <div className="relative w-32 h-24 rounded-xl overflow-hidden border border-[rgba(6,182,212,0.2)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="preview" className="w-full h-full object-cover" />
        </div>
      )}
      <input
        className="input-dark w-full px-4 py-2.5 rounded-xl text-sm"
        value={preview}
        onChange={e => { setPreview(e.target.value); onChange({ imageUrl: e.target.value, cloudinaryPublicId: '' }); }}
        placeholder="https://res.cloudinary.com/... or paste any image URL"
      />
    </div>
  );
}

export default function AdminAchievements() {
  const [items, setItems] = useState([]);

  const fetchItems = useCallback(() => {
    fetch('/api/achievements')
      .then(r => r.json())
      .then(d => setItems(d.success ? d.data : mockAchievements))
      .catch(() => setItems(mockAchievements));
  }, []);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const CATEGORY_ICONS = { Award: '🏆', Certification: '📜', Competition: '⚔', Publication: '📰', Other: '⭐' };

  const renderCard = (item) => (
    <div className="flex items-start gap-4">
      {item.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.imageUrl} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0 opacity-80" />
      )}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span>{CATEGORY_ICONS[item.category] || '⭐'}</span>
          <p className="font-semibold text-[var(--text-primary)] text-sm truncate">{item.title}</p>
          <span className="text-xs px-2 py-0.5 rounded-full bg-[rgba(6,182,212,0.08)] text-[var(--cyan)] flex-shrink-0">{item.category}</span>
        </div>
        {item.issuer && <p className="text-xs text-[var(--cyan)] mb-0.5">{item.issuer}</p>}
        <p className="text-xs text-[var(--text-secondary)] font-mono">{item.date}</p>
        {item.cloudinaryPublicId && (
          <p className="text-xs text-emerald-400 mt-1">☁ Cloudinary: {item.cloudinaryPublicId}</p>
        )}
      </div>
    </div>
  );

  const renderForm = (formData, setFormData) => {
    const set = (key, val) => setFormData(prev => ({ ...prev, [key]: val }));
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Title *</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Best Developer Award" />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Category</label>
            <select className="input-dark w-full px-4 py-2.5 rounded-xl text-sm appearance-none" value={formData.category} onChange={e => set('category', e.target.value)}>
              {['Award', 'Certification', 'Competition', 'Publication', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Issuer / Organization</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.issuer} onChange={e => set('issuer', e.target.value)} placeholder="e.g. Google, Coursera, IEEE" />
          </div>
          <div>
            <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Date *</label>
            <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.date} onChange={e => set('date', e.target.value)} placeholder="e.g. December 2023" />
          </div>
        </div>
        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Description *</label>
          <textarea className="input-dark w-full px-4 py-2.5 rounded-xl text-sm resize-none" rows={3} value={formData.description} onChange={e => set('description', e.target.value)} placeholder="Describe this achievement..." />
        </div>

        <ImageUploader
          value={formData.imageUrl}
          onChange={({ imageUrl, cloudinaryPublicId }) => {
            setFormData(prev => ({ ...prev, imageUrl, cloudinaryPublicId }));
          }}
        />

        <div>
          <label className="text-xs text-[var(--text-secondary)] mb-1.5 block font-mono">Certificate / External Link</label>
          <input className="input-dark w-full px-4 py-2.5 rounded-xl text-sm" value={formData.link} onChange={e => set('link', e.target.value)} placeholder="https://certificate-link.com" />
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-[var(--text-secondary)] font-mono">Display Order:</label>
          <input type="number" className="input-dark w-20 px-3 py-2 rounded-lg text-sm" value={formData.order} onChange={e => set('order', Number(e.target.value))} />
        </div>
      </div>
    );
  };

  return (
    <CrudPanel
      title="Achievements"
      apiBase="/api/achievements"
      items={items}
      onRefresh={fetchItems}
      renderCard={renderCard}
      renderForm={renderForm}
      defaultForm={DEFAULT_FORM}
      getItemLabel={item => item.title}
    />
  );
}
