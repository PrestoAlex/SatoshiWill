import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Clock, Users, Activity, RefreshCw, AlertTriangle,
  CheckCircle, Lock, ArrowRight, MessageSquare, Gift, TrendingDown,
} from 'lucide-react';
import { msToCountdown, timeAgo, btcToUsd, formatAddress, DEMO_ACTIVITY } from '../data/mockData';
import DonutChart from './DonutChart';
import SimulationPanel from './SimulationPanel';

function StatusBadge({ status }) {
  const cfg = {
    active:    { label: 'Active',    cls: 'badge-active',    dot: 'dot-active' },
    locked:    { label: 'Locked',    cls: 'badge-locked',    dot: 'dot-locked' },
    triggered: { label: 'Inheritance Triggered', cls: 'badge-triggered', dot: 'dot-triggered' },
  };
  const c = cfg[status] || cfg.active;
  return (
    <span className={`badge ${c.cls}`}>
      <span className={c.dot} />
      {c.label}
    </span>
  );
}

function TimerBlock({ value, label }) {
  return (
    <div className="text-center">
      <div
        className="font-serif font-semibold leading-none mb-1"
        style={{ fontSize: 'clamp(28px,5vw,44px)', color: '#C9A84C' }}
      >
        {String(value).padStart(2, '0')}
      </div>
      <div className="text-xs uppercase tracking-widest" style={{ color: '#5A5448' }}>{label}</div>
    </div>
  );
}

function CountdownTimer({ expiryTimestamp, timerDays }) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, expired: false });

  useEffect(() => {
    const tick = () => {
      const remaining = expiryTimestamp - Date.now();
      setCountdown(msToCountdown(remaining));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [expiryTimestamp]);

  const totalMs   = timerDays * 24 * 60 * 60 * 1000;
  const remaining = Math.max(0, expiryTimestamp - Date.now());
  const pct       = Math.min(100, Math.round((1 - remaining / totalMs) * 100));
  const isUrgent  = remaining < 30 * 24 * 60 * 60 * 1000;

  return (
    <div>
      {/* Countdown numbers */}
      <div className="flex items-center justify-center gap-4 sm:gap-8 mb-8">
        <TimerBlock value={countdown.days}    label="Days" />
        <span className="font-serif text-3xl pb-4" style={{ color: 'rgba(201,168,76,0.3)' }}>:</span>
        <TimerBlock value={countdown.hours}   label="Hours" />
        <span className="font-serif text-3xl pb-4" style={{ color: 'rgba(201,168,76,0.3)' }}>:</span>
        <TimerBlock value={countdown.minutes} label="Minutes" />
        <span className="font-serif text-3xl pb-4" style={{ color: 'rgba(201,168,76,0.3)' }}>:</span>
        <TimerBlock value={countdown.seconds} label="Seconds" />
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-2" style={{ color: '#5A5448' }}>
          <span>Timer elapsed</span>
          <span style={{ color: isUrgent ? '#e88a8a' : '#C9A84C' }}>{pct}%</span>
        </div>
        <div className="progress-track" style={{ height: 8 }}>
          <div
            className="progress-fill"
            style={{
              width: `${pct}%`,
              background: isUrgent
                ? 'linear-gradient(90deg, #8B2222, #e87070)'
                : 'linear-gradient(90deg, #9A7A30, #C9A84C, #E8CC72)',
            }}
          />
        </div>
      </div>

      {countdown.expired && (
        <div
          className="flex items-center gap-2 p-3 rounded-lg mt-4"
          style={{ background: 'rgba(180,50,50,0.1)', border: '1px solid rgba(180,50,50,0.25)' }}
        >
          <AlertTriangle size={14} style={{ color: '#e88a8a' }} />
          <p className="text-xs" style={{ color: '#e88a8a' }}>
            Inactivity period has elapsed. Inheritance can now be triggered.
          </p>
        </div>
      )}

      {isUrgent && !countdown.expired && (
        <div
          className="flex items-center gap-2 p-3 rounded-lg mt-4"
          style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.2)' }}
        >
          <AlertTriangle size={14} style={{ color: '#C9A84C' }} />
          <p className="text-xs" style={{ color: '#C9A84C' }}>
            Less than 30 days remaining. Ping activity soon to reset the timer.
          </p>
        </div>
      )}
    </div>
  );
}

