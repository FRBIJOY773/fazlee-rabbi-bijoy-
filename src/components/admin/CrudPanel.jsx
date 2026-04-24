'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

/**
 * Generic CRUD panel.
 * Props:
 *  - title, apiBase, items, onRefresh
 *  - renderCard(item, onEdit, onDelete): renders a list card
 *  - renderForm(formData, setFormData, isEdit): renders form fields
 *  - defaultForm: initial form state
 *  - getItemLabel(item): returns string for display
 */
export default function CrudPanel({
  title,
  apiBase,
  items,
  onRefresh,
  renderCard,
  renderForm,
  defaultForm,
  getItemLabel,
}) {
  const [mode, setMode] = useState('list'); // 'list' | 'create' | 'edit'
  const [formData, setFormData] = useState(defaultForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const openCreate = () => {
    setFormData(defaultForm);
    setEditId(null);
    setMode('create');
  };

  const openEdit = (item) => {
    setFormData({ ...defaultForm, ...item });
    setEditId(item._id);
    setMode('edit');
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const isEdit = mode === 'edit' && editId;
      const url = isEdit ? `${apiBase}/${editId}` : apiBase;
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed');
      toast.success(isEdit ? 'Updated successfully!' : 'Created successfully!');
      setMode('list');
      onRefresh();
    } catch (e) {
      toast.error(e.message || 'Error saving.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${apiBase}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Failed');
      toast.success('Deleted successfully!');
      setDeleteTarget(null);
      onRefresh();
    } catch (e) {
      toast.error(e.message || 'Error deleting.');
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="section-tag mb-1">Admin Panel</p>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            Manage <span className="gradient-text">{title}</span>
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">{items.length} {title.toLowerCase()} total</p>
        </div>
        {mode === 'list' ? (
          <button onClick={openCreate} className="btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold">
            + Add New
          </button>
        ) : (
          <button onClick={() => setMode('list')} className="btn-outline px-5 py-2.5 rounded-xl text-sm font-semibold">
            ← Back to List
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {/* LIST VIEW */}
        {mode === 'list' && (
          <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {items.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center">
                <p className="text-[var(--text-secondary)] text-sm">No {title.toLowerCase()} yet. Add your first one!</p>
                <button onClick={openCreate} className="btn-primary mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold">
                  + Add {title.slice(0, -1)}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card rounded-2xl p-5 group hover:border-[rgba(6,182,212,0.3)] transition-all duration-200"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        {renderCard ? renderCard(item) : (
                          <p className="font-semibold text-[var(--text-primary)] text-sm truncate">
                            {getItemLabel ? getItemLabel(item) : item.title || item._id}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => openEdit(item)}
                          className="px-3 py-1.5 text-xs rounded-lg border border-[rgba(6,182,212,0.25)] text-[var(--cyan)] hover:bg-[rgba(6,182,212,0.08)] transition-colors font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => setDeleteTarget(item)}
                          className="px-3 py-1.5 text-xs rounded-lg border border-[rgba(244,63,94,0.25)] text-rose-400 hover:bg-rose-500/10 transition-colors font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* FORM VIEW */}
        {(mode === 'create' || mode === 'edit') && (
          <motion.div key="form" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="glass-card rounded-2xl p-7 space-y-5">
              <h2 className="text-sm font-bold text-[var(--text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
                {mode === 'edit' ? `Editing: ${getItemLabel ? getItemLabel(formData) : formData.title}` : `New ${title.slice(0, -1)}`}
              </h2>

              {renderForm(formData, setFormData, mode === 'edit')}

              <div className="flex gap-3 pt-2 border-t border-[rgba(6,182,212,0.1)]">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="btn-primary px-6 py-3 rounded-xl text-sm font-semibold disabled:opacity-50"
                >
                  {saving ? 'Saving...' : mode === 'edit' ? 'Update' : 'Create'}
                </button>
                <button
                  onClick={() => setMode('list')}
                  className="btn-outline px-6 py-3 rounded-xl text-sm font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirm Modal */}
      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-6"
            style={{ background: 'rgba(2,4,8,0.85)', backdropFilter: 'blur(8px)' }}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="glass-card rounded-2xl p-7 max-w-sm w-full border-rose-500/20"
            >
              <h3 className="font-bold text-sm mb-2 text-rose-400" style={{ fontFamily: 'var(--font-display)' }}>
                ⚠ Confirm Delete
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mb-6">
                Are you sure you want to delete <strong className="text-[var(--text-primary)]">&quot;{getItemLabel ? getItemLabel(deleteTarget) : deleteTarget.title}&quot;</strong>? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => handleDelete(deleteTarget._id)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-rose-500 hover:bg-rose-600 text-white transition-colors"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteTarget(null)}
                  className="flex-1 btn-outline py-2.5 rounded-xl text-sm font-semibold"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
