import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import DashboardOverview from './pages/DashboardOverview';
import BusinessProfile from './pages/BusinessProfile';
import AIContentGenerator from './pages/AIContentGenerator';
import CampaignPlanner from './pages/CampaignPlanner';
import CustomerSegmentation from './pages/CustomerSegmentation';
import OffersDiscounts from './pages/OffersDiscounts';
import MarketingAnalytics from './pages/MarketingAnalytics';
import { BUSINESS_PRESETS } from './data/mockData';

export default function App() {
  const [activePresetId, setActivePresetId] = useState('coffee-corner');
  const [workspaces, setWorkspaces] = useState(() => structuredClone(BUSINESS_PRESETS));
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Cross-page deep-link state for smooth workflows
  const [preselectedProductId, setPreselectedProductId] = useState('');
  const [preselectedOfferId, setPreselectedOfferId] = useState('');
  const [preselectedSegment, setPreselectedSegment] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  const current = workspaces[activePresetId];

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 2600);
  };

  const updateCurrentWorkspace = (updater) => {
    setWorkspaces((prev) => ({
      ...prev,
      [activePresetId]: updater(prev[activePresetId]),
    }));
  };

  const handleSwitchPreset = (presetId) => {
    setActivePresetId(presetId);
    setPreselectedProductId('');
    setPreselectedOfferId('');
    setPreselectedSegment('');
    showToast(`Switched workspace to ${workspaces[presetId].profile.name}`);
  };

  const handleUpdateBusiness = (updatedProfile) => {
    updateCurrentWorkspace((ws) => ({ ...ws, profile: updatedProfile }));
    showToast('Business profile saved!');
  };

  const handleAddProduct = (newProduct) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      products: [newProduct, ...ws.products],
    }));
    showToast(`Added "${newProduct.name}" to catalog`);
  };

  const handleToggleFeatured = (productId) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      products: ws.products.map((p) =>
        p.id === productId ? { ...p, featured: !p.featured } : p
      ),
    }));
  };

  const handleDeleteProduct = (productId) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      products: ws.products.filter((p) => p.id !== productId),
    }));
    showToast('Item removed from catalog');
  };

  const handleSaveCaption = (captionObj) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      savedCaptions: [captionObj, ...ws.savedCaptions],
      analytics: {
        ...ws.analytics,
        kpis: {
          ...ws.analytics.kpis,
          reach: ws.analytics.kpis.reach + 240,
        },
      },
    }));
    showToast('Saved caption to Content Library!');
  };

  const handleAddCampaign = (campaignObj) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      campaigns: [campaignObj, ...ws.campaigns],
    }));
    showToast(`Added campaign "${campaignObj.title}"`);
  };

  const handleUpdateCampaignStatus = (campaignId, nextStatus) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      campaigns: ws.campaigns.map((c) =>
        c.id === campaignId ? { ...c, status: nextStatus } : c
      ),
    }));
    showToast(`Campaign marked as ${nextStatus}`);
  };

  const handleAddSegment = (segmentObj) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      segments: [segmentObj, ...ws.segments],
    }));
    showToast(`Created segment "${segmentObj.name}"`);
  };

  const handleAddOffer = (offerObj) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      offers: [offerObj, ...ws.offers],
    }));
    showToast(`Launched offer "${offerObj.code}"`);
  };

  const handleToggleOfferStatus = (offerId) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      offers: ws.offers.map((o) =>
        o.id === offerId
          ? { ...o, status: o.status === 'Active' ? 'Paused' : 'Active' }
          : o
      ),
    }));
  };

  const handleSimulateRedemption = (offerId) => {
    updateCurrentWorkspace((ws) => ({
      ...ws,
      offers: ws.offers.map((o) =>
        o.id === offerId ? { ...o, redemptions: o.redemptions + 1 } : o
      ),
      analytics: {
        ...ws.analytics,
        kpis: {
          ...ws.analytics.kpis,
          redemptions: ws.analytics.kpis.redemptions + 1,
          revenueLift: ws.analytics.kpis.revenueLift + 12,
        },
      },
    }));
    showToast('Recorded +1 offer redemption (+$12 est. lift)');
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <DashboardOverview
            business={current.profile}
            products={current.products}
            segments={current.segments}
            campaigns={current.campaigns}
            offers={current.offers}
            analytics={current.analytics}
            savedCaptions={current.savedCaptions}
            onNavigate={setActivePage}
            onLaunchCaptionFromItem={(productId) => {
              setPreselectedProductId(productId);
              setActivePage('content');
            }}
          />
        );
      case 'profile':
        return (
          <BusinessProfile
            business={current.profile}
            products={current.products}
            onUpdateBusiness={handleUpdateBusiness}
            onAddProduct={handleAddProduct}
            onToggleFeatured={handleToggleFeatured}
            onDeleteProduct={handleDeleteProduct}
            onPromoteProduct={(productId) => {
              setPreselectedProductId(productId);
              setActivePage('content');
            }}
          />
        );
      case 'content':
        return (
          <AIContentGenerator
            business={current.profile}
            products={current.products}
            offers={current.offers}
            savedCaptions={current.savedCaptions}
            preselectedProductId={preselectedProductId}
            preselectedOfferId={preselectedOfferId}
            onSaveCaption={handleSaveCaption}
            onNotify={showToast}
          />
        );
      case 'campaigns':
        return (
          <CampaignPlanner
            business={current.profile}
            campaigns={current.campaigns}
            segments={current.segments}
            onAddCampaign={handleAddCampaign}
            onUpdateStatus={handleUpdateCampaignStatus}
            onGeneratePostForCampaign={() => setActivePage('content')}
          />
        );
      case 'segments':
        return (
          <CustomerSegmentation
            segments={current.segments}
            onAddSegment={handleAddSegment}
            onTargetWithOffer={(segmentName) => {
              setPreselectedSegment(segmentName);
              setActivePage('offers');
            }}
          />
        );
      case 'offers':
        return (
          <OffersDiscounts
            business={current.profile}
            products={current.products}
            segments={current.segments}
            offers={current.offers}
            preselectedSegment={preselectedSegment}
            onAddOffer={handleAddOffer}
            onToggleOfferStatus={handleToggleOfferStatus}
            onSimulateRedemption={handleSimulateRedemption}
            onPromoteOffer={(offerId) => {
              setPreselectedOfferId(offerId);
              setActivePage('content');
            }}
            onNotify={showToast}
          />
        );
      case 'analytics':
        return (
          <MarketingAnalytics
            business={current.profile}
            analytics={current.analytics}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        business={current.profile}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="main-area">
        <TopBar
          activePage={activePage}
          activePresetId={activePresetId}
          onSwitchPreset={handleSwitchPreset}
          onOpenMenu={() => setMobileMenuOpen(true)}
          onQuickGenerate={() => setActivePage('content')}
        />

        <main className="page-content">{renderPage()}</main>
      </div>

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircle2 size={17} color="#34d399" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
