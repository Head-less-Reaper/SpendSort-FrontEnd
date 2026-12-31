import { useState, useEffect } from 'react';
import categoryService from '../../api/categoryService.js';
import { InteractiveHoverButton } from '../../components/ui/interactive-hover-button.jsx';
import { Trash2, Tag, Shield, Sparkles, X, AlertCircle } from 'lucide-react';

const PRESET_COLORS = [
  '#6366F1', '#10B981', '#F43F5E', '#F59E0B',
  '#0EA5E9', '#8B5CF6', '#EC4899', '#14B8A6',
  '#F97316', '#64748B'
];

const PRESET_ICONS = ['🍔', '🚗', '🛍️', '💡', '🎬', '💊', '✈️', '🎓', '💻', '🎁', '🏠', '☕', '🏋️', '📱'];

export const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [color, setColor] = useState(PRESET_COLORS[0]);
  const [icon, setIcon] = useState(PRESET_ICONS[0]);

  const loadCategories = async () => {
    try {
      setIsLoading(true);
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (err) {
      console.error('Failed to load categories:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setFormError('Category name is required.');
      return;
    }
    setFormError('');
    setIsSubmitting(true);
    try {
      await categoryService.create({ name: name.trim(), color, icon });
      setIsModalOpen(false);
      setName('');
      setColor(PRESET_COLORS[0]);
      setIcon(PRESET_ICONS[0]);
      await loadCategories();
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to create category.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, catName) => {
    if (!window.confirm(`Are you sure you want to delete category "${catName}"?`)) return;
    try {
      await categoryService.delete(id);
      setCategories((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || 'Cannot delete category (expenses may be attached).');
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '0.25rem' }}>
            Categories
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Organize and classify your income and expenses with system defaults and custom tags.
          </p>
        </div>
        <InteractiveHoverButton
          text="New Category"
          onClick={() => {
            setFormError('');
            setIsModalOpen(true);
          }}
        />
      </div>

      {/* Grid of Categories */}
      {isLoading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="skeleton" style={{ height: '110px' }} />
          ))}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {categories.map((cat) => (
            <div
              key={cat._id}
              className="card-glass"
              style={{
                padding: '1.25rem 1.5rem',
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderLeft: `4px solid ${cat.color || 'var(--primary)'}`,
                transition: 'all var(--transition-base)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: cat.color ? `${cat.color}22` : 'var(--primary-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.4rem',
                    flexShrink: 0,
                  }}
                >
                  {cat.icon || '📁'}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                    {cat.name}
                  </div>
                  {cat.isSystem ? (
                    <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>
                      <Shield size={12} /> System
                    </span>
                  ) : (
                    <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                      <Sparkles size={12} /> Custom
                    </span>
                  )}
                </div>
              </div>

              {!cat.isSystem && (
                <button
                  onClick={() => handleDelete(cat._id, cat.name)}
                  title="Delete category"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-tertiary)',
                    cursor: 'pointer',
                    padding: '0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    transition: 'color var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--expense)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-tertiary)')}
                >
                  <Trash2 size={17} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Create Category Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>Create Custom Category</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleCreate}>
              <div className="modal-body">
                {formError && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--expense-subtle)',
                      color: 'var(--expense-text)',
                      fontSize: '0.85rem',
                      marginBottom: '1rem',
                    }}
                  >
                    <AlertCircle size={16} />
                    <span>{formError}</span>
                  </div>
                )}

                {/* Name */}
                <div className="form-group">
                  <label className="form-label">Category Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Subscriptions, Coffee, Gym"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                {/* Emoji / Icon Selector */}
                <div className="form-group">
                  <label className="form-label">Select Icon / Emoji</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.65rem' }}>
                    {PRESET_ICONS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setIcon(emoji)}
                        style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: 'var(--radius-md)',
                          border: icon === emoji ? '2px solid var(--primary)' : '1px solid var(--border-subtle)',
                          background: icon === emoji ? 'var(--primary-subtle)' : 'var(--bg-surface-elevated)',
                          fontSize: '1.25rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Or type custom emoji / text..."
                    value={icon}
                    onChange={(e) => setIcon(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>

                {/* Color Swatches */}
                <div className="form-group">
                  <label className="form-label">Color Accent</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                    {PRESET_COLORS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setColor(hex)}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: hex,
                          border: color === hex ? '3px solid var(--foreground)' : '2px solid transparent',
                          cursor: 'pointer',
                          boxShadow: color === hex ? `0 0 10px ${hex}` : 'none',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <InteractiveHoverButton
                  type="button"
                  tone="neutral"
                  text="Cancel"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSubmitting}
                />
                <InteractiveHoverButton
                  type="submit"
                  text={isSubmitting ? 'Creating...' : 'Create Category'}
                  disabled={isSubmitting}
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
