import React, { useState } from 'react';
import { Megaphone, Sparkles, Plus, Calendar, Users, ArrowRight } from 'lucide-react';

export default function CampaignPlanner({
  business,
  campaigns,
  segments,
  onAddCampaign,
  onUpdateStatus,
  onGeneratePostForCampaign,
}) {
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState({
    title: '',
    objective: 'Increase foot traffic',
    channel: 'Instagram + WhatsApp',
    targetSegment: segments[0]?.name || 'All Customers',
    timing: 'Weekdays • 2:00 PM – 5:00 PM',
    summary: '',
  });

  const filtered =
    filter === 'All' ? campaigns : campaigns.filter((c) => c.status === filter);

  const handleSuggestAICampaign = () => {
    const firstSeg = segments[Math.floor(Math.random() * segments.length)];
    const ideas = [
      {
        title: `${business.name} Golden Hour Happy Hour`,
        objective: 'Boost slow afternoon revenue',
        channel: 'Instagram Stories + In-Store Sign',
        targetSegment: firstSeg?.name || 'Remote Workers & Students',
        timing: 'Tue–Thu • 3:00 PM – 5:00 PM',
        impact: '+20% afternoon orders',
        summary: `Highlight a signature pairing exclusively for guests visiting ${business.name} between 3 and 5 PM.`,
      },
      {
        title: 'Bring-a-Friend Weekend VIP',
        objective: 'Acquire new local customers',
        channel: 'WhatsApp + Instagram Reels',
        targetSegment: firstSeg?.name || 'Weekend Brunch Explorers',
        timing: 'Sat–Sun • 9:00 AM – 1:00 PM',
        impact: '+35 new referrals',
        summary: 'Reward regulars with a 2-for-1 treat when they bring a first-time visitor.',
      },
      {
        title: 'Neighborhood Loyalty Double-Stamp Day',
        objective: 'Increase repeat weekly visits',
        channel: 'SMS + Counter QR',
        targetSegment: firstSeg?.name || 'Morning Commuters',
        timing: 'Wednesdays • All Day',
        impact: '+26% repeat rate',
        summary: 'Turn mid-week Wednesday into a habit-forming double-points day for locals.',
      },
    ];
    const pick = ideas[campaigns.length % ideas.length];
    onAddCampaign({
      id: `c-${Date.now()}`,
      ...pick,
      status: 'Idea',
    });
  };

  const handleCreateCustom = (e) => {
    e.preventDefault();
    if (!draft.title.trim()) return;
    onAddCampaign({
      id: `c-${Date.now()}`,
      title: draft.title.trim(),
      objective: draft.objective,
      channel: draft.channel,
      targetSegment: draft.targetSegment,
      timing: draft.timing,
      impact: 'Est. +15% lift',
      status: 'Idea',
      summary: draft.summary.trim() || `Custom campaign for ${business.name}.`,
    });
    setDraft({
      title: '',
      objective: 'Increase foot traffic',
      channel: 'Instagram + WhatsApp',
      targetSegment: segments[0]?.name || 'All Customers',
      timing: 'Weekdays • 2:00 PM – 5:00 PM',
      summary: '',
    });
    setShowForm(false);
  };

  return (
    <div className="stack-lg">
      {/* Header Controls */}
      <section className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <div className="pill-group">
            {['All', 'Active', 'Idea', 'Completed'].map((tab) => (
              <button
                key={tab}
                className={`pill-btn ${filter === tab ? 'active' : ''}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-ai btn-sm" onClick={handleSuggestAICampaign}>
              <Sparkles size={15} />
              <span>AI Suggest Campaign</span>
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setShowForm((prev) => !prev)}
            >
              <Plus size={15} />
              <span>{showForm ? 'Close Form' : 'New Campaign'}</span>
            </button>
          </div>
        </div>

        {showForm && (
          <form
            onSubmit={handleCreateCustom}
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
                <label className="form-label">Campaign Title</label>
                <input
                  className="form-input"
                  placeholder="e.g., Cozy Friday Pastry Drop"
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Target Customer Segment</label>
                <select
                  className="form-select"
                  value={draft.targetSegment}
                  onChange={(e) => setDraft({ ...draft, targetSegment: e.target.value })}
                >
                  {segments.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Marketing Channel</label>
                <input
                  className="form-input"
                  value={draft.channel}
                  onChange={(e) => setDraft({ ...draft, channel: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Recommended Timing</label>
                <input
                  className="form-input"
                  value={draft.timing}
                  onChange={(e) => setDraft({ ...draft, timing: e.target.value })}
                />
              </div>
              <div className="form-group full">
                <label className="form-label">Campaign Plan Summary</label>
                <input
                  className="form-input"
                  placeholder="What is the hook or offer?"
                  value={draft.summary}
                  onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                />
              </div>
              <div className="form-group full" style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                <button type="submit" className="btn btn-primary btn-sm">
                  Save Campaign
                </button>
              </div>
            </div>
          </form>
        )}
      </section>

      {/* Campaign Cards Grid */}
      <section className="grid-2">
        {filtered.map((camp) => (
          <article key={camp.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <Megaphone size={16} color="#c26a26" />
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>
                    {camp.objective}
                  </span>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 800 }}>{camp.title}</h3>
              </div>

              <span
                className={`badge ${
                  camp.status === 'Active'
                    ? 'badge-green'
                    : camp.status === 'Idea'
                    ? 'badge-ai'
                    : 'badge-neutral'
                }`}
              >
                {camp.status}
              </span>
            </div>

            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', flex: 1 }}>
              {camp.summary}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 10,
                background: 'var(--bg-app)',
                padding: 12,
                borderRadius: 'var(--radius-sm)',
                fontSize: 12.5,
              }}
            >
              <div>
                <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Users size={12} /> Segment
                </div>
                <strong>{camp.targetSegment}</strong>
              </div>
              <div>
                <div style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Calendar size={12} /> Timing
                </div>
                <strong>{camp.timing}</strong>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: 10,
                borderTop: '1px solid var(--border-color)',
                gap: 10,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <select
                  className="form-select"
                  style={{ padding: '5px 10px', fontSize: 12.5, width: 'auto' }}
                  value={camp.status}
                  onChange={(e) => onUpdateStatus(camp.id, e.target.value)}
                  aria-label={`Status for ${camp.title}`}
                >
                  <option value="Idea">Idea</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                </select>
                <span className="badge badge-amber">{camp.impact}</span>
              </div>

              <button
                className="btn btn-secondary btn-sm"
                onClick={onGeneratePostForCampaign}
              >
                <span>Create Post</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
