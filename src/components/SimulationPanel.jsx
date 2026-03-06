import { useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, AlertTriangle, Clock, RefreshCw, Zap, CheckCircle } from 'lucide-react';

const SCENARIOS = [
  {
    id:      'trigger',
    icon:    AlertTriangle,
    label:   'Trigger Inheritance',
    desc:    'Simulate owner inactivity — expires the timer now',
    color:   '#e88a8a',
    bg:      'rgba(180,50,50,0.08)',
    border:  'rgba(180,50,50,0.2)',
  },
  {
    id:      'urgent',
    icon:    Zap,
    label:   'Fast-Forward 90%',
    desc:    'Advance timer to 90% elapsed (30 days left)',
    color:   '#C9A84C',
    bg:      'rgba(201,168,76,0.06)',
    border:  'rgba(201,168,76,0.18)',
  },
  {
    id:      'halfway',
    icon:    Clock,
    label:   'Set to 50% Elapsed',
    desc:    'Half the inactivity period has passed',
    color:   '#9090d8',
    bg:      'rgba(100,100,200,0.07)',
    border:  'rgba(100,100,200,0.18)',
  },
  {
    id:      'reset',
    icon:    RefreshCw,
    label:   'Reset Timer',
    desc:    'Restore to full duration — like pinging activity',
    color:   '#5dca8a',
    bg:      'rgba(40,140,80,0.07)',
    border:  'rgba(40,140,80,0.18)',
  },
];

export default function SimulationPanel({ will, onSimulate }) {
  const [lastRun, setLastRun]     = useState(null);
  const [running, setRunning]     = useState(null);
  const [expanded, setExpanded]   = useState(false);

  const handleRun = async (scenarioId) => {
    setRunning(scenarioId);
    await onSimulate(scenarioId);
    setLastRun(scenarioId);
    setRunning(null);
  };

  return (
    <div className="card overflow-hidden">
      {/* Header — always visible */}
      <button
        onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between p-5 text-left"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(100,100,200,0.1)', border: '1px solid rgba(100,100,200,0.2)' }}
          >
            <FlaskConical size={15} style={{ color: '#9090d8' }} />
          </div>
          <div>
            <p className="font-semibold text-sm" style={{ color: '#F0EAD6' }}>
              Test Scenarios
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#5A5448' }}>
              Simulate inheritance states for testing
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {lastRun && (
            <span
              className="text-xs px-2 py-0.5 rounded-full flex items-center gap-1"
              style={{ background: 'rgba(40,140,80,0.1)', color: '#5dca8a', border: '1px solid rgba(40,140,80,0.2)' }}
            >
              <CheckCircle size={10} />
              {SCENARIOS.find(s => s.id === lastRun)?.label}
            </span>
          )}
          <div
            className="text-xs font-medium px-2.5 py-1 rounded-lg transition-colors"
            style={{
              background: expanded ? 'rgba(100,100,200,0.1)' : 'rgba(255,255,255,0.04)',
              color:      expanded ? '#9090d8' : '#5A5448',
              border:     expanded ? '1px solid rgba(100,100,200,0.2)' : '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {expanded ? 'Close' : 'Open'}
          </div>
        </div>
      </button>

      {/* Expandable scenarios */}
      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <div className="p-4 grid sm:grid-cols-2 gap-3">
            {SCENARIOS.map((s) => {
              const Icon      = s.icon;
              const isRunning = running === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => handleRun(s.id)}
                  disabled={isRunning || !!running}
                  className="flex items-start gap-3 p-4 rounded-xl text-left transition-all"
                  style={{
                    background:  lastRun === s.id ? `${s.bg.replace('0.0', '0.1')}` : s.bg,
                    border:      `1px solid ${lastRun === s.id ? s.border.replace('0.1', '0.3').replace('0.2', '0.4') : s.border}`,
                    cursor:      isRunning || !!running ? 'default' : 'pointer',
                    opacity:     !!running && !isRunning ? 0.5 : 1,
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}
                  >
                    {isRunning
                      ? <RefreshCw size={13} style={{ color: s.color }} className="animate-spin" />
                      : lastRun === s.id
                        ? <CheckCircle size={13} style={{ color: s.color }} />
                        : <Icon size={13} style={{ color: s.color }} />
                    }
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#F0EAD6' }}>{s.label}</p>
                    <p className="text-xs mt-0.5 leading-relaxed" style={{ color: '#5A5448' }}>{s.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            className="px-4 pb-4 flex items-center gap-2"
            style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: 12 }}
          >
            <AlertTriangle size={12} style={{ color: '#5A5448', flexShrink: 0 }} />
            <p className="text-xs" style={{ color: '#3A3830' }}>
              Demo only — scenarios modify the local timer state. No on-chain transactions.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
