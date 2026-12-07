import React from 'react';
import { Menu, Sparkles, Store } from 'lucide-react';

const PAGE_META = {
  dashboard: {
    title: 'Dashboard Overview',
    subtitle: 'Your daily marketing pulse, quick actions, and live performance.',
  },
  profile: {
    title: 'Business Profile & Catalog',
    subtitle: 'Define your brand voice, store details, and featured products/services.',
  },
  content: {
    title: 'AI Content Generator',
    subtitle: 'Create platform-ready social captions, hashtags, and reel ideas in seconds.',
  },
  campaigns: {
    title: 'Campaign Planner',
    subtitle: 'Smart campaign ideas tailored to your business calendar and slow hours.',
  },
  segments: {
    title: 'Customer Segmentation',
    subtitle: 'Group customers by visit habits and target the right message to each group.',
  },
  offers: {
    title: 'Offers & Discounts',
    subtitle: 'Build trackable promo codes, bundles, and branded digital coupons.',
  },
  analytics: {
    title: 'Marketing Analytics',
    subtitle: 'Measure reach, engagement, coupon redemptions, and revenue lift.',
  },
};

export default function TopBar({
  activePage,
  activePresetId,
  onSwitchPreset,
  onOpenMenu,
  onQuickGenerate,
}) {
  const meta = PAGE_META[activePage] || PAGE_META.dashboard;

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="menu-toggle-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="topbar-title">{meta.title}</h1>
          <p className="topbar-subtitle">{meta.subtitle}</p>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="preset-switcher" title="Switch demo small business">
          <Store size={15} color="#c26a26" />
          <span>Demo Business:</span>
          <select
            value={activePresetId}
            onChange={(e) => onSwitchPreset(e.target.value)}
            aria-label="Select demo business"
          >
            <option value="coffee-corner">Coffee Corner (Café)</option>
            <option value="glow-studio">Glow Studio (Salon)</option>
          </select>
        </label>

        <button className="btn btn-ai btn-sm" onClick={onQuickGenerate}>
          <Sparkles size={15} />
          <span>Quick Caption</span>
        </button>
      </div>
    </header>
  );
}
