import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, RefreshCw, Bookmark, Camera, Instagram, MessageCircle, Globe } from 'lucide-react';
import { generateSmartCaption } from '../data/mockData';

const PLATFORMS = ['Instagram', 'Facebook', 'X / Twitter', 'WhatsApp Status'];
const TONES = ['Warm & Cozy', 'Playful & Witty', 'Urgent / FOMO', 'Luxury & Refined'];

export default function AIContentGenerator({
  business,
  products,
  offers,
  savedCaptions,
  preselectedProductId,
  preselectedOfferId,
  onSaveCaption,
  onNotify,
}) {
  const [platform, setPlatform] = useState('Instagram');
  const [tone, setTone] = useState(business.brandVoice || 'Warm & Cozy');
  const [selectedProductId, setSelectedProductId] = useState(
    preselectedProductId || (products[0]?.id ?? '')
  );
  const [selectedOfferId, setSelectedOfferId] = useState(preselectedOfferId || '');
  const [customNote, setCustomNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProductId) setSelectedProductId(preselectedProductId);
  }, [preselectedProductId]);

  useEffect(() => {
    if (preselectedOfferId) setSelectedOfferId(preselectedOfferId);
  }, [preselectedOfferId]);

  useEffect(() => {
    setSelectedProductId(products[0]?.id ?? '');
    setSelectedOfferId('');
    setTone(business.brandVoice || 'Warm & Cozy');
  }, [business.name, products, business.brandVoice]);

  const currentProduct = products.find((p) => p.id === selectedProductId) || null;
  const currentOffer = offers.find((o) => o.id === selectedOfferId) || null;

  const [generated, setGenerated] = useState(() =>
    generateSmartCaption({
      business,
      product: currentProduct,
      offer: currentOffer,
      platform,
      tone,
      customNote,
    })
  );

  const handleGenerate = (e) => {
    if (e) e.preventDefault();
    const result = generateSmartCaption({
      business,
      product: currentProduct,
      offer: currentOffer,
      platform,
      tone,
      customNote,
    });
    setGenerated(result);
    setCopied(false);
    onNotify(`Generated fresh ${platform} post for ${business.name}`);
  };

  // Update preview whenever core dropdowns change for snappy UX
  useEffect(() => {
    setGenerated(
      generateSmartCaption({
        business,
        product: currentProduct,
        offer: currentOffer,
        platform,
        tone,
        customNote,
      })
    );
  }, [business, currentProduct, currentOffer, platform, tone, customNote]);

  const handleCopy = async () => {
    const fullText = `${generated.caption}\n\n${generated.hashtags.join(' ')}`;
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      onNotify('Caption & hashtags copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify('Ready to copy from the preview box!');
    }
  };

  const handleSave = () => {
    onSaveCaption({
      id: `cap-${Date.now()}`,
      platform,
      tone,
      product: currentProduct ? currentProduct.name : business.name,
      caption: generated.caption,
      hashtags: generated.hashtags,
      createdAt: 'Just now',
    });
  };

  const getPlatformIcon = (name) => {
    if (name === 'Instagram') return <Instagram size={14} />;
    if (name === 'WhatsApp Status') return <MessageCircle size={14} />;
    return <Globe size={14} />;
  };

  return (
    <div className="stack-lg">
      <div className="grid-sidebar-split">
        {/* Input Controls */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Configure AI Post</h2>
              <p className="card-desc">
                Tailored automatically to <strong>{business.name}</strong> ({business.businessType}).
              </p>
            </div>
            <span className="badge badge-ai">
              <Sparkles size={13} /> Smart Draft
            </span>
          </div>

          <form onSubmit={handleGenerate} className="stack-md">
            <div className="form-group">
              <label className="form-label">Target Platform</label>
              <div className="pill-group">
                {PLATFORMS.map((p) => (
                  <button
                    type="button"
                    key={p}
                    className={`pill-btn ${platform === p ? 'active' : ''}`}
                    onClick={() => setPlatform(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Tone of Voice</label>
              <div className="pill-group">
                {TONES.map((t) => (
                  <button
                    type="button"
                    key={t}
                    className={`pill-btn ${tone === t ? 'active' : ''}`}
                    onClick={() => setTone(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Spotlight Product / Service</label>
                <select
                  className="form-select"
                  value={selectedProductId}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                >
                  <option value="">General Brand Post</option>
                  {products.map((prod) => (
                    <option key={prod.id} value={prod.id}>
                      {prod.name} (${prod.price.toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Attach Promo / Offer (Optional)</label>
                <select
                  className="form-select"
                  value={selectedOfferId}
                  onChange={(e) => setSelectedOfferId(e.target.value)}
                >
                  <option value="">No Promo Attached</option>
                  {offers.map((off) => (
                    <option key={off.id} value={off.id}>
                      {off.title} ({off.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Optional Context or Hook</label>
              <input
                className="form-input"
                placeholder="e.g., Rainy Friday morning, live acoustic music at 4 PM..."
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>
              <button type="submit" className="btn btn-ai" style={{ flex: 1 }}>
                <Sparkles size={16} />
                <span>Generate AI Caption</span>
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleGenerate}>
                <RefreshCw size={15} />
                <span>Refresh</span>
              </button>
            </div>
          </form>
        </section>

        {/* Live Output Preview */}
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Live Post Preview</h2>
              <p className="card-desc">Ready to copy, tweak, and publish.</p>
            </div>
            <span className="badge badge-amber">
              {getPlatformIcon(platform)} {platform}
            </span>
          </div>

          <div className="ai-output-box">
            <div className="caption-preview">{generated.caption}</div>

            <div>
              <div className="form-label" style={{ marginBottom: 6 }}>
                Recommended Hashtags
              </div>
              <div className="hashtag-list">
                {generated.hashtags.map((tag) => (
                  <span key={tag} className="hashtag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div
              style={{
                background: 'var(--bg-app)',
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              <Camera size={17} color="#c26a26" style={{ marginTop: 2, flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-primary)' }}>
                  Suggested Photo / Reel Shot
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                  {generated.visualIdea}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" onClick={handleCopy} style={{ flex: 1 }}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? 'Copied!' : 'Copy Post & Hashtags'}</span>
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleSave}>
                <Bookmark size={16} />
                <span>Save to History</span>
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Saved Library */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Saved Content Library ({savedCaptions.length})</h3>
            <p className="card-desc">Reuse high-performing captions across weeks.</p>
          </div>
        </div>

        {savedCaptions.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', fontSize: 13.5 }}>
            Click <strong>Save to History</strong> above to build your reusable content bank.
          </p>
        ) : (
          <div className="grid-2">
            {savedCaptions.map((cap) => (
              <div key={cap.id} className="product-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-ai">{cap.platform}</span>
                  <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{cap.createdAt}</span>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--accent-primary)' }}>
                  Spotlight: {cap.product} • {cap.tone}
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>
                  {cap.caption}
                </p>
                <div className="hashtag-list">
                  {cap.hashtags.map((h) => (
                    <span key={h} className="hashtag-chip">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
