// Pricing catalog for every calculator type.
// Item shapes:
//   { type:'select', name, desc, options:[{label, price}] }   -> single-choice tier picker (first option is the default)
//   { type:'count',  name, desc, unitPrice, max }             -> quantity stepper (per-unit price)
//   { type:'toggle', name, desc, price }                      -> on/off add-on

export const CALCULATORS = [
  {
    id: 'web',
    name: 'Web Design',
    tagline: 'Landing pages, marketing sites & stores',
    items: [
      { type: 'select', name: 'Design fidelity', desc: 'Visual polish and custom layout', options: [
        { label: 'None', price: 0 },
        { label: 'Basic', price: 300 },
        { label: 'Standard', price: 650 },
        { label: 'Premium', price: 1200 },
      ]},
      { type: 'count', name: 'Pages', desc: 'Unique pages to design', unitPrice: 250, max: 25 },
      { type: 'select', name: 'Interactions & animation', desc: 'Micro-interactions and motion', options: [
        { label: 'None', price: 0 },
        { label: 'Basic', price: 200 },
        { label: 'Advanced', price: 500 },
        { label: 'Complex', price: 900 },
      ]},
      { type: 'select', name: 'CMS / integrations', desc: 'Dynamic content and third-party tools', options: [
        { label: 'None', price: 0 },
        { label: 'CMS', price: 400 },
        { label: 'CMS + forms', price: 700 },
        { label: 'Full integrations', price: 1200 },
      ]},
      { type: 'toggle', name: 'Responsive (mobile) build', desc: 'Optimized for phones and tablets', price: 400 },
      { type: 'toggle', name: 'SEO setup', desc: 'Meta, sitemap and speed tuning', price: 250 },
    ],
  },
  {
    id: 'app',
    name: 'Mobile App',
    tagline: 'iOS & Android applications',
    items: [
      { type: 'select', name: 'Platforms', desc: 'Which stores to ship to', options: [
        { label: 'None', price: 0 },
        { label: 'iOS', price: 4000 },
        { label: 'Android', price: 4000 },
        { label: 'Both', price: 6500 },
      ]},
      { type: 'count', name: 'Screens', desc: 'App screens to design and build', unitPrice: 350, max: 40 },
      { type: 'select', name: 'UI complexity', desc: 'Custom components and animation', options: [
        { label: 'None', price: 0 },
        { label: 'Basic', price: 800 },
        { label: 'Standard', price: 1800 },
        { label: 'Premium', price: 3500 },
      ]},
      { type: 'toggle', name: 'User accounts & auth', desc: 'Login, signup and profiles', price: 1500 },
      { type: 'toggle', name: 'Push notifications', desc: 'Real-time alerts and messaging', price: 700 },
      { type: 'toggle', name: 'Payments', desc: 'In-app purchases or subscriptions', price: 2000 },
      { type: 'toggle', name: 'Store submission', desc: 'App Store / Play Store setup', price: 600 },
    ],
  },
  {
    id: 'brand',
    name: 'Logo & Branding',
    tagline: 'Identity, logo and brand assets',
    items: [
      { type: 'count', name: 'Logo concepts', desc: 'Distinct directions to explore', unitPrice: 250, max: 8 },
      { type: 'select', name: 'Logo style', desc: 'Level of craft and exploration', options: [
        { label: 'None', price: 0 },
        { label: 'Standard', price: 300 },
        { label: 'Premium', price: 700 },
        { label: 'Signature', price: 1500 },
      ]},
      { type: 'toggle', name: 'Brand guidelines', desc: 'Colors, type and usage rules', price: 600 },
      { type: 'toggle', name: 'Business cards', desc: 'Print-ready card design', price: 250 },
      { type: 'toggle', name: 'Social media kit', desc: 'Avatars, banners and templates', price: 350 },
      { type: 'toggle', name: 'Stationery', desc: 'Letterhead and email signature', price: 300 },
    ],
  },
  {
    id: 'seo',
    name: 'SEO & Marketing',
    tagline: 'Search visibility and campaigns',
    items: [
      { type: 'select', name: 'Plan tier', desc: 'Monthly service level', options: [
        { label: 'None', price: 0 },
        { label: 'Starter', price: 500 },
        { label: 'Growth', price: 1200 },
        { label: 'Scale', price: 2500 },
      ]},
      { type: 'count', name: 'Target keywords', desc: 'Keywords to optimize for', unitPrice: 40, max: 50 },
      { type: 'toggle', name: 'On-page optimization', desc: 'Titles, meta and content fixes', price: 600 },
      { type: 'toggle', name: 'Content strategy', desc: 'Editorial calendar and briefs', price: 800 },
      { type: 'toggle', name: 'PPC campaign setup', desc: 'Google / Meta ads build', price: 900 },
      { type: 'toggle', name: 'Monthly reporting', desc: 'Performance dashboards', price: 300 },
    ],
  },
  {
    id: 'content',
    name: 'Content Writing',
    tagline: 'Copy, articles and storytelling',
    items: [
      { type: 'count', name: 'Blog posts', desc: 'Long-form articles', unitPrice: 150, max: 30 },
      { type: 'count', name: 'Web copy pages', desc: 'Home, about, service pages', unitPrice: 200, max: 20 },
      { type: 'count', name: 'Product descriptions', desc: 'E-commerce product copy', unitPrice: 25, max: 100 },
      { type: 'toggle', name: 'Email campaigns', desc: 'Newsletter and drip sequences', price: 500 },
      { type: 'toggle', name: 'White paper / ebook', desc: 'In-depth research piece', price: 1500 },
      { type: 'select', name: 'Turnaround', desc: 'Delivery speed', options: [
        { label: 'None', price: 0 },
        { label: 'Standard', price: 0 },
        { label: 'Expedited', price: 200 },
      ]},
    ],
  },
  {
    id: 'video',
    name: 'Video Production',
    tagline: 'Edits, motion and ads',
    items: [
      { type: 'count', name: 'Short-form videos', desc: 'Reels / Shorts / TikToks', unitPrice: 300, max: 20 },
      { type: 'select', name: 'Edit complexity', desc: 'Cuts, effects and polish', options: [
        { label: 'None', price: 0 },
        { label: 'Basic', price: 250 },
        { label: 'Advanced', price: 600 },
        { label: 'Cinematic', price: 1200 },
      ]},
      { type: 'toggle', name: 'Motion graphics', desc: 'Titles, lower thirds and logos', price: 400 },
      { type: 'toggle', name: 'Voiceover', desc: 'Professional narration', price: 350 },
      { type: 'toggle', name: 'Subtitles & captions', desc: 'Burned-in or SRT files', price: 150 },
      { type: 'toggle', name: 'Scriptwriting', desc: 'Concept and script development', price: 450 },
    ],
  },
  {
    id: 'ecom',
    name: 'E-commerce',
    tagline: 'Storefronts and online sales',
    items: [
      { type: 'select', name: 'Store platform', desc: 'Shopify, WooCommerce or custom', options: [
        { label: 'None', price: 0 },
        { label: 'Shopify', price: 1200 },
        { label: 'WooCommerce', price: 1000 },
        { label: 'Custom store', price: 4000 },
      ]},
      { type: 'count', name: 'Products to set up', desc: 'Listings, photos and variants', unitPrice: 30, max: 200 },
      { type: 'toggle', name: 'Payment gateway', desc: 'Cards, wallets and checkout', price: 500 },
      { type: 'toggle', name: 'Shipping setup', desc: 'Rates, zones and carriers', price: 350 },
      { type: 'toggle', name: 'Inventory & tax', desc: 'Stock sync and tax rules', price: 450 },
      { type: 'toggle', name: 'Cart customization', desc: 'Upsells, coupons and design', price: 700 },
    ],
  },
  {
    id: 'maintenance',
    name: 'Maintenance',
    tagline: 'Ongoing support and updates',
    items: [
      { type: 'select', name: 'Support plan', desc: 'Monthly service level', options: [
        { label: 'None', price: 0 },
        { label: 'Basic', price: 100 },
        { label: 'Standard', price: 300 },
        { label: 'Priority', price: 700 },
      ]},
      { type: 'count', name: 'Support hours', desc: 'Included hours per month', unitPrice: 50, max: 40 },
      { type: 'toggle', name: 'Content updates', desc: 'Monthly text and image changes', price: 250 },
      { type: 'toggle', name: 'Security monitoring', desc: 'Scans and patching', price: 200 },
      { type: 'toggle', name: 'Daily backups', desc: 'Automated offsite backups', price: 150 },
      { type: 'toggle', name: 'Performance tuning', desc: 'Speed and uptime optimization', price: 300 },
    ],
  },
];
