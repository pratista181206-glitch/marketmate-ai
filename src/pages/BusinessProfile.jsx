import React, { useState } from 'react';
import { Store, Plus, Trash2, Star, Check, Sparkles } from 'lucide-react';
import { BRAND_VOICES, BUSINESS_TYPES } from '../data/mockData';

export default function BusinessProfile({
  business,
  products,
  onUpdateBusiness,
  onAddProduct,
  onToggleFeatured,
  onDeleteProduct,
  onPromoteProduct,
}) {
  const [form, setForm] = useState(business);
  const [newItem, setNewItem] = useState({
    name: '',
    type: 'Product',
    category: 'Signature',
    price: '',
    tag: 'New',
    description: '',
  });
  const [showAddForm, setShowAddForm] = useState(false);

  // Keep local form synced if user switches demo business preset from TopBar
  React.useEffect(() => {
    setForm(business);
  }, [business]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateBusiness(form);
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newItem.name.trim() || !newItem.price) return;
    onAddProduct({
      id: `p-${Date.now()}`,
      name: newItem.name.trim(),
      type: newItem.type,
      category: newItem.category.trim() || 'General',
      price: parseFloat(newItem.price) || 0,
      tag: newItem.tag.trim() || 'Featured',
      description: newItem.description.trim() || 'Freshly crafted customer favorite.',
      featured: true,
    });
    setNewItem({ name: '', type: 'Product', category: 'Signature', price: '', tag: 'New', description: '' });
    setShowAddForm(false);
  };

  return (
    <div className="stack-lg">
      {/* Business Identity Card */}
      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Business Profile & Brand Identity</h2>
            <p className="card-desc">
              MarketMate AI adapts all captions, campaigns, and offers based on your business type and voice.
            </p>
          </div>
          <span className="badge badge-amber">
            <Store size={13} />
            {form.businessType}
          </span>
        </div>

        <form onSubmit={handleSaveProfile} className="form-grid">
          <div className="form-group">
            <label className="form-label">Business Name</label>
            <input
              className="form-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Business Type (Multi-Industry Support)</label>
            <select
              className="form-select"
              value={form.businessType}
              onChange={(e) => setForm({ ...form, businessType: e.target.value })}
            >
              {BUSINESS_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group full">
            <label className="form-label">Tagline / Elevator Pitch</label>
            <input
              className="form-input"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Location / Neighborhood</label>
            <input
              className="form-input"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Operating Hours</label>
            <input
              className="form-input"
              value={form.openHours}
              onChange={(e) => setForm({ ...form, openHours: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Primary Target Audience</label>
            <input
              className="form-input"
              value={form.targetAudience}
              onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Main Marketing Goal</label>
            <input
              className="form-input"
              value={form.primaryGoal}
              onChange={(e) => setForm({ ...form, primaryGoal: e.target.value })}
            />
          </div>

          <div className="form-group full">
            <label className="form-label">Brand Voice & Personality</label>
            <div className="pill-group">
              {BRAND_VOICES.map((voice) => (
                <button
                  type="button"
                  key={voice}
                  className={`pill-btn ${form.brandVoice === voice ? 'active' : ''}`}
                  onClick={() => setForm({ ...form, brandVoice: voice })}
                >
                  {voice}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 4 }}>
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>Save Business Profile</span>
            </button>
          </div>
        </form>
      </section>

      {/* Products & Services Catalog */}
      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Products & Services Catalog ({products.length})</h2>
            <p className="card-desc">
              Add menu items, retail goods, or bookable services to feed the AI generator.
            </p>
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setShowAddForm((prev) => !prev)}
          >
            <Plus size={15} />
            <span>{showAddForm ? 'Close Form' : 'Add Product / Service'}</span>
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleCreateProduct}
            style={{
              background: 'var(--bg-app)',
              padding: 16,
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              marginBottom: 18,
            }}
          >
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Item Name</label>
                <input
                  className="form-input"
                  placeholder="e.g., Cinnamon Brioche Roll"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select
                  className="form-select"
                  value={newItem.type}
                  onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                >
                  <option value="Product">Product</option>
                  <option value="Service">Service</option>
                  <option value="Bundle">Bundle</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <input
                  className="form-input"
                  placeholder="e.g., Pastries, Signature Drinks"
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Price ($)</label>
                <input
                  type="number"
                  step="0.25"
                  min="0"
                  className="form-input"
                  placeholder="5.50"
                  value={newItem.price}
                  onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                  required
                />
              </div>
              <div className="form-group full">
                <label className="form-label">Short Description</label>
                <input
                  className="form-input"
                  placeholder="Describe ingredients, benefits, or why customers love it..."
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                />
              </div>
              <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Add to Catalog
                </button>
              </div>
            </div>
          </form>
        )}

        <div className="grid-3">
          {products.map((item) => (
            <div key={item.id} className="product-card">
              <div className="product-card-top">
                <div>
                  <span className="badge badge-neutral" style={{ marginBottom: 6 }}>
                    {item.type} • {item.category}
                  </span>
                  <h3 style={{ fontSize: 15, fontWeight: 700 }}>{item.name}</h3>
                </div>
                <span className="product-price">${item.price.toFixed(2)}</span>
              </div>

              <p style={{ fontSize: 13, color: 'var(--text-secondary)', flex: 1 }}>
                {item.description}
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: 10,
                  borderTop: '1px solid var(--border-color)',
                  gap: 8,
                }}
              >
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onToggleFeatured(item.id)}
                  title="Toggle Featured Star Item"
                  style={{ color: item.featured ? '#d97706' : 'var(--text-muted)' }}
                >
                  <Star size={14} fill={item.featured ? '#d97706' : 'none'} />
                  <span>{item.featured ? 'Featured' : 'Feature'}</span>
                </button>

                <div style={{ display: 'flex', gap: 4 }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onPromoteProduct(item.id)}
                  >
                    <Sparkles size={13} />
                    <span>Caption</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onDeleteProduct(item.id)}
                    aria-label={`Delete ${item.name}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
