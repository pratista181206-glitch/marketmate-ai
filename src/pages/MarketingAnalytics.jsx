import React, { useState } from 'react';
import { Eye, Sparkles, Tag, DollarSign, TrendingUp, Award } from 'lucide-react';

export default function MarketingAnalytics({ business, analytics }) {
  const [timeframe, setTimeframe] = useState('7D');
  const series = timeframe === '7D' ? analytics.weeklyTrend : analytics.monthlyTrend;

  // Compute SVG chart points cleanly
  const chartWidth = 640;
  const chartHeight = 220;
  const padX = 36;
  const padY = 24;
  const maxReach = Math.max(...series.map((d) => d.reach), 100);

  const points = series.map((d, idx) => {
    const x =
      series.length === 1
        ? chartWidth / 2
        : padX + (idx * (chartWidth - padX * 2)) / (series.length - 1);
    const y =
      chartHeight - padY - ((d.reach / maxReach) * (chartHeight - padY * 2));
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${chartHeight - padY} L ${points[0].x.toFixed(1)} ${chartHeight - padY} Z`
      : '';

  return (
    <div className="stack-lg">
      {/* Header + Timeframe Toggle */}
      <section className="card" style={{ padding: '16px 22px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h2 className="card-title">{business.name} — Performance Overview</h2>
            <p className="card-desc">
              Live attribution across social posts, customer segments, and promo redemptions.
            </p>
          </div>
          <div className="pill-group">
            <button
              className={`pill-btn ${timeframe === '7D' ? 'active' : ''}`}
              onClick={() => setTimeframe('7D')}
            >
              Last 7 Days
            </button>
            <button
              className={`pill-btn ${timeframe === '30D' ? 'active' : ''}`}
              onClick={() => setTimeframe('30D')}
            >
              Last 30 Days
            </button>
          </div>
        </div>
      </section>

      {/* KPI Summary */}
      <section className="grid-4">
        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Impressions & Reach</span>
            <div className="kpi-icon amber">
              <Eye size={18} />
            </div>
          </div>
          <div className="kpi-value">{analytics.kpis.reach.toLocaleString()}</div>
          <div className="kpi-trend up">
            <TrendingUp size={14} /> {analytics.kpis.reachChange} growth
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Engagement Rate</span>
            <div className="kpi-icon ai">
              <Sparkles size={18} />
            </div>
          </div>
          <div className="kpi-value">{analytics.kpis.engagementRate}</div>
          <div className="kpi-trend up">
            <TrendingUp size={14} /> {analytics.kpis.engagementChange} vs benchmark
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Coupon Redemptions</span>
            <div className="kpi-icon warm">
              <Tag size={18} />
            </div>
          </div>
          <div className="kpi-value">{analytics.kpis.redemptions}</div>
          <div className="kpi-trend up">
            <TrendingUp size={14} /> {analytics.kpis.redemptionsChange} redemption velocity
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Attributed Revenue</span>
            <div className="kpi-icon green">
              <DollarSign size={18} />
            </div>
          </div>
          <div className="kpi-value">${analytics.kpis.revenueLift.toLocaleString()}</div>
          <div className="kpi-trend up">
            <TrendingUp size={14} /> {analytics.kpis.revenueChange} net lift
          </div>
        </div>
      </section>

      {/* Charts Split */}
      <section className="grid-sidebar-split">
        {/* SVG Trend Chart */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Audience Reach Trend ({timeframe})</h3>
              <p className="card-desc">Daily/weekly visibility across connected channels.</p>
            </div>
            <span className="badge badge-green">Trending Up</span>
          </div>

          <div className="chart-container">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              style={{ width: '100%', height: 'auto', minWidth: 420 }}
              role="img"
              aria-label="Audience Reach Trend Chart"
            >
              <defs>
                <linearGradient id="reachGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c26a26" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#c26a26" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Subtle grid lines */}
              {[0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = chartHeight - padY - ratio * (chartHeight - padY * 2);
                return (
                  <line
                    key={ratio}
                    x1={padX}
                    y1={y}
                    x2={chartWidth - padX}
                    y2={y}
                    stroke="#ebe2d8"
                    strokeDasharray="4 4"
                  />
                );
              })}

              <path d={areaPath} fill="url(#reachGrad)" />
              <path d={linePath} fill="none" stroke="#c26a26" strokeWidth="3" strokeLinecap="round" />

              {points.map((p) => (
                <g key={p.day}>
                  <circle cx={p.x} cy={p.y} r="5" fill="#ffffff" stroke="#c26a26" strokeWidth="3" />
                  <text
                    x={p.x}
                    y={p.y - 11}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="#645850"
                  >
                    {p.reach.toLocaleString()}
                  </text>
                  <text
                    x={p.x}
                    y={chartHeight - 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="600"
                    fill="#8c7f76"
                  >
                    {p.day}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Channel Breakdown */}
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Channel Conversion Share</h3>
              <p className="card-desc">Which platforms drive actual store redemptions.</p>
            </div>
          </div>

          <div className="stack-md">
            {analytics.channels.map((ch) => (
              <div key={ch.name} className="bar-row">
                <div className="bar-row-head">
                  <span>{ch.name}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {ch.share}% ({ch.conversions} redemptions)
                  </span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${ch.share}%`, background: ch.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Content Table */}
      <section className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Top Performing Posts & Campaigns</h3>
            <p className="card-desc">Content that drove the highest click-to-redemption ROI.</p>
          </div>
          <span className="badge badge-ai">
            <Award size={13} /> Best ROI
          </span>
        </div>

        <div className="data-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Campaign / Post Title</th>
                <th>Channel</th>
                <th>Link Clicks</th>
                <th>Offer Redemptions</th>
                <th>Estimated ROI</th>
              </tr>
            </thead>
            <tbody>
              {analytics.topContent.map((row) => (
                <tr key={row.title}>
                  <td style={{ fontWeight: 700 }}>{row.title}</td>
                  <td>
                    <span className="badge badge-neutral">{row.platform}</span>
                  </td>
                  <td>{row.clicks}</td>
                  <td>{row.redemptions}</td>
                  <td>
                    <span className="badge badge-green">{row.roi}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
