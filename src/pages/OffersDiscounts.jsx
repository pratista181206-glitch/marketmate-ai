import React, { useState, useEffect } from 'react';
import { Tag, Gift, Sparkles, Plus, Copy, Check, TrendingUp } from 'lucide-react';

export default function OffersDiscounts({
  business,
  products,
  segments,
  offers,
  preselectedSegment,
  onAddOffer,
  onToggleOfferStatus,
  onSimulateRedemption,
  onPromoteOffer,
  onNotify,
}) {
  const [form, setForm] = useState({
    title: 'Weekend Loyalty Treat',
    code: 'CORNER15',
    discountLabel: '15% OFF',
    targetSegment: preselectedSegment || segments[0]?.name || 'All Customers',
    linkedProduct: products[0]?.name || 'Any Item',
    validUntil: 'Jan 31, 2027',
  });
  const [copiedCode, setCopiedCode] = useState(null);

  useEffect(() => {
    if (preselectedSegment) {
      setForm((prev) => ({ ...prev, targetSegment: preselectedSegment }));
    }
  }, [preselectedSegment]);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      targetSegment: preselectedSegment || segments[0]?.name || 'All Customers',
      linkedProduct: products[0]?.name || 'Any Item',
    }));
  }, [business.name, segments, products, preselectedSegment]);

  const handleCreateOffer = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.code.trim()) return;
    onAddOffer({
      id: `o-${Date.now()}`,
      title: form.title.trim(),
      code: form.code.trim().toUpperCase(),
      discountLabel: form.discountLabel.trim() || '15% OFF',
      type: 'percentage',
      targetSegment: form.targetSegment,
      linkedProduct: form.linkedProduct,
      validUntil: form.validUntil,
      redemptions: 0,
      status: 'Active',
    });
  };

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      onNotify(`Promo code ${code} copied!`);
      setTimeout(() => setCopiedCode(null), 1800);
    } catch {
      onNotify(`Promo code: ${code}`);
    }
  };

  return (
    <div className="stack-lg">
      {/* Builder + Live Branded Coupon Card */}
      <div className="grid-sidebar-split">
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Create Promotional Offer</h2>
              <p className="card-desc">
                Launch trackable promo codes or bundle deals for any customer segment.
              </p>
            </div>
            <span className="badge badge-amber">
              <Gift size={13} /> Promo Builder
            </span>
          </div>

          <form onSubmit={handleCreateOffer} className="form-grid">
            <div className="form-group">
              <label className="form-label">Offer Title</label>
              <input
                className="form-input"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Discount Badge</label>
              <input
                className="form-input"
                placeholder="e.g., 20% OFF, BOGO, $5 OFF"
                value={form.discountLabel}
                onChange={(e) => setForm({ ...form, discountLabel: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Promo Code</label>
              <input
                className="form-input"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Valid Until</label>
              <input
                className="form-input"
                value={form.validUntil}
                onChange={(e) => setForm({ ...form, validUntil: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Target Segment</label>
              <select
                className="form-select"
                value={form.targetSegment}
                onChange={(e) => setForm({ ...form, targetSegment: e.target.value })}
              >
                {segments.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Featured Product / Service</label>
              <select
                className="form-select"
                value={form.linkedProduct}
                onChange={(e) => setForm({ ...form, linkedProduct: e.target.value })}
              >
                {products.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 4 }}>
              <button type="submit" className="btn btn-primary">
                <Plus size={16} />
                <span>Launch Offer</span>
              </button>
            </div>
          </form>
        </section>

        {/* Live Coupon Preview */}
        <section className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h3 className="card-title">Live Digital Coupon Preview</h3>
            <p className="card-desc">How your offer looks when shared via Instagram or WhatsApp.</p>
          </div>

          <div className="coupon-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#fde68a' }}>
                {business.name} • VIP Offer
              </span>
              <span
                style={{
                  background: '#f59e0b',
                  color: '#1c1410',
                  fontSize: 12,
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: '999px',
                }}
              >
                {form.discountLabel || '15% OFF'}
              </span>
            </div>

            <h4 style={{ fontSize: 21, fontWeight: 800, marginBottom: 6 }}>{form.title || 'Special Offer'}</h4>
            <p style={{ fontSize: 13.5, color: '#e7ddd3', marginBottom: 18 }}>
              Enjoy on <strong>{form.linkedProduct}</strong> • Exclusively for{' '}
              <strong>{form.targetSegment}</strong>.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div className="coupon-code-box">
                <Tag size={14} />
                <span>{form.code || 'CODE'}</span>
              </div>
              <span style={{ fontSize: 12, color: '#d6ccc3' }}>Valid thru {form.validUntil}</span>
            </div>
          </div>

          <p style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
            Tip: After launching an offer, click <strong>Promote with AI</strong> below to auto-write a post featuring this code.
          </p>
        </section>
      </div>

      {/* Existing Offers List */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Active & Past Offers ({offers.length})</h3>
            <p className="card-desc">Simulate redemptions or pause/resume promotions anytime.</p>
          </div>
        </div>

        <div className="grid-3">
          {offers.map((offer) => (
            <article key={offer.id} className="product-card" style={{ gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <span className={`badge ${offer.status === 'Active' ? 'badge-green' : 'badge-warning'}`}>
                    {offer.status}
                  </span>
                  <h4 style={{ fontSize: 16, fontWeight: 800, marginTop: 8 }}>{offer.title}</h4>
                </div>
                <span className="badge badge-amber" style={{ fontSize: 13 }}>
                  {offer.discountLabel}
                </span>
              </div>

              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                <div>
                  Target: <strong>{offer.targetSegment}</strong>
                </div>
                <div>
                  Item: <strong>{offer.linkedProduct}</strong>
                </div>
                <div>Expires: {offer.validUntil}</div>
              </div>

              <div className="list-row" style={{ padding: '9px 12px', background: '#fff' }}>
                <span style={{ fontFamily: 'monospace', fontWeight: 800, fontSize: 14 }}>
                  {offer.code}
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => handleCopyCode(offer.code)}
                >
                  {copiedCode === offer.code ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedCode === offer.code ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5 }}>
                <span style={{ fontWeight: 700, color: 'var(--accent-success)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <TrendingUp size={14} /> {offer.redemptions} redemptions
                </span>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onSimulateRedemption(offer.id)}
                >
                  +1 Redeem
                </button>
              </div>

              <div style={{ display: 'flex', gap: 8, paddingTop: 8, borderTop: '1px solid var(--border-color)' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => onToggleOfferStatus(offer.id)}
                >
                  {offer.status === 'Active' ? 'Pause' : 'Activate'}
                </button>
                <button
                  type="button"
                  className="btn btn-ai btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => onPromoteOffer(offer.id)}
                >
                  <Sparkles size={13} />
                  <span>AI Post</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
