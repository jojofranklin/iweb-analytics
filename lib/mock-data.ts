// ── Stat Strip ──────────────────────────────────────────────────────────────
export type StatItem = {
  label: string;
  value: string;
  change: string;
  direction: 'up' | 'down' | 'neutral';
  valueColor?: string;
};

export const statStrip: StatItem[] = [
  {
    label: 'Customers monitored',
    value: '342',
    change: '+8 this quarter',
    direction: 'up',
  },
  {
    label: 'Monthly wire volume',
    value: '$48.2M',
    change: '+3.1% vs prior month',
    direction: 'up',
  },
  {
    label: 'Attrition flags',
    value: '5',
    change: '2 new since last week',
    direction: 'down',
    valueColor: 'text-destructive',
  },
  {
    label: 'Saved queries',
    value: '17',
    change: '4 scheduled',
    direction: 'neutral',
  },
];

// ── Attrition Preview (home zone 1 — 3 rows) ────────────────────────────────
export type AttritionRow = {
  customer: string;
  signal: string;
  volume: string;
  change: string;
  changeDir: 'down' | 'warn';
  risk: 'High' | 'Med';
};

export const attritionPreview: AttritionRow[] = [
  {
    customer: 'First Community Bank',
    signal: 'Declining deposits',
    volume: '$1.2M',
    change: '↓ 47%',
    changeDir: 'down',
    risk: 'High',
  },
  {
    customer: 'Lakeside National',
    signal: 'Outbound transfers ↑',
    volume: '$840K',
    change: '↓ 52%',
    changeDir: 'down',
    risk: 'High',
  },
  {
    customer: 'Tri-County Savings',
    signal: 'Frequency ↓',
    volume: '$2.1M',
    change: '↓ 23%',
    changeDir: 'warn',
    risk: 'Med',
  },
];

// ── Attrition Full (detail screen — 5 rows) ──────────────────────────────────
export type AttritionFullRow = {
  customer: string;
  signal: string;
  volume: string;
  change: string;
  changeDir: 'down' | 'warn';
  risk: 'High' | 'Med';
};

export const attritionFull: AttritionFullRow[] = [
  {
    customer: 'First Community Bank',
    signal: 'Declining inbound deposits',
    volume: '$1.2M',
    change: '↓ 47%',
    changeDir: 'down',
    risk: 'High',
  },
  {
    customer: 'Lakeside National',
    signal: 'Increasing outbound transfers',
    volume: '$840K',
    change: '↓ 52%',
    changeDir: 'down',
    risk: 'High',
  },
  {
    customer: 'Tri-County Savings',
    signal: 'Reduced txn frequency',
    volume: '$2.1M',
    change: '↓ 41%',
    changeDir: 'down',
    risk: 'High',
  },
  {
    customer: 'Heritage Valley Federal',
    signal: 'Declining inbound deposits',
    volume: '$1.8M',
    change: '↓ 23%',
    changeDir: 'warn',
    risk: 'Med',
  },
  {
    customer: 'Prairie State Bancshares',
    signal: 'Reduced txn frequency',
    volume: '$920K',
    change: '↓ 18%',
    changeDir: 'warn',
    risk: 'Med',
  },
];

// ── Attrition Trend Data (grouped bar chart) ─────────────────────────────────
export type AttritionTrendPoint = {
  month: string;
  allAvg: number;
  flagged: number;
};

export const attritionTrendData: AttritionTrendPoint[] = [
  { month: 'Nov', allAvg: 70, flagged: 55 },
  { month: 'Dec', allAvg: 75, flagged: 52 },
  { month: 'Jan', allAvg: 72, flagged: 48 },
  { month: 'Feb', allAvg: 70, flagged: 42 },
  { month: 'Mar', allAvg: 68, flagged: 35 },
];

// ── Query Results ─────────────────────────────────────────────────────────────
export type QueryResultRow = {
  customer: string;
  wireCount: number;
  wireVolume: string;
  ach6mo: string;
  action: string;
  actionVariant: 'treasury' | 'ach';
};

