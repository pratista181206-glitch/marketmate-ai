import React, { useState } from 'react';
import { Users, Search, Plus, Tag, Sparkles, DollarSign, ShieldAlert } from 'lucide-react';

export default function CustomerSegmentation({
  segments,
  onAddSegment,
  onTargetWithOffer,
}) {
  const [query, setQuery] = useState('');
  const [retentionFilter, setRetentionFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [newSeg, setNewSeg] = useState({
    name: '',
    criteria: '',
    count: '50',
    avgSpend: '10.00',
    preferredChannel: 'Instagram',
    retention: 'Medium',
    tip: '',
  });

  const totalCustomers = segments.reduce((sum, s) => sum + s.count, 0);
  const weightedSpend =
    totalCustomers > 0
      ? segments.reduce((sum, s) => sum + s.count * s.avgSpend, 0) / totalCustomers
      : 0;
  const atRiskCount = segments
    .filter((s) => s.retention === 'At Risk')
    .reduce((sum, s) => sum + s.count, 0);

  const filtered = segments.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.criteria.toLowerCase().includes(query.toLowerCase());
    const matchesRetention =
      retentionFilter === 'All' || s.retention === retentionFilter;
    return matchesSearch && matchesRetention;
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!newSeg.name.trim()) return;
    onAddSegment({
      id: `s-${Date.now()}`,
      name: newSeg.name.trim(),
      criteria: newSeg.criteria.trim() || 'Custom behavioral rule',
      count: parseInt(newSeg.count, 10) || 25,
      avgSpend: parseFloat(newSeg.avgSpend) || 10,
      preferredChannel: newSeg.preferredChannel,
      retention: newSeg.retention,
      tip: newSeg.tip.trim() || 'Send targeted welcome or bundle offers.',
    });
    setNewSeg({
      name: '',
      criteria: '',
      count: '50',
      avgSpend: '10.00',
      preferredChannel: 'Instagram',
      retention: 'Medium',
      tip: '',
    });
    setShowAdd(false);
  };

  return (
    <div className="stack-lg">
      {/* Segment KPIs */}
      <section className="grid-3">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Segmented Customers</span>
            <div className="kpi-icon amber">
              <Users size={18} />
            </div>
          </div>
          <div className="kpi-value">{totalCustomers}</div>
          <div className="kpi-trend neutral">Across {segments.length} smart groups</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Avg Basket Spend</span>
            <div className="kpi-icon green">
              <DollarSign size={18} />
            </div>
          </div>
          <div className="kpi-value">${weightedSpend.toFixed(2)}</div>
          <div className="kpi-trend up">Weighted across active segments</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Win-Back Opportunity</span>
            <div className="kpi-icon warm">
              <ShieldAlert size={18} />
            </div>
          </div>
          <div className="kpi-value">{atRiskCount} guests</div>
          <div className="kpi-trend neutral">Ready for re-engagement offers</div>
        </div>
      </section>

      {/* Toolbar */}
      <section className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', flex: 1 }}>
            <div style={{ position: 'relative', minWidth: 220, flex: '0 1 280px' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 11,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                className="form-input"
                style={{ paddingLeft: 34 }}
                placeholder="Search segments or habits..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="pill-group">
              {['All', 'High', 'Medium', 'At Risk'].map((status) => (
                <button
                  key={status}
                  className={`pill-btn ${retentionFilter === status ? 'active' : ''}`}
                  onClick={() => setRetentionFilter(status)}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <button className="btn btn-primary btn-sm" onClick={() => setShowAdd((p) => !p)}>
            <Plus size={15} />
            <span>{showAdd ? 'Close Form' : 'New Segment'}</span>
          </button>
        </div>

        {showAdd && (
          <form
            onSubmit={handleCreate}
            style={{
              marginTop: 18,
              padding: 16,
              background: 'var(--bg-app)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
            }}
          >
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Segment Name</label>
                <input
                  className="form-input"
                  placeholder="e.g., Sweet-Tooth Pastry Fans"
                  value={newSeg.name}
                  onChange={(e) => setNewSeg({ ...newSeg, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Behavior Criteria</label>
                <input
                  className="form-input"
                  placeholder="e.g., Orders pastries 2+ times/month"
                  value={newSeg.criteria}
                  onChange={(e) => setNewSeg({ ...newSeg, criteria: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Customer Count</label>
                <input
                  type="number"
                  className="form-input"
                  value={newSeg.count}
                  onChange={(e) => setNewSeg({ ...newSeg, count: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Avg Spend ($)</label>
                <input
                  type="number"
                  step="0.5"
                  className="form-input"
                  value={newSeg.avgSpend}
                  onChange={(e) => setNewSeg({ ...newSeg, avgSpend: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Preferred Channel</label>
                <input
                  className="form-input"
                  value={newSeg.preferredChannel}
                  onChange={(e) => setNewSeg({ ...newSeg, preferredChannel: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Retention Health</label>
                <select
                  className="form-select"
                  value={newSeg.retention}
                  onChange={(e) => setNewSeg({ ...newSeg, retention: e.target.value })}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="At Risk">At Risk</option>
                </select>
              </div>
              <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Save Segment
                </button>
              </div>
            </div>
          </form>
        )}
      </section>

      {/* Segment Cards */}
      <section className="grid-2">
        {filtered.map((seg) => (
          <article key={seg.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div>
                <h3 style={{ fontSize: 17, fontWeight: 800 }}>{seg.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                  {seg.criteria}
                </p>
              </div>
              <span
                className={`badge ${
                  seg.retention === 'High'
                    ? 'badge-green'
                    : seg.retention === 'At Risk'
                    ? 'badge-danger'
                    : 'badge-warning'
                }`}
              >
                {seg.retention} Retention
              </span>
            </div>

            <div className="grid-3" style={{ gap: 10 }}>
              <div className="list-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Customers</span>
                <strong style={{ fontSize: 16 }}>{seg.count}</strong>
              </div>
              <div className="list-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Avg Spend</span>
                <strong style={{ fontSize: 16 }}>${seg.avgSpend.toFixed(2)}</strong>
              </div>
              <div className="list-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 2 }}>
                <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Best Channel</span>
                <strong style={{ fontSize: 13.5 }}>{seg.preferredChannel}</strong>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 8,
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--accent-ai-soft)',
                color: '#3730a3',
                fontSize: 12.5,
              }}
            >
              <Sparkles size={15} style={{ marginTop: 2, flexShrink: 0 }} />
              <span>
                <strong>AI Recommendation:</strong> {seg.tip}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onTargetWithOffer(seg.name)}
              >
                <Tag size={14} />
                <span>Create Offer for Segment</span>
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
