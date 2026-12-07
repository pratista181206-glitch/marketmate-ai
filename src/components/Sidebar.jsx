import React from 'react';
import {
  LayoutDashboard,
  Store,
  Sparkles,
  Megaphone,
  Users,
  Tag,
  BarChart3,
  Coffee,
  X,
  Zap,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard, section: 'Workspace' },
  { id: 'profile', label: 'Business Profile', icon: Store, section: 'Workspace' },
  { id: 'content', label: 'AI Content Generator', icon: Sparkles, section: 'Marketing AI', badge: 'AI' },
  { id: 'campaigns', label: 'Campaign Planner', icon: Megaphone, section: 'Marketing AI' },
  { id: 'segments', label: 'Customer Segments', icon: Users, section: 'Growth' },
  { id: 'offers', label: 'Offers & Discounts', icon: Tag, section: 'Growth' },
  { id: 'analytics', label: 'Marketing Analytics', icon: BarChart3, section: 'Insights' },
];

export default function Sidebar({ activePage, onNavigate, business, isOpen, onClose }) {
  const sections = ['Workspace', 'Marketing AI', 'Growth', 'Insights'];

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <div className="brand-left">
            <div className="brand-logo">
              <Zap size={20} />
            </div>
            <div>
              <div className="brand-title">MarketMate AI</div>
              <div className="brand-subtitle">Smart Growth Assistant</div>
            </div>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-business-card">
          <div className="business-avatar">
            <Coffee size={17} />
          </div>
          <div style={{ minWidth: 0 }}>
            <div className="business-card-name">{business.name}</div>
            <div className="business-card-type">{business.businessType}</div>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {sections.map((sec) => (
            <React.Fragment key={sec}>
              <div className="nav-section-label">{sec}</div>
              {NAV_ITEMS.filter((item) => item.section === sec).map((item) => {
                const Icon = item.icon;
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    className={`nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => {
                      onNavigate(item.id);
                      onClose();
                    }}
                  >
                    <Icon size={17} />
                    <span>{item.label}</span>
                    {item.badge && <span className="nav-badge">{item.badge}</span>}
                  </button>
                );
              })}
            </React.Fragment>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="ai-status-pill">
            <span className="status-dot" />
            <span>Stage 1 Frontend • Demo Ready</span>
          </div>
        </div>
      </aside>
    </>
  );
}