export const queryResults: QueryResultRow[] = [
  {
    customer: 'Midwest Grain Cooperative',
    wireCount: 24,
    wireVolume: '$3,420,000',
    ach6mo: '$0',
    action: 'Treasury',
    actionVariant: 'treasury',
  },
  {
    customer: 'Riverdale Properties LLC',
    wireCount: 18,
    wireVolume: '$2,175,000',
    ach6mo: '$0',
    action: 'Treasury',
    actionVariant: 'treasury',
  },
  {
    customer: 'Centennial Equipment Sales',
    wireCount: 12,
    wireVolume: '$1,640,000',
    ach6mo: '$0',
    action: 'ACH',
    actionVariant: 'ach',
  },
  {
    customer: 'Summit Healthcare Partners',
    wireCount: 9,
    wireVolume: '$980,000',
    ach6mo: '$0',
    action: 'ACH',
    actionVariant: 'ach',
  },
];

// ── Query Results Filtered (> $1M wire volume) ───────────────────────────────
export type QueryResultFiltered = {
  customer: string;
  wireCount: number;
  wireVolume: string;
  achOrigination: string;
  recommendedAction: string;
  actionVariant: 'treasury' | 'ach';
};

export const queryResultsFiltered: QueryResultFiltered[] = [
  {
    customer: 'Midwest Grain Cooperative',
    wireCount: 24,
    wireVolume: '$3,420,000',
    achOrigination: '$0',
    recommendedAction: 'Treasury Outreach',
    actionVariant: 'treasury',
  },
  {
    customer: 'Riverdale Properties LLC',
    wireCount: 18,
    wireVolume: '$2,175,000',
    achOrigination: '$0',
    recommendedAction: 'Treasury Outreach',
    actionVariant: 'treasury',
  },
  {
    customer: 'Centennial Equipment Sales',
    wireCount: 12,
    wireVolume: '$1,640,000',
    achOrigination: '$0',
    recommendedAction: 'ACH Onboarding',
    actionVariant: 'ach',
  },
];

// Wire volume chart data for query page bar chart
export type WireVolumePoint = {
  name: string;
  volume: number;
};

export const queryWireVolumeData: WireVolumePoint[] = [
  { name: 'Midwest Grain', volume: 3420000 },
  { name: 'Riverdale Prop.', volume: 2175000 },
  { name: 'Centennial Eq.', volume: 1640000 },
];

// ── Sidebar Nav ───────────────────────────────────────────────────────────────
export type NavItem = {
  label: string;
  href?: string;
  count?: number;
  dot?: boolean;
};

export const sidebarDashboards: NavItem[] = [
  { label: 'Attrition signals', href: '/dashboards/attrition', dot: true },
  { label: 'Wire volume' },
  { label: 'ACH returns' },
  { label: 'FedNow adoption' },
  { label: 'Check decline' },
];

export const sidebarSavedQueries: NavItem[] = [
  { label: 'High-wire / no ACH 6mo', count: 8 },
  { label: 'BSA outbound patterns' },
  { label: 'ACH return by originator', count: 14 },
  { label: 'Dormant accounts 90d' },
  { label: 'FedNow vs wire cost' },
];

export const sidebarExplore: NavItem[] = [
  { label: 'Growing revenue — Q1' },
  { label: 'Retaining customers' },
  { label: 'Managing risk' },
  { label: 'Compliance review' },
  { label: 'ACH cross-sell opps' },
];

// ── Query Messages ────────────────────────────────────────────────────────────
export type Message = {
  role: 'user' | 'system';
  text: string;
  time: string;
};

export const queryMessages: Message[] = [
  {
    role: 'user',
    text: 'Show me all business customers who sent more than 5 wires last month but have no ACH origination in the past 6 months',
    time: '9:14 AM',
  },
  {
    role: 'system',
    text: 'Found 5 customers matching your criteria. Wire volume ranges from $415K to $3.4M. All show $0 ACH origination — strong treasury cross-sell opportunity.',
    time: '9:14 AM',
  },
  {
    role: 'user',
    text: 'Show me only the ones with wire volume over $1M',
    time: '9:16 AM',
  },
  {
    role: 'system',
    text: 'Filtered to 3 customers. Midwest Grain Cooperative leads at $3.4M. Results updated on the right.',
    time: '9:16 AM',
  },
];

// Wire volume trend for zone-query-preview area chart
export type WireTrendPoint = {
  month: string;
  volume: number;
};

export const wireTrendData: WireTrendPoint[] = [
  { month: 'Sep', volume: 4200000 },
  { month: 'Oct', volume: 5100000 },
  { month: 'Nov', volume: 6300000 },
  { month: 'Dec', volume: 7235000 },
];
