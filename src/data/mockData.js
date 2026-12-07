export const BUSINESS_TYPES = [
  'Café & Bakery',
  'Salon & Spa',
  'Retail Boutique',
  'Fitness Studio',
  'Restaurant & Bistro',
  'Local Services',
];

export const BRAND_VOICES = [
  'Warm & Cozy',
  'Playful & Witty',
  'Bold & Energetic',
  'Minimalist & Modern',
  'Luxury & Refined',
];

export const BUSINESS_PRESETS = {
  'coffee-corner': {
    id: 'coffee-corner',
    profile: {
      name: 'Coffee Corner',
      businessType: 'Café & Bakery',
      tagline: 'Small-batch espresso, flaky pastries & neighborhood warmth.',
      location: 'Downtown Maple Street, Seattle',
      brandVoice: 'Warm & Cozy',
      targetAudience: 'Morning commuters, remote workers, and weekend brunch lovers',
      primaryGoal: 'Increase afternoon foot traffic & repeat loyalty visits',
      openHours: 'Mon–Sun • 7:00 AM – 6:00 PM',
    },
    products: [
      {
        id: 'p1',
        name: 'Caramel Oat Latte',
        type: 'Product',
        category: 'Signature Drinks',
        price: 5.5,
        tag: 'Best Seller',
        description: 'Double-shot house espresso steamed with creamy oat milk and burnt caramel.',
        featured: true,
      },
      {
        id: 'p2',
        name: 'Cold Brew Tonic',
        type: 'Product',
        category: 'Seasonal',
        price: 5.0,
        tag: 'High Margin',
        description: '24-hour slow-steeped Ethiopian cold brew topped with botanical citrus tonic.',
        featured: true,
      },
      {
        id: 'p3',
        name: 'Artisan Butter Croissant',
        type: 'Product',
        category: 'Pastries',
        price: 3.75,
        tag: 'Fresh 7 AM',
        description: 'Hand-laminated French butter pastry baked golden every morning.',
        featured: false,
      },
      {
        id: 'p4',
        name: 'Morning Commuter Combo',
        type: 'Bundle',
        category: 'Combos',
        price: 8.0,
        tag: 'Bundle Deal',
        description: 'Any 12oz latte paired with a warm butter croissant or blueberry muffin.',
        featured: true,
      },
      {
        id: 'p5',
        name: 'Weekend Pour-Over Flight',
        type: 'Service',
        category: 'Experiences',
        price: 15.0,
        tag: 'Weekend Special',
        description: 'Guided tasting of 3 single-origin beans brewed tableside by our head barista.',
        featured: false,
      },
      {
        id: 'p6',
        name: 'Matcha Almond Iced Cloud',
        type: 'Product',
        category: 'Signature Drinks',
        price: 5.75,
        tag: 'Trending',
        description: 'Ceremonial-grade Uji matcha layered over almond milk and vanilla foam.',
        featured: false,
      },
    ],
    segments: [
      {
        id: 's1',
        name: 'Morning Commuters',
        criteria: 'Visits 7:00–9:30 AM • 3+ times/week',
        count: 184,
        avgSpend: 6.8,
        preferredChannel: 'WhatsApp & SMS',
        retention: 'High',
        tip: 'Promote fast pre-order combos and punch-card perks.',
      },
      {
        id: 's2',
        name: 'Remote Workers & Students',
        criteria: 'Visits 1:00–4:30 PM • 2hr+ stay',
        count: 96,
        avgSpend: 11.4,
        preferredChannel: 'Instagram',
        retention: 'Medium',
        tip: 'Offer afternoon refill bundles during quiet 2–5 PM hours.',
      },
      {
        id: 's3',
        name: 'Weekend Brunch Explorers',
        criteria: 'Sat–Sun visits • Group orders',
        count: 132,
        avgSpend: 18.5,
        preferredChannel: 'Instagram Reels',
        retention: 'Medium',
        tip: 'Spotlight seasonal flights & pastry boxes for sharing.',
      },
      {
        id: 's4',
        name: 'Lapsed Regulars (30+ Days)',
        criteria: 'No visit in last 30 days',
        count: 68,
        avgSpend: 9.2,
        preferredChannel: 'Email & Offers',
        retention: 'At Risk',
        tip: 'Send a personal 25% win-back treat before the weekend.',
      },
    ],
    campaigns: [
      {
        id: 'c1',
        title: 'Beat the 3 PM Slump',
        objective: 'Boost quiet afternoon sales',
        channel: 'Instagram + In-Store',
        targetSegment: 'Remote Workers & Students',
        timing: 'Mon–Thu • 2:00 PM – 5:00 PM',
        impact: '+22% afternoon orders',
        status: 'Active',
        summary: 'Pair any Cold Brew Tonic or Iced Matcha with a half-price pastry after 2 PM.',
      },
      {
        id: 'c2',
        title: 'Rainy Day Latte Hug',
        objective: 'Drive impulse walk-ins',
        channel: 'Instagram Stories & WhatsApp',
        targetSegment: 'Morning Commuters',
        timing: 'Weather-triggered mornings',
        impact: '+18% walk-in traffic',
        status: 'Active',
        summary: 'Flash story whenever it rains: show your umbrella for a free espresso upgrade.',
      },
      {
        id: 'c3',
        title: 'We Miss Your Mug Win-Back',
        objective: 'Reactivate dormant customers',
        channel: 'SMS & Email',
        targetSegment: 'Lapsed Regulars (30+ Days)',
        timing: 'Friday 10:00 AM',
        impact: '~28% win-back rate',
        status: 'Idea',
        summary: 'Personalized note with code MISSYOU25 valid for any drink + pastry.',
      },
      {
        id: 'c4',
        title: 'Sunday Pour-Over Tasting Club',
        objective: 'Increase weekend average ticket',
        channel: 'Facebook Events & Instagram',
        targetSegment: 'Weekend Brunch Explorers',
        timing: 'Sundays • 10:00 AM',
        impact: '+$420 weekend lift',
        status: 'Completed',
        summary: 'Limited 12-seat barista tasting showcasing new Ethiopian roast.',
      },
    ],
    offers: [
      {
        id: 'o1',
        title: 'Afternoon Pastry Pairing',
        code: 'SLUMP20',
        discountLabel: '20% OFF',
        type: 'percentage',
        targetSegment: 'Remote Workers & Students',
        linkedProduct: 'Cold Brew Tonic',
        validUntil: 'Dec 31, 2026',
        redemptions: 47,
        status: 'Active',
      },
      {
        id: 'o2',
        title: 'Morning Rush Combo',
        code: 'RISE8',
        discountLabel: '$8 BUNDLE',
        type: 'bundle',
        targetSegment: 'Morning Commuters',
        linkedProduct: 'Morning Commuter Combo',
        validUntil: 'Jan 15, 2027',
        redemptions: 89,
        status: 'Active',
      },
      {
        id: 'o3',
        title: 'Win-Back Welcome Treat',
        code: 'MISSYOU25',
        discountLabel: '25% OFF',
        type: 'percentage',
        targetSegment: 'Lapsed Regulars (30+ Days)',
        linkedProduct: 'Caramel Oat Latte',
        validUntil: 'Dec 20, 2026',
        redemptions: 19,
        status: 'Paused',
      },
    ],
    analytics: {
      kpis: {
        reach: 14820,
        reachChange: '+18.4%',
        engagementRate: '6.4%',
        engagementChange: '+1.2%',
        redemptions: 155,
        redemptionsChange: '+24%',
        revenueLift: 2480,
        revenueChange: '+19.8%',
      },
      weeklyTrend: [
        { day: 'Mon', reach: 1620, engagement: 95, redemptions: 16 },
        { day: 'Tue', reach: 1840, engagement: 112, redemptions: 19 },
        { day: 'Wed', reach: 2150, engagement: 148, redemptions: 24 },
        { day: 'Thu', reach: 2040, engagement: 136, redemptions: 22 },
        { day: 'Fri', reach: 2680, engagement: 182, redemptions: 31 },
        { day: 'Sat', reach: 2490, engagement: 170, redemptions: 25 },
        { day: 'Sun', reach: 2000, engagement: 134, redemptions: 18 },
      ],
      monthlyTrend: [
        { day: 'Wk 1', reach: 9400, engagement: 520, redemptions: 92 },
        { day: 'Wk 2', reach: 11200, engagement: 640, redemptions: 114 },
        { day: 'Wk 3', reach: 12950, engagement: 790, redemptions: 131 },
        { day: 'Wk 4', reach: 14820, engagement: 977, redemptions: 155 },
      ],
      channels: [
        { name: 'Instagram Reels & Stories', share: 44, conversions: 68, color: '#c26a26' },
        { name: 'WhatsApp Broadcast', share: 28, conversions: 49, color: '#059669' },
        { name: 'In-Store QR Coupons', share: 18, conversions: 26, color: '#4f46e5' },
        { name: 'Facebook Local', share: 10, conversions: 12, color: '#d97706' },
      ],
      topContent: [
        {
          title: 'Caramel Oat Latte Morning Pour Reel',
          platform: 'Instagram',
          clicks: 412,
          redemptions: 38,
          roi: '4.6x',
        },
        {
          title: 'Afternoon Cold Brew + Croissant Alert',
          platform: 'WhatsApp',
          clicks: 295,
          redemptions: 47,
          roi: '5.2x',
        },
        {
          title: 'Sunday Pour-Over Tasting Invite',
          platform: 'Facebook',
          clicks: 174,
          redemptions: 19,
          roi: '3.1x',
        },
      ],
    },
    savedCaptions: [
      {
        id: 'cap1',
        platform: 'Instagram',
        tone: 'Warm & Cozy',
        product: 'Caramel Oat Latte',
        caption:
          'Golden hour in a cup. Stop by Coffee Corner before 9:30 AM for our velvety Caramel Oat Latte and a warm croissant straight from the oven.',
        hashtags: ['#CoffeeCorner', '#MorningRitual', '#OatLatte', '#LocalCafe'],
        createdAt: 'Today, 8:15 AM',
      },
    ],
  },

  'glow-studio': {
    id: 'glow-studio',
    profile: {
      name: 'Glow Studio',
      businessType: 'Salon & Spa',
      tagline: 'Botanical skincare, modern styling & calm self-care rituals.',
      location: 'Uptown Oak Avenue, Austin',
      brandVoice: 'Luxury & Refined',
      targetAudience: 'Busy professionals, bridal parties, and skincare enthusiasts',
      primaryGoal: 'Fill mid-week appointment slots & increase service add-ons',
      openHours: 'Tue–Sun • 9:00 AM – 7:00 PM',
    },
    products: [
      {
        id: 'gp1',
        name: 'Signature Botanical Facial',
        type: 'Service',
        category: 'Skincare',
        price: 85.0,
        tag: 'Best Seller',
        description: '60-minute hydrating facial with rosehip serum and lymphatic massage.',
        featured: true,
      },
      {
        id: 'gp2',
        name: 'Express Blowout & Gloss',
        type: 'Service',
        category: 'Hair Styling',
        price: 55.0,
        tag: 'Mid-Week Hit',
        description: '40-minute shine treatment and bouncy blowout ready for any event.',
        featured: true,
      },
      {
        id: 'gp3',
        name: 'Vitamin C Glow Elixir',
        type: 'Product',
        category: 'Retail Shelf',
        price: 42.0,
        tag: 'High Margin',
        description: 'Take-home brightening serum formulated for daily radiance.',
        featured: false,
      },
    ],
    segments: [
      {
        id: 'gs1',
        name: 'Monthly Facial Regulars',
        criteria: 'Visits every 4–6 weeks',
        count: 112,
        avgSpend: 92.0,
        preferredChannel: 'Instagram & SMS',
        retention: 'High',
        tip: 'Bundle retail serums at 15% off during checkout.',
      },
      {
        id: 'gs2',
        name: 'Mid-Week Quiet Slot Guests',
        criteria: 'Tue–Wed 11 AM–3 PM flexible schedule',
        count: 64,
        avgSpend: 68.0,
        preferredChannel: 'WhatsApp',
        retention: 'Medium',
        tip: 'Send Tuesday morning flash openings for express blowouts.',
      },
      {
        id: 'gs3',
        name: '90-Day Inactive Clients',
        criteria: 'No booking in 90+ days',
        count: 49,
        avgSpend: 78.0,
        preferredChannel: 'Email',
        retention: 'At Risk',
        tip: 'Offer complimentary scalp massage with next facial booking.',
      },
    ],
    campaigns: [
      {
        id: 'gc1',
        title: 'Tuesday Serenity Flash',
        objective: 'Fill open Tuesday afternoon chairs',
        channel: 'Instagram Stories + SMS',
        targetSegment: 'Mid-Week Quiet Slot Guests',
        timing: 'Tuesdays • 10:00 AM',
        impact: '+31% mid-week bookings',
        status: 'Active',
        summary: '15% off Express Blowout & Gloss for same-day afternoon appointments.',
      },
      {
        id: 'gc2',
        title: 'Glow & Take Home',
        objective: 'Boost retail shelf attach rate',
        channel: 'In-Studio + Instagram',
        targetSegment: 'Monthly Facial Regulars',
        timing: 'All month',
        impact: '+24% retail revenue',
        status: 'Idea',
        summary: 'Complimentary mini cleanser with every Vitamin C Glow Elixir.',
      },
    ],
    offers: [
      {
        id: 'go1',
        title: 'Mid-Week Blowout Perks',
        code: 'GLOW15',
        discountLabel: '15% OFF',
        type: 'percentage',
        targetSegment: 'Mid-Week Quiet Slot Guests',
        linkedProduct: 'Express Blowout & Gloss',
        validUntil: 'Dec 31, 2026',
        redemptions: 34,
        status: 'Active',
      },
    ],
    analytics: {
      kpis: {
        reach: 11240,
        reachChange: '+14.2%',
        engagementRate: '5.8%',
        engagementChange: '+0.9%',
        redemptions: 78,
        redemptionsChange: '+19%',
        revenueLift: 3120,
        revenueChange: '+22.1%',
      },
      weeklyTrend: [
        { day: 'Mon', reach: 1100, engagement: 64, redemptions: 7 },
        { day: 'Tue', reach: 1650, engagement: 98, redemptions: 14 },
        { day: 'Wed', reach: 1780, engagement: 109, redemptions: 15 },
        { day: 'Thu', reach: 1620, engagement: 95, redemptions: 11 },
        { day: 'Fri', reach: 2050, engagement: 124, redemptions: 14 },
        { day: 'Sat', reach: 1940, engagement: 116, redemptions: 11 },
        { day: 'Sun', reach: 1100, engagement: 62, redemptions: 6 },
      ],
      monthlyTrend: [
        { day: 'Wk 1', reach: 7800, engagement: 410, redemptions: 48 },
        { day: 'Wk 2', reach: 8900, engagement: 485, redemptions: 56 },
        { day: 'Wk 3', reach: 10100, engagement: 560, redemptions: 67 },
        { day: 'Wk 4', reach: 11240, engagement: 668, redemptions: 78 },
      ],
      channels: [
        { name: 'Instagram Reels & Stories', share: 52, conversions: 41, color: '#c26a26' },
        { name: 'SMS Reminders', share: 26, conversions: 21, color: '#059669' },
        { name: 'In-Studio Cards', share: 14, conversions: 10, color: '#4f46e5' },
        { name: 'Email Newsletter', share: 8, conversions: 6, color: '#d97706' },
      ],
      topContent: [
        {
          title: '60-Sec Botanical Facial Before & After',
          platform: 'Instagram',
          clicks: 380,
          redemptions: 27,
          roi: '5.4x',
        },
        {
          title: 'Tuesday Chair Opening Alert',
          platform: 'SMS',
          clicks: 192,
          redemptions: 18,
          roi: '4.1x',
        },
      ],
    },
    savedCaptions: [],
  },
};

