/**
 * Single source of truth for the whole site: pages, spotlight search and the
 * AI assistant all read from here. Every fact comes from Robin's CV; edit here
 * and the site, search and assistant stay in sync.
 */

export const profile = {
  name: 'Robin Bisht',
  short: 'Robin',
  role: 'Product Manager',
  headline: 'Army veteran, founder and product builder.',
  location: 'Ahmedabad, India',
  coords: '23.02° N · 72.57° E',
  email: 'robinbisht98@gmail.com',
  phone: '+91 78957 61500',
  phoneRaw: '917895761500',
  linkedin: 'https://www.linkedin.com/in/robinbisht98/',
  resume: '/Robin_Bisht_CV.pdf',
  summary:
    'Army veteran, founder and product builder with 10+ years across fitness, wellness and technology. I have run 1,000+ customer consultations to find what users actually need, scaled a health brand from ₹1 lakh to ₹1 crore+ a year, and led a cross-functional team to launch an AI/ML warehouse platform now running in enterprise warehouses.',
  lookingFor: 'Product Manager / Associate PM roles in AI, agritech, consumer health and marketplace products.',
};

export const metrics = [
  { value: '1,000+', label: 'customer consultations', note: 'Fit By Veda' },
  { value: '₹1 Cr+', label: 'annual revenue, from ₹1 lakh', note: 'Fit By Veda' },
  { value: '5,000+', label: 'farmers onboarded', note: 'BharatGodam' },
  { value: '5', label: 'enterprise warehouses live', note: 'AI/ML WMS' },
];