function AllocationBar({ beneficiaries }) {
  const colors = ['#C9A84C', '#E8CC72', '#9A7A30', '#a88530', '#6e5020'];
  return (
    <div className="flex rounded-full overflow-hidden" style={{ height: 8 }}>
      {beneficiaries.map((b, i) => (
        <div
          key={b.id || i}
          title={`${b.name || `Beneficiary ${i+1}`}: ${b.sharePct}%`}
          style={{
            width: `${b.sharePct}%`,
            background: b.color || colors[i % colors.length],
            transition: 'width 0.4s ease',
          }}
        />
      ))}
    </div>
  );
}

function InheritancePreview({ will, beneficiaries }) {
  if (!will) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="card overflow-hidden"
      style={{ border: '1px solid rgba(232,120,106,0.3)', background: 'rgba(180,50,50,0.04)' }}
    >
      <div
        className="px-6 py-4 flex items-center gap-3"
        style={{ background: 'rgba(180,50,50,0.08)', borderBottom: '1px solid rgba(232,120,106,0.15)' }}
      >
        <AlertTriangle size={16} style={{ color: '#e88a8a' }} />
        <div>
          <p className="font-semibold text-sm" style={{ color: '#C9A84C' }}>Inheritance Triggered</p>
          <p className="text-xs mt-0.5" style={{ color: '#8A8070' }}>The inactivity period has elapsed. Beneficiaries may now claim their inheritance.</p>
        </div>
      </div>

      <div className="p-6 space-y-4">
        <p className="text-xs uppercase tracking-widest mb-3" style={{ color: '#5A5448' }}>Inheritance distribution</p>
        {beneficiaries.map((b, i) => {
          const benBtc = ((b.sharePct / 100) * (will.btcAmount || 0));
          return (
            <div key={b.id || i} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm"
                  style={{ background: b.color || '#C9A84C', color: '#080808' }}
                >
                  {b.name ? b.name[0].toUpperCase() : i + 1}
                </div>
                <div>
                  <p className="font-medium text-sm" style={{ color: '#EDE8DC' }}>{b.name || `Beneficiary ${i + 1}`}</p>
                  <p className="text-xs font-mono" style={{ color: '#5A5448' }}>{formatAddress(b.address) || 'No address'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold" style={{ color: '#e88a8a' }}>{benBtc.toFixed(6)} ₿</p>
                <p className="text-xs" style={{ color: '#5A5448' }}>{b.sharePct}% share</p>
              </div>
            </div>
          );
        })}

        <div className="divider-gold" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gift size={14} style={{ color: '#C9A84C' }} />
            <span className="text-sm font-medium" style={{ color: '#8A8070' }}>Total to distribute</span>
          </div>
          <span className="font-serif text-lg font-semibold" style={{ color: '#E8CC72' }}>
            {will.btcAmount} ₿
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function VaultPage({
  will,
  beneficiaries,
  wallet,
  onPingActivity,
  navigate,
  isLiveMode,
  isDemoMode,
  onReset,
  onSimulate,
}) {
  const [pinging, setPinging] = useState(false);

  if (!will) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <Shield size={48} className="mx-auto mb-6" style={{ color: 'rgba(201,168,76,0.3)' }} />
        <h2 className="font-serif text-3xl font-semibold mb-3" style={{ color: '#C9A84C' }}>
          No vault yet.
        </h2>
        <p className="text-sm mb-8" style={{ color: '#8A8070' }}>
          Create your first Bitcoin will to get started.
        </p>
        <button className="btn-gold" onClick={() => navigate('create')}>
          Create Your Will
          <ArrowRight size={15} />
        </button>
      </div>
    );
  }

  const handlePing = async () => {
    setPinging(true);
    await onPingActivity();
    setPinging(false);
  };

  const handleSimulate = useCallback(async (scenarioId) => {
    if (onSimulate) await onSimulate(scenarioId);
  }, [onSimulate]);

  const totalBtcUsd = btcToUsd(will.btcAmount || 0);
  const countdown   = msToCountdown(will.expiryTimestamp - Date.now());
  const isExpired   = countdown.expired;

  const activity = DEMO_ACTIVITY.map(a => ({
    ...a,
    ts: a.type === 'created' ? will.createdAt : a.type === 'ping' && a.id === 'a4' ? will.lastActivity : a.ts,
  }));

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 20px', lineHeight: 1.6 }}>

      {/* Demo/Live banner */}
      {isDemoMode && !isLiveMode && (
        <div
          className="flex items-center justify-between px-4 py-2.5 rounded-xl"
          style={{ background: 'rgba(100,100,200,0.06)', border: '1px solid rgba(100,100,200,0.15)' }}
        >
          <p className="text-xs" style={{ color: '#9090c8' }}>
            <strong>Demo Mode</strong> — This vault is simulated. Deploy contracts to go live.
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('create')}
              className="text-xs font-medium"
              style={{ color: '#9090c8', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Create Real Will →
            </button>
            <button
              onClick={onReset}
              className="text-xs"
              style={{ color: '#5A5888', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Reset
            </button>
          </div>
        </div>
      )}

      {/* Top grid: Vault card + BTC amount */}
      <div className="grid sm:grid-cols-3 gap-6">

        {/* Vault identity */}
        <div className="sm:col-span-2 card p-6">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#5A5448' }}>Your Will</p>
              <div className="font-serif text-5xl font-semibold mb-4" style={{ 
                color: '#C9A84C',
                background: 'linear-gradient(45deg, #9A7422, #C9A84C, #E8CC72, #C9A84C)',
                backgroundSize: '250% 250%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'shimmer 3.5s ease-in-out infinite'
              }}>
                {will.name || 'My Bitcoin Legacy'}
              </div>
            </div>
            <StatusBadge status={isExpired ? 'triggered' : will.status || 'active'} />
          </div>

          <div className="divider-gold" style={{ margin: '16px 0' }} />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider mb-1" style={{ color: '#5A5448' }}>Created</p>
              <p className="text-sm font-medium" style={{ color: '#C9A84C' }}>
                {new Date(will.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider mb-1" style={{ color: '#5A5448' }}>Last Activity</p>
              <p className="text-sm" style={{ color: '#C9A84C' }}>Last activity: {timeAgo(will.lastActivity)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider mb-1" style={{ color: '#5A5448' }}>Timer</p>
              <p className="text-sm font-medium" style={{ color: '#C9A84C' }}>
                {will.timerDays} days
              </p>
            </div>
          </div>
        </div>

        {/* BTC locked */}
        <div
          className="card p-6 flex flex-col items-center justify-center text-center"
          style={{ background: 'rgba(201,168,76,0.04)' }}
        >
          <Lock size={20} className="mb-3" style={{ color: 'rgba(201,168,76,0.5)' }} />
          <p className="text-xs uppercase tracking-widest mb-1" style={{ color: '#5A5448' }}>BTC Locked</p>
          <p
            className="font-serif font-semibold mb-1"
            style={{
              fontSize: 32,
              background: 'linear-gradient(135deg, #C9A84C, #E8CC72)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {will.btcAmount} ₿
          </p>
          <p className="text-sm" style={{ color: '#C9A84C' }}>${totalBtcUsd} USD</p>
        </div>
      </div>

      {/* Timer section */}
      <div className="card p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <Clock size={16} style={{ color: '#C9A84C' }} />
            <h2 className="font-semibold text-sm uppercase tracking-wider" style={{ color: '#C9A84C' }}>
              Inheritance Timer
            </h2>
          </div>
          <button
            onClick={handlePing}
            disabled={pinging || isExpired}
            className="btn-gold flex items-center gap-2"
            style={{
              padding: '10px 20px',
              fontSize: 13,
              opacity: (pinging || isExpired) ? 0.5 : 1,
            }}
          >
            <RefreshCw size={14} className={pinging ? 'animate-spin' : ''} />
            {pinging ? 'Confirming…' : 'Ping Activity'}
          </button>
        </div>

        <CountdownTimer
          expiryTimestamp={will.expiryTimestamp}
          timerDays={will.timerDays}
        />

        <p className="text-center text-xs mt-6" style={{ color: '#C9A84C' }}>
          Last ping: {timeAgo(will.lastActivity)} · Reset by clicking "Ping Activity"
        </p>
      </div>

      {/* Inheritance triggered banner */}
      <AnimatePresence>
        {isExpired && <InheritancePreview will={will} beneficiaries={beneficiaries} />}
      </AnimatePresence>

      {/* Beneficiaries + Donut Chart */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Users size={16} style={{ color: '#C9A84C' }} />
            <h2 className="font-semibold text-sm uppercase tracking-wider" style={{ color: '#C9A84C' }}>
              Beneficiaries
            </h2>
          </div>
          <button
            onClick={() => navigate('beneficiaries')}
            className="text-xs font-medium flex items-center gap-1 transition-colors"
            style={{ color: '#C9A84C', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.color = '#E8CC72'}
            onMouseLeave={e => e.currentTarget.style.color = '#C9A84C'}
          >
            Manage <ArrowRight size={12} />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-8 items-start">
          {/* Left: Donut chart */}
          <div className="flex justify-center">
            <DonutChart
              beneficiaries={beneficiaries}
              btcTotal={will.btcAmount || 0}
              size={180}
            />
          </div>

          {/* Right: Stats */}
          <div className="space-y-4">
            <div
              className="p-4 rounded-xl"
              style={{ background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.1)' }}
            >
              <p className="text-sm font-medium" style={{ color: '#EDE8DC' }}>BTC locked</p>
              <p className="font-serif text-2xl font-semibold" style={{ color: '#E8CC72' }}>{will.btcAmount} ₿</p>
              <p className="text-xs mt-1" style={{ color: '#5A5448' }}>≈ ${btcToUsd(will.btcAmount || 0)} USD</p>
            </div>

            <div
              className="p-4 rounded-xl"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="text-xs uppercase tracking-wider mb-2" style={{ color: '#5A5448' }}>Per beneficiary</p>
              <div className="space-y-2">
                {beneficiaries.map((b, i) => (
                  <div key={b.id || i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: b.color || '#C9A84C' }} />
                      <span className="text-xs" style={{ color: '#C0B8A8' }}>{b.name || `#${i+1}`}</span>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: '#C9A84C' }}>
                      {((b.sharePct / 100) * (will.btcAmount || 0)).toFixed(4)} ₿
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legacy message */}
      {will.message && (
        <div
          className="card p-6"
          style={{ background: 'rgba(201,168,76,0.02)' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare size={16} style={{ color: 'rgba(201,168,76,0.5)' }} />
            <h2 className="font-semibold text-sm uppercase tracking-wider" style={{ color: '#8A8478' }}>
              Legacy Message
            </h2>
          </div>
          <p
            className="font-serif text-lg italic leading-relaxed"
            style={{ color: '#8A8478' }}
          >
            "{will.message}"
          </p>
        </div>
      )}

      {/* Simulation panel — demo mode only */}
      {(isDemoMode || !isLiveMode) && (
        <SimulationPanel will={will} onSimulate={handleSimulate} />
      )}

      {/* Activity timeline */}
      <div className="card p-6">
        <div className="flex items-center gap-2 mb-6">
          <Activity size={16} style={{ color: '#C9A84C' }} />
          <h2 className="font-semibold text-sm uppercase tracking-wider" style={{ color: '#8A8478' }}>
            Activity Log
          </h2>
        </div>

        <div className="relative">
          <div
            className="absolute left-3.5 top-0 bottom-0 w-px"
            style={{ background: 'rgba(201,168,76,0.1)' }}
          />
          <div className="space-y-4">
            {activity.map((a) => {
              const iconMap = {
                created: <Shield size={12} />,
                deposit: <Lock size={12} />,
                ping:    <RefreshCw size={12} />,
              };
              return (
                <div key={a.id} className="flex items-start gap-4 pl-2">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'rgba(201,168,76,0.1)',
                      border:     '1px solid rgba(201,168,76,0.2)',
                      color:      '#C9A84C',
                      zIndex:     1,
                    }}
                  >
                    {iconMap[a.type] || <CheckCircle size={12} />}
                  </div>
                  <div className="pt-1 flex-1">
                    <p className="text-sm font-medium" style={{ color: '#C0B8A8' }}>{a.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#5A5448' }}>
                      {new Date(a.ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      {' · '}
                      {timeAgo(a.ts)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