export function generateSmartCaption({ business, product, offer, platform, tone, customNote }) {
  const bizName = business.name || 'Our Business';
  const itemName = product ? product.name : 'our newest favorites';
  const itemDesc = product ? product.description : business.tagline;
  const offerLine = offer
    ? `Use code ${offer.code} for ${offer.discountLabel} (valid until ${offer.validUntil})!`
    : `Stop by ${business.location.split(',')[0]} today and treat yourself.`;

  const toneOpeners = {
    'Warm & Cozy': `Slow down and savor the moment at ${bizName}.`,
    'Urgent / FOMO': `Heads up! Today's best treat at ${bizName} won't wait around.`,
    'Playful & Witty': `Plot twist: your day just got 10x better at ${bizName}.`,
    'Luxury & Refined': `Crafted with care for your finest daily ritual at ${bizName}.`,
  };

  const opener = toneOpeners[tone] || toneOpeners['Warm & Cozy'];
  const extra = customNote ? `\n\n${customNote.trim()}` : '';

  let body = '';
  let cta = 'Visit us today or tap the link in bio!';

  if (platform === 'X / Twitter') {
    body = `${opener} Spotlight on ${itemName}${product ? ` ($${product.price.toFixed(2)})` : ''}. ${offerLine}${extra}`;
    cta = 'Drop by before closing!';
  } else if (platform === 'WhatsApp Status') {
    body = `Hey neighbor! 👋 ${opener}\n\nToday's highlight: *${itemName}* — ${itemDesc}\n\n🎟️ ${offerLine}${extra}`;
    cta = 'Reply "RESERVE" to claim yours!';
  } else if (platform === 'Facebook') {
    body = `${opener}\n\nLooking for a reason to smile today? Meet our ${itemName}: ${itemDesc}\n\n✨ Special Perk: ${offerLine}${extra}\n\n📍 Find us at ${business.location} (${business.openHours}).`;
    cta = 'Tag a friend you want to bring along!';
  } else {
    body = `${opener}\n\n✨ Featured today: ${itemName}\n${itemDesc}\n\n🎁 ${offerLine}${extra}`;
    cta = 'Save this post & swing by today!';
  }

  const cleanTag = (str) => '#' + str.replace(/[^a-zA-Z0-9]/g, '');
  const hashtags = [
    cleanTag(bizName),
    cleanTag(business.businessType.split('&')[0]),
    product ? cleanTag(product.category) : '#SmallBusinessLove',
    '#ShopLocal',
    '#MarketMateAI',
  ];

  const visualIdea = product
    ? `Shoot a 6–8 second close-up vertical clip of ${product.name} in natural daylight, ending with a smile or subtle text overlay showing "${offer ? offer.code : bizName}".`
    : `Capture a welcoming behind-the-scenes morning clip of your team preparing ${bizName} for guests.`;

  return {
    caption: `${body}\n\n👉 ${cta}`,
    hashtags,
    cta,
    visualIdea,
  };
}