export interface Decision {
  call: string;
  why: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  org: string;
  role: string;
  period: string;
  link?: string;
  oneLiner: string;
  tags: string[];
  accent: 'olive' | 'marigold';
  metrics: { value: string; label: string }[];
  problem: string;
  users: string[];
  discovery: string[];
  decisions: Decision[];
  shipped: string[];
  outcomes: string[];
  learned: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-warehouse-management',
    title: 'Teaching warehouses to see',
    org: 'BharatGodam Solutions LLP',
    role: 'CMO · Product & Growth',
    period: 'May 2025 – Feb 2026',
    link: 'https://www.bharatgodam.com',
    oneLiner: 'An AI/ML Warehouse Management System built from zero and deployed in 5 enterprise warehouses.',
    tags: ['AI product', '0 → 1', 'B2B', 'Computer vision'],
    accent: 'olive',
    metrics: [
      { value: '100,000+', label: 'warehouse images in training' },
      { value: '5', label: 'enterprise client deployments' },
      { value: '0 → 1', label: 'built from scratch' },
    ],
    problem:
      'Warehouse operators tracked stock and space by hand. Counts drifted, space sat unused and losses were found too late to act on.',
    users: ['Enterprise warehouse operators', 'Floor managers', 'Client operations teams'],
    discovery: [
      'Worked directly with founders, engineers and customers to map how goods actually move through a warehouse.',
      'Turned operator pain points into a scoped problem the model could solve: see what is on the floor, reliably.',
    ],
    decisions: [
      { call: 'Use computer vision (YOLOv5) instead of manual entry', why: 'Operators would not keep a manual system up to date; the system had to watch the floor itself.' },
      { call: 'Train on a large, real dataset of 100,000+ warehouse images', why: 'Accuracy in messy, real warehouses mattered more than a polished demo.' },
      { call: 'Prove it with enterprise clients first', why: 'A few deep deployments give real feedback and references before scaling.' },
    ],
    shipped: ['AI/ML-powered WMS with a YOLOv5 vision model', 'Deployment playbook for client warehouses'],
    outcomes: ['Live in 5 enterprise client warehouses', 'Became the technical core of the wider BharatGodam platform'],
    learned: 'With AI products the model is the easy part. Earning the operator’s trust on the floor is the real product work.',
  },
  {
    slug: 'warehouse-booking-platform',
    title: 'A booking platform for Bharat’s harvest',
    org: 'BharatGodam Solutions LLP',
    role: 'CMO · Product & Growth',
    period: 'May 2025 – Feb 2026',
    link: 'https://www.bharatgodam.com',
    oneLiner: 'A digital warehouse booking marketplace for farmers, FPOs, traders and warehouse operators.',
    tags: ['Marketplace', 'Agritech', 'GTM', 'Partnerships'],
    accent: 'marigold',
    metrics: [
      { value: '5,000+', label: 'farmers onboarded' },
      { value: '50+', label: 'traders' },
      { value: '10+', label: 'FPOs' },
    ],
    problem:
      'After harvest, farmers struggle to find and book storage, so produce is lost or sold too early at a poor price. Warehouses, meanwhile, sit partly empty.',
    users: ['Farmers', 'Farmer Producer Organisations (FPOs)', 'Traders', 'Warehouse operators'],
    discovery: [
      'Worked with every side of the market to find operational pain points in booking and storage.',
      'Found that storage alone was not enough: farmers also needed working capital while their crop waited for a better price.',
    ],
    decisions: [
      { call: 'Design for all four sides, not just farmers', why: 'A marketplace only works if supply (warehouses) and demand (farmers, FPOs, traders) both show up.' },
      { call: 'Partner with NBFCs for post-harvest loans', why: 'Credit against stored produce removes the pressure to sell early, and makes the platform stickier.' },
      { call: 'Back the product with ecosystem support', why: 'Grants and backing from IIT Hyderabad, IRMA and NABARD sped up development, validation and adoption.' },
    ],
    shipped: ['Digital warehouse booking platform', 'NBFC partnerships for hassle-free post-harvest loans', 'Go-to-market across farmers, FPOs and traders'],
    outcomes: [
      '5,000+ farmers, 50+ traders and 10+ FPOs onboarded',
      'Better space utilisation for warehouses and fewer post-harvest storage losses',
      'Startup grants and ecosystem support from IIT Hyderabad, IRMA and NABARD',
    ],
    learned: 'In rural markets, trust and money move adoption more than features do. The loan partnership did more than any screen.',
  },
  {
    slug: 'fit-by-veda',
    title: 'From ₹1 lakh to ₹1 crore, one conversation at a time',
    org: 'Kauzalyam Trna Wellness Pvt. Ltd. (Fit By Veda)',
    role: 'Co-Founder & CMO',
    period: 'July 2023 – April 2025',
    link: 'https://fitbyveda.com',
    oneLiner: 'A health and wellness brand built from scratch, end to end, and scaled 100×.',
    tags: ['D2C', 'Consumer health', 'Customer research', 'Growth'],
    accent: 'marigold',
    metrics: [
      { value: '₹1L → ₹1Cr+', label: 'annual revenue' },
      { value: '1,000+', label: 'customer consultations' },
      { value: '40% → 25%', label: 'COGS' },
      { value: '85%+', label: 'customer satisfaction' },
    ],
    problem:
      'Supplement buyers are flooded with claims and short on trust. A new brand had to earn that trust and stay profitable while doing it.',
    users: ['Fitness enthusiasts', 'Health-conscious first-time supplement buyers', 'Fitness influencers and coaches'],
    discovery: [
      'Ran 1,000+ one-to-one customer consultations to learn real goals, doubts and buying triggers.',
      'Used those conversations to validate product-market fit and drive product, positioning and customer experience decisions.',
    ],
    decisions: [
      { call: 'Own the whole product, from sourcing to website', why: 'Customer research, sourcing, packaging, vendors, website and GTM had to tell one consistent story.' },
      { call: 'Grow through 15+ fitness influencers on barter', why: 'Trusted voices beat paid reach in a low-trust category, and kept acquisition cost low.' },
      { call: 'Attack COGS early', why: 'Supplier negotiations, operations and inventory planning took COGS from ~40% to 25% without hurting quality.' },
    ],
    shipped: ['Product line, packaging and brand', 'D2C website and go-to-market', 'A 10+ person team across marketing, ops, support and supply chain'],
    outcomes: ['Revenue scaled from ₹1 lakh to ₹1 crore+ a year', '85%+ customer satisfaction and 40%+ retention', 'COGS cut from ~40% to 25%'],
    learned: 'A thousand conversations is the best roadmap tool I know. The customer had already written most of our product decisions.',
  },
  {
    slug: 'election-campaigns',
    title: 'Campaigns where the deadline is election day',
    org: 'Election Management & Image Building SP',
    role: 'Campaign Strategy & Marketing Associate',
    period: 'Jun 2022 – Jun 2023',
    oneLiner: 'Digital and on-ground campaigns for MPs, MLAs and political leaders.',
    tags: ['Stakeholders', 'Content strategy', 'Execution'],
    accent: 'olive',
    metrics: [
      { value: '+95%', label: 'campaign reach' },
      { value: '+70%', label: 'audience engagement' },
      { value: '6', label: 'winning campaigns' },
    ],
    problem: 'Political campaigns have a fixed, public deadline, many stakeholders and no second chance.',
    users: ['MPs, MLAs and political leaders', 'Voters across digital and on-ground channels'],
    discovery: ['Learned what each audience cared about and shaped targeted content for it.'],
    decisions: [
      { call: 'Targeted content over volume', why: 'Relevance to each audience grew reach and engagement far more than posting more.' },
      { call: 'Run digital and on-ground as one campaign', why: 'The message had to be consistent wherever a voter met it.' },
    ],
    shipped: ['End-to-end digital and on-ground election campaigns'],
    outcomes: ['Reach up 95% and engagement up 70%', 'Contributed to the wins of 1 Chairman, 3 MLAs and 2 MPs'],
    learned: 'Stakeholder management under a hard deadline is product management with the volume turned up.',
  },
];

export const journey = [
  { period: '2026 →', title: 'Product Manager', org: 'Open to roles', note: 'AI Product Management certified. Looking for the next product to own.' },
  { period: '2025 – 26', title: 'CMO · Product & Growth', org: 'BharatGodam Solutions LLP', note: 'AI warehouse system and a 4-sided agri marketplace.', slug: 'ai-warehouse-management' },
  { period: '2023 – 25', title: 'Co-Founder & CMO', org: 'Fit By Veda', note: 'Built a wellness brand from ₹1 lakh to ₹1 crore+.', slug: 'fit-by-veda' },
  { period: '2022 – 23', title: 'Campaign Strategy & Marketing', org: 'Election Management & Image Building SP', note: 'Campaigns for 1 Chairman, 3 MLAs and 2 MPs who won.', slug: 'election-campaigns' },
  { period: '2016 – 22', title: 'Soldier', org: 'Indian Army', note: '6 years, including 2 in counter-insurgency operations in Jammu & Kashmir. Played Football, Hockey and Volleyball for the Regiment and Training Centre.' },
];

