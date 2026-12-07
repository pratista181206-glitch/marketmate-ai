import React from 'react';
import {
  Sparkles,
  Tag,
  TrendingUp,
  Users,
  DollarSign,
  Eye,
  Megaphone,
  ArrowUpRight,
  Coffee,
  Clock,
} from 'lucide-react';

export default function DashboardOverview({
  business,
  products,
  segments,
  campaigns,
  offers,
  analytics,
  savedCaptions,
  onNavigate,
  onLaunchCaptionFromItem,
}) {
  const activeOffers = offers.filter((o) => o.status === 'Active');
  const activeCampaigns = campaigns.filter((c) => c.status === 'Active');
  const totalCustomers = segments.reduce((sum, s) => sum + s.count, 0);
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div className="stack-lg">
      {/* Hero Banner */}
      <section className="hero-banner">
        <div>
          <div className="hero-eyebrow">
            <Sparkles size={13} />
            <span>AI Marketing Co-Pilot</span>
          </div>
          <h2 className="hero-title">Welcome back, {business.name}!</h2>
          <p className="hero-text">
            {business.tagline} You currently have <strong>{activeCampaigns.length} active campaigns</strong> and{' '}
            <strong>{activeOffers.length} live offers</strong> reaching{' '}
            <strong>{totalCustomers} segmented customers</strong>.
          </p>
        </div>

        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => onNavigate('content')}>
            <Sparkles size={16} />
            <span>Generate AI Caption</span>
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => onNavigate('offers')}
            style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.24)' }}
          >
            <Tag size={16} />
            <span>New Offer</span>
          </button>
        </div>
      </section>

      {/* KPI Row */}
      <section className="grid-4">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Total Social Reach</span>
            <div className="kpi-icon amber">
              <Eye size={18} />
            </div>
          </div>
          <div className="kpi-value">{analytics.kpis.reach.toLocaleString()}</div>
          <div className="kpi-trend up">
            <TrendingUp size={14} />
            <span>{analytics.kpis.reachChange} vs last week</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Avg Engagement Rate</span>
            <div className="kpi-icon ai">
              <Sparkles size={18} />
            </div>
          </div>
          <div className="kpi-value">{analytics.kpis.engagementRate}</div>
          <div className="kpi-trend up">
            <TrendingUp size={14} />
            <span>{analytics.kpis.engagementChange} above local avg</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Offer Redemptions</span>
            <div className="kpi-icon warm">
              <Tag size={18} />
            </div>
          </div>
          <div className="kpi-value">{analytics.kpis.redemptions}</div>
          <div className="kpi-trend up">
            <TrendingUp size={14} />
            <span>{analytics.kpis.redemptionsChange} this month</span>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Est. Revenue Lift</span>
            <div className="kpi-icon green">
              <DollarSign size={18} />
            </div>
          </div>
          <div className="kpi-value">${analytics.kpis.revenueLift.toLocaleString()}</div>
          <div className="kpi-trend up">
            <TrendingUp size={14} />
            <span>{analytics.kpis.revenueChange} attributed</span>
          </div>
        </div>
      </section>

      {/* Main Split Grid */}
      <section className="grid-sidebar-split">
        {/* Active Campaigns & Smart Actions */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Smart Campaign Priorities</h3>
              <p className="card-desc">Tailored initiatives ready to drive store traffic today.</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('campaigns')}>
              View All <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="stack-md">
            {campaigns.slice(0, 3).map((camp) => (
              <div key={camp.id} className="list-row" style={{ alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                    <strong style={{ fontSize: 14.5 }}>{camp.title}</strong>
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
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 6 }}>
                    {camp.summary}
                  </p>
                  <div style={{ display: 'flex', gap: 14, fontSize: 12, color: 'var(--text-muted)', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Users size={13} /> {camp.targetSegment}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      <Clock size={13} /> {camp.timing}
                    </span>
                  </div>
                </div>
                <span className="badge badge-amber">{camp.impact}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Catalog + Quick Promote */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Featured Menu & Services</h3>
              <p className="card-desc">Pick an item to promote with AI in one click.</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('profile')}>
              Manage <ArrowUpRight size={14} />
            </button>
          </div>

          <div className="stack-md">
            {featuredProducts.slice(0, 3).map((item) => (
              <div key={item.id} className="list-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <div className="kpi-icon amber" style={{ flexShrink: 0 }}>
                    <Coffee size={17} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                      {item.category} • ${item.price.toFixed(2)}
                    </div>
                  </div>
                </div>
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => onLaunchCaptionFromItem(item.id)}
                >
                  <Sparkles size={13} />
                  <span>Promote</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Row: Active Offers & Recent Captions */}
      <section className="grid-2">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Live Offers & Discounts</h3>
              <p className="card-desc">Track promo codes currently driving customer visits.</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('offers')}>
              Open Offers <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="stack-md">
            {offers.slice(0, 3).map((offer) => (
              <div key={offer.id} className="list-row">
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{offer.title}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    Code: <strong>{offer.code}</strong> • {offer.targetSegment}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`badge ${offer.status === 'Active' ? 'badge-green' : 'badge-warning'}`}>
                    {offer.discountLabel}
                  </span>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 4 }}>
                    {offer.redemptions} redemptions
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Recent AI Content</h3>
              <p className="card-desc">Your latest generated posts ready for publishing.</p>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => onNavigate('content')}>
              Create New <ArrowUpRight size={14} />
            </button>
          </div>
          {savedCaptions.length === 0 ? (
            <div style={{ padding: '20px 10px', textAlign: 'center', color: 'var(--text-secondary)' }}>
              <Megaphone size={24} style={{ marginBottom: 8, opacity: 0.6 }} />
              <p style={{ fontSize: 13.5 }}>No saved captions yet for {business.name}.</p>
              <button
                className="btn btn-ai btn-sm"
                style={{ marginTop: 10 }}
                onClick={() => onNavigate('content')}
              >
                Generate First Post
              </button>
            </div>
          ) : (
            <div className="stack-md">
              {savedCaptions.slice(0, 2).map((cap) => (
                <div key={cap.id} className="list-row" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                    <span className="badge badge-ai">{cap.platform}</span>
                    <span style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{cap.createdAt}</span>
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-primary)' }}>{cap.caption}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
