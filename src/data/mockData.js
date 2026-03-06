export const BTC_PRICE_USD = 87450;

export const TIMER_OPTIONS = [
  { label: '6 Months',  days: 183,  description: 'Short-term protection' },
  { label: '1 Year',    days: 365,  description: 'Recommended for most users', recommended: false },
  { label: '18 Months', days: 547,  description: 'Extended grace period' },
  { label: '2 Years',   days: 730,  description: 'Long-term legacy plan' },
];

export const DEMO_WILL = {
  id: 'demo_will_001',
  name: 'My Bitcoin Legacy',
  status: 'active',
  btcAmount: 1.25,
  timerDays: 365,
  createdAt: Date.now() - 1000 * 60 * 60 * 24 * 28,
  lastActivity: Date.now() - 1000 * 60 * 60 * 2,
  expiryTimestamp: Date.now() + 1000 * 60 * 60 * 24 * 337,
  owner: 'bc1p8xt5v4kl9j2m3n4p5q6r7s8t9u0a1b2c3d4e5f6g7h8i9j0k1l2m3n4p5q',
  message: 'If you are reading this, this wallet is now yours. Take care of the family.',
};

export const DEMO_BENEFICIARIES = [
  {
    id: 'b1',
    name: 'Alice',
    address: 'opt1qdn74lndmxp9f2m7tgfw8lmh939yeefym4qa7qatc3eaqs8jdlx9srz7kar',
    sharePct: 40,
    color: '#C9A84C',
  },
  {
    id: 'b2',
    name: 'Bob',
    address: 'opt1qt3c5yrw3rxu7k6d4skertp52gm76hexha7rvdyct5vwdjaekpe7qjukg6g',
    sharePct: 40,
    color: '#E8CC72',
  },
  {
    id: 'b3',
    name: 'Daughter',
    address: 'opt1qqx7mwduvysgymhefx6e3j0smjh3txl3kadmcwqplwfht3u0chwtse8q03j',
    sharePct: 20,
    color: '#9A7A30',
  },
];

export const DEMO_ACTIVITY = [
  { id: 'a1', type: 'created',   label: 'Will created',          ts: Date.now() - 1000 * 60 * 60 * 24 * 28 },
  { id: 'a2', type: 'deposit',   label: 'BTC deposited',         ts: Date.now() - 1000 * 60 * 60 * 24 * 28 + 1000 * 60 * 5 },
  { id: 'a3', type: 'ping',      label: 'Activity confirmed',    ts: Date.now() - 1000 * 60 * 60 * 24 * 14 },
  { id: 'a4', type: 'ping',      label: 'Activity confirmed',    ts: Date.now() - 1000 * 60 * 60 * 2 },
];

export const PROTOCOL_STATS = {
  totalBtcLocked: 48.74,
  willsCreated:   312,
  activeVaults:   287,
  btcDistributed: 3.15,
};

export const COLOR_PALETTE = [
  '#C9A84C', '#E8CC72', '#9A7A30', '#a88530', '#ddb84a',
  '#8a6822', '#f0d88a', '#6e5020', '#5a401e',
];

export function btcToUsd(btc) {
  return (btc * BTC_PRICE_USD).toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export function formatBtc(btc) {
  return btc.toFixed(8).replace(/\.?0+$/, '');
}

export function formatAddress(addr) {
  if (!addr || addr.length < 12) return addr;
  return `${addr.slice(0, 8)}...${addr.slice(-6)}`;
}

export function msToCountdown(ms) {
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  const s   = Math.floor(ms / 1000);
  const min = Math.floor(s / 60);
  const hr  = Math.floor(min / 60);
  const d   = Math.floor(hr / 24);
  return {
    days:    d,
    hours:   hr % 24,
    minutes: min % 60,
    seconds: s % 60,
    expired: false,
  };
}

export function timeAgo(ts) {
  const diff = Date.now() - ts;
  const s    = Math.floor(diff / 1000);
  const m    = Math.floor(s / 60);
  const h    = Math.floor(m / 60);
  const d    = Math.floor(h / 24);
  if (d > 0)  return `${d}d ago`;
  if (h > 0)  return `${h}h ago`;
  if (m > 0)  return `${m}m ago`;
  return 'just now';
}