export const principles = [
  { n: '01', title: 'Recon before you build', body: 'In the Army you never move without knowing the ground. In product, that is discovery: talk to users until the problem is obvious. I did it 1,000+ times at Fit By Veda.' },
  { n: '02', title: 'Commander’s intent, not a task list', body: 'Teams move faster when they know why, not just what. I write the outcome first and let engineers, designers and ops find the best path.' },
  { n: '03', title: 'Every side of the market', body: 'Farmers, FPOs, traders and warehouse owners all had to win for BharatGodam to work. I map every stakeholder before drawing a screen.' },
  { n: '04', title: 'Unit economics are product decisions', body: 'Cutting COGS from ~40% to 25% was a product call as much as a finance one. I keep margin, retention and satisfaction on the same dashboard.' },
  { n: '05', title: 'Ship, measure, adjust', body: 'Five enterprise deployments taught more than any roadmap. Get it into real hands early, then let the data and the floor guide the next move.' },
];

export const playbook = [
  { step: 'Discover', detail: 'User interviews, field visits, customer consultations, market research' },
  { step: 'Define', detail: 'Problem statement, users, success metrics, PRD' },
  { step: 'Decide', detail: 'Prioritise bets, roadmap, trade-offs with founders and engineering' },
  { step: 'Deliver', detail: 'Cross-functional execution, GTM, partnerships, launch' },
  { step: 'Learn', detail: 'Product analytics, retention, unit economics, next iteration' },
];

export const skills = [
  'Product Strategy', 'Product Roadmapping', 'Product Discovery', 'Customer Research', 'User Interviews',
  'Product-Market Fit', 'Stakeholder Management', 'Cross-Functional Leadership', 'Go-to-Market Strategy',
  'Product Analytics', 'AI Product Management', 'Market Research', 'Growth Strategy', 'Health & Wellness',
];

export const tools = [
  'Jira', 'Notion', 'Figma', 'Miro', 'Confluence', 'Google Analytics', 'Excel', 'Google Sheets',
  'Canva', 'ChatGPT', 'Claude', 'Gemini', 'Meta Ads Manager',
];

export const education = [
  { title: 'AI Product Management Certification', org: 'Certification' },
  { title: 'Bachelor of Arts (B.A.)', org: 'Singhania University' },
  { title: 'Diploma in Mechanical Engineering', org: 'Completed 2015' },
];

/**
 * The story page. Background comes from Robin's CV and Fit By Veda's own
 * "Our Story" page. Fill in the Ironman race details below (race, date,
 * finish time) - the page shows them as soon as they are set.
 */
export const ironman = {
  race: '', // e.g. 'IRONMAN 70.3 Goa' - left blank until confirmed
  date: '', // e.g. 'November 2025'
  finishTime: '', // e.g. '6:42:10'
  // Full-distance Ironman. If the race was a 70.3, change to 1.9 km / 90 km / 21.1 km.
  legs: [
    { sport: 'Swim', distance: '3.8 km', note: 'Open water. The hardest leg to train for, and the one that taught patience.' },
    { sport: 'Bike', distance: '180 km', note: 'Hours alone with your own pacing plan. Discipline over adrenaline.' },
    { sport: 'Run', distance: '42.2 km', note: 'A full marathon on tired legs. This is where the Army years show up.' },
  ],
};

export const storyChapters = [
  {
    year: '2016',
    title: 'The uniform',
    body: 'I joined the Indian Army through the sports quota and served six years, two of them in counter-insurgency operations in Jammu & Kashmir. Alongside duty I played football, hockey and volleyball for my Regiment and Training Centre. The Army taught me the one thing every product team needs: execute calmly when the plan meets reality.',
  },
  {
    year: '2022',
    title: 'Starting over, on purpose',
    body: 'Leaving the Army meant starting from zero. Along the way I opened five premium gyms and watched COVID-19 shut them down. Then came a year in political campaign strategy, where the deadline is election day and every stakeholder has an opinion. Our campaigns helped elect 1 Chairman, 3 MLAs and 2 MPs.',
  },
  {
    year: '2023',
    title: 'Building something of my own',
    body: 'With my childhood friend Sachin I co-founded Fit By Veda, an Ayurvedic wellness brand. I spoke to more than a thousand customers one by one, and they told us what to build. We grew from ₹1 lakh to ₹1 crore+ a year.',
  },
  {
    year: '2025',
    title: 'From the gym to the godown',
    body: 'At BharatGodam I helped build an AI system that counts and watches warehouse stock, and a booking platform that gives farmers storage and credit after harvest. A very different user, the same job: understand the problem better than anyone.',
  },
];
