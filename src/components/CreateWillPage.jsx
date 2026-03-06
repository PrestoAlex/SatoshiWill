import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, Trash2, ArrowRight, ArrowLeft, AlertCircle, User, Wallet } from 'lucide-react';
import { TIMER_OPTIONS, COLOR_PALETTE, btcToUsd, formatAddress } from '../data/mockData';

const STEP_LABELS = ['Basics', 'Timer', 'Beneficiaries', 'Review'];

function StepIndicator({ current, total }) {
  return (
    <div className="flex items-center gap-2 mb-10">
      {Array.from({ length: total }, (_, i) => {
        const done   = i < current;
        const active = i === current;
        return (
          <div key={i} className="flex items-center gap-2">
            <div className={`step-dot ${done ? 'step-dot-complete' : active ? 'step-dot-active' : 'step-dot-inactive'}`}>
              {done ? <Check size={14} /> : i + 1}
            </div>
            {i < total - 1 && (
              <div
                className="flex-1"
                style={{
                  width: 40,
                  height: 1,
                  background: done ? 'rgba(201,168,76,0.4)' : 'rgba(255,255,255,0.06)',
                  transition: 'background 0.4s ease',
                }}
              />
            )}
          </div>
        );
      })}
      <span className="ml-3 text-xs font-medium uppercase tracking-widest" style={{ color: '#8A8070' }}>
        {STEP_LABELS[current]}
      </span>
    </div>
  );
}

function Step1({ data, setData }) {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div>
        <h2 className="font-serif text-5xl font-bold mb-2" style={{ 
          color: '#C9A84C', 
          fontWeight: 700,
          background: 'linear-gradient(45deg, #C9A84C, #E8CC72, #C9A84C)',
          backgroundSize: '200% 200%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          animation: 'shimmer 3s ease-in-out infinite'
        }}>
          Your will, your legacy.
        </h2>
        <p className="text-base" style={{ color: '#8A8070', fontWeight: 500 }}>
          Start by naming your will and setting the amount of Bitcoin to protect.
        </p>
      </div>

      <div>
        <label className="input-label">Will name (optional)</label>
        <input
          className="input-field"
          placeholder="e.g. My Bitcoin Legacy"
          value={data.name}
          onChange={e => setData(d => ({ ...d, name: e.target.value }))}
        />
      </div>

      <div>
        <label className="input-label">BTC amount to lock</label>
        <div className="relative">
          <input
            type="number"
            min="0.0001"
            step="0.0001"
            className="input-field pr-20"
            placeholder="0.00000000"
            value={data.btcAmount || ''}
            onChange={e => setData(d => ({ ...d, btcAmount: parseFloat(e.target.value) || 0 }))}
          />
          <span
            className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold"
            style={{ color: '#C9A84C' }}
          >
            BTC
          </span>
        </div>
        {data.btcAmount > 0 && (
          <p className="mt-2 text-xs" style={{ color: '#8A8070' }}>
            ≈ ${btcToUsd(data.btcAmount)} USD
          </p>
        )}
      </div>

      {/* Quick select */}
      <div>
        <label className="input-label">Quick select</label>
        <div className="flex gap-10">
          {[0.01, 0.1, 0.5, 1, 5].map(amt => (
            <button
              key={amt}
              onClick={() => setData(d => ({ ...d, btcAmount: amt }))}
              className="px-5 py-3 rounded-xl text-base font-semibold transition-all"
              style={{
                background: data.btcAmount === amt 
                  ? 'linear-gradient(135deg, #B99534 0%, #E3C86A 100%)'
                  : 'rgba(255,255,255,0.03)',
                border: data.btcAmount === amt 
                  ? '1px solid rgba(227,200,106,0.55)'
                  : '1px solid rgba(255,255,255,0.08)',
                color: data.btcAmount === amt ? '#15120A' : '#7A7060',
                cursor: 'pointer',
                boxShadow: data.btcAmount === amt 
                  ? '0 14px 34px rgba(201,168,76,0.22)'
                  : '0 8px 18px rgba(0,0,0,0.18)',
                transform: data.btcAmount === amt ? 'translateY(-1px)' : 'none',
                fontWeight: 600,
              }}
            >
              {amt} ₿
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="input-label">Legacy message (optional)</label>
        <textarea
          className="input-field"
          rows={3}
          placeholder="If you are reading this, this wallet is now yours..."
          style={{ resize: 'vertical', minHeight: 80 }}
          value={data.message}
          onChange={e => setData(d => ({ ...d, message: e.target.value }))}
        />
        <p className="mt-1.5 text-xs" style={{ color: '#5A5448' }}>
          A personal message to your beneficiaries.
        </p>
      </div>
    </motion.div>
  );
}

function Step2({ data, setData }) {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
      style={{ display: 'flex', flexDirection: 'column', gap: 32 }}
    >
      <div>
        <h2 className="font-serif text-6xl font-bold mb-3" style={{ 
          color: '#C9A84C', 
          fontWeight: 700,
          background: 'linear-gradient(45deg, #C9A84C, #E8CC72, #FFD700, #C9A84C)',
          backgroundSize: '300% 300%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          animation: 'shimmer 4s ease-in-out infinite'
        }}>
          Set your inactivity timer.
        </h2>
        <p className="text-lg leading-relaxed" style={{ color: '#8A8070', marginBottom: 8, fontWeight: 500 }}>
          If you don't confirm activity within this period, your beneficiaries will receive their inheritance automatically.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {TIMER_OPTIONS.map(opt => {
          const selected = data.timerDays === opt.days;
          return (
            <button
              key={opt.days}
              onClick={() => setData(d => ({ ...d, timerDays: opt.days }))}
              className="flex items-center justify-between text-left transition-all"
              style={{
                padding: '18px 22px',
                minHeight: 72,
                borderRadius: 14,
                background: selected
                  ? 'linear-gradient(135deg, #B99534 0%, #E3C86A 100%)'
                  : 'rgba(255,255,255,0.03)',
                border: selected
                  ? '1px solid rgba(227,200,106,0.55)'
                  : '1px solid rgba(255,255,255,0.08)',
                cursor: 'pointer',
                boxShadow: selected
                  ? '0 14px 34px rgba(201,168,76,0.22)'
                  : '0 8px 18px rgba(0,0,0,0.18)',
                transform: selected ? 'translateY(-1px)' : 'none',
              }}
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-2xl" style={{ color: selected ? '#15120A' : '#EDE8DC', fontFamily: 'Inter, sans-serif', fontWeight: 700 }}>
                    {opt.label}
                  </span>
                  {opt.recommended && (
                    <span
                      className="text-sm px-3 py-1 rounded-full"
                      style={{
                        background: selected ? 'rgba(21,18,10,0.12)' : 'rgba(201,168,76,0.15)',
                        color: selected ? '#15120A' : '#C9A84C',
                        border: selected ? '1px solid rgba(21,18,10,0.18)' : '1px solid rgba(201,168,76,0.25)'
                      }}
                    >
                      Recommended
                    </span>
                  )}
                </div>
                <span className="text-lg" style={{ color: selected ? 'rgba(21,18,10,0.85)' : '#8A8070', marginLeft: '12px', fontWeight: 500 }}>{opt.description}</span>
              </div>
              <div
                className="w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0"
                style={{
                  width: 26,
                  height: 26,
                  border: selected ? '1px solid rgba(21,18,10,0.55)' : '1px solid rgba(255,255,255,0.18)',
                  background: selected ? 'rgba(21,18,10,0.12)' : 'transparent',
                }}
              >
                {selected && <div className="w-3 h-3 rounded-full" style={{ background: '#15120A' }} />}
              </div>
            </button>
          );
        })}
      </div>

      <div
        className="p-4 rounded-xl flex gap-3"
        style={{ background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.12)' }}
      >
        <AlertCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: '#C9A84C' }} />
        <p className="text-xs leading-relaxed" style={{ color: '#8A8478' }}>
          You can reset the timer at any time by clicking <strong style={{ color: '#C9A84C' }}>Ping Activity</strong> in your vault.
          This confirms you are alive and resets the countdown to full duration.
        </p>
      </div>
    </motion.div>
  );
}

function BeneficiaryRow({ ben, index, onChange, onRemove, canRemove }) {
  return (
    <div
      className="p-4 rounded-xl"
      style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(201,168,76,0.1)' }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ background: ben.color || '#C9A84C', color: '#080808' }}
          >
            {ben.name ? ben.name[0].toUpperCase() : (index + 1)}
          </div>
          <span className="text-sm font-medium" style={{ color: '#F0EAD6' }}>
            Beneficiary {index + 1}
          </span>
        </div>
        {canRemove && (
          <button
            onClick={() => onRemove(index)}
            className="p-1.5 rounded-lg transition-colors"
            style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#5A4848' }}
            onMouseEnter={e => e.currentTarget.style.color = '#e88a8a'}
            onMouseLeave={e => e.currentTarget.style.color = '#5A4848'}
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div>
          <label className="input-label text-xs">Name</label>
          <input
            className="input-field text-sm"
            placeholder="Alice"
            value={ben.name}
            onChange={e => onChange(index, 'name', e.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="input-label text-xs">Bitcoin address</label>
          <input
            className="input-field text-sm font-mono"
            placeholder="opt1... or bc1p..."
            value={ben.address}
            onChange={e => onChange(index, 'address', e.target.value)}
          />
        </div>
        <div className="sm:col-span-3">
          <label className="input-label text-xs">Share: {ben.sharePct}%</label>
          <input
            type="range"
            min={1}
            max={99}
            value={ben.sharePct}
            onChange={e => onChange(index, 'sharePct', parseInt(e.target.value))}
            className="w-full"
            style={{ accentColor: '#C9A84C', cursor: 'pointer', height: 4 }}
          />
        </div>
      </div>
    </div>
  );
}

function Step3({ data, setData }) {
  const total = data.beneficiaries.reduce((s, b) => s + b.sharePct, 0);

  const addBen = () => {
    if (data.beneficiaries.length >= 5) return;
    setData(d => ({
      ...d,
      beneficiaries: [
        ...d.beneficiaries,
        {
          id:       `b_${Date.now()}`,
          name:     '',
          address:  '',
          sharePct: 10,
          color:    COLOR_PALETTE[d.beneficiaries.length % COLOR_PALETTE.length],
        },
      ],
    }));
  };

  const removeBen = (idx) => {
    setData(d => ({ ...d, beneficiaries: d.beneficiaries.filter((_, i) => i !== idx) }));
  };

  const changeBen = (idx, field, val) => {
    setData(d => ({
      ...d,
      beneficiaries: d.beneficiaries.map((b, i) => i === idx ? { ...b, [field]: val } : b),
    }));
  };

  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div>
        <h2 className="font-serif text-5xl font-bold mb-2" style={{ 
          color: '#C9A84C', 
          fontWeight: 700,
          background: 'linear-gradient(45deg, #9A7A30, #C9A84C, #E8CC72, #9A7A30)',
          backgroundSize: '250% 250%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          animation: 'shimmer 3.5s ease-in-out infinite'
        }}>
          Who will inherit?
        </h2>
        <p className="text-base" style={{ color: '#8A8070', fontWeight: 500 }}>
          Add up to 5 beneficiaries and define their share of your legacy.
        </p>
      </div>

      {/* Allocation bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium" style={{ color: '#8A8070' }}>Allocation</span>
          <span
            className="text-xs font-semibold"
            style={{ color: total === 100 ? '#5dca8a' : total > 100 ? '#e88a8a' : '#C9A84C' }}
          >
            {total}% / 100%
          </span>
        </div>
        <div className="progress-track" style={{ height: 8, borderRadius: 4 }}>
          <div
            className="h-full rounded transition-all"
            style={{
              width: `${Math.min(total, 100)}%`,
              background: total > 100
                ? 'linear-gradient(90deg, #8B2222, #c94c4c)'
                : 'linear-gradient(90deg, #9A7A30, #C9A84C, #E8CC72)',
            }}
          />
        </div>
        {total !== 100 && (
          <p className="mt-1.5 text-xs" style={{ color: total > 100 ? '#e88a8a' : '#C9A84C' }}>
            {total > 100
              ? `Exceeds 100% by ${total - 100}% — reduce some shares`
              : `${100 - total}% unallocated — must reach exactly 100%`}
          </p>
        )}
      </div>

      <div className="space-y-3">
        {data.beneficiaries.map((ben, i) => (
          <BeneficiaryRow
            key={ben.id || i}
            ben={ben}
            index={i}
            onChange={changeBen}
            onRemove={removeBen}
            canRemove={data.beneficiaries.length > 1}
          />
        ))}
      </div>

      {data.beneficiaries.length < 5 && (
        <button
          onClick={addBen}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl transition-all text-sm font-medium"
          style={{
            background:  'transparent',
            border:      '1px dashed rgba(201,168,76,0.25)',
            color:       '#7A7268',
            cursor:      'pointer',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; e.currentTarget.style.color = '#C9A84C'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.25)'; e.currentTarget.style.color = '#7A7268'; }}
        >
          <Plus size={15} />
          Add Beneficiary
        </button>
      )}
    </motion.div>
  );
}

function Step4({ data, wallet }) {
  const totalShare = data.beneficiaries.reduce((s, b) => s + b.sharePct, 0);

  return (
    <motion.div
      key="step4"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div>
        <h2 className="font-serif text-5xl font-bold mb-2" style={{ 
          color: '#C9A84C', 
          fontWeight: 700,
          background: 'linear-gradient(45deg, #C9A84C, #FFD700, #E8CC72, #C9A84C)',
          backgroundSize: '300% 300%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          animation: 'shimmer 4s ease-in-out infinite'
        }}>
          Review your will.
        </h2>
        <p className="text-base" style={{ color: '#8A8070', fontWeight: 500 }}>
          Confirm the details below before creating your inheritance plan.
        </p>
      </div>

      <div
        className="rounded-2xl overflow-hidden"
        style={{ 
          border: '2px solid rgba(201,168,76,0.25)',
          background: 'linear-gradient(135deg, rgba(201,168,76,0.05) 0%, rgba(10,9,7,0.95) 100%)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3), 0 0 60px rgba(201,168,76,0.1)'
        }}
      >
        {/* Will header */}
        <div
          className="px-8 py-6"
          style={{ 
            background: 'linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(201,168,76,0.06) 100%)', 
            borderBottom: '2px solid rgba(201,168,76,0.2)'
          }}
        >
          <p className="text-sm uppercase tracking-widest mb-2" style={{ color: '#C9A84C', fontWeight: 600 }}>Will Details</p>
          <p className="font-serif text-2xl font-bold" style={{ color: '#F0EAD6', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
            {data.name || 'My Bitcoin Legacy'}
          </p>
        </div>

        {/* Details grid */}
        <div
          className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x"
          style={{ divideColor: 'rgba(201,168,76,0.08)' }}
        >
          {[
            { label: 'BTC Amount', value: `${data.btcAmount} ₿`, sub: `≈ $${btcToUsd(data.btcAmount || 0)}` },
            { label: 'Inactivity Timer', value: TIMER_OPTIONS.find(t => t.days === data.timerDays)?.label || `${data.timerDays}d`, sub: `${data.timerDays} days` },
            { label: 'Beneficiaries', value: data.beneficiaries.length, sub: `${totalShare}% allocated` },
          ].map(item => (
            <div key={item.label} className="px-8 py-6 text-center" style={{ borderColor: 'rgba(201,168,76,0.15)' }}>
              <p className="text-sm uppercase tracking-wider mb-2" style={{ color: '#8A8070', fontWeight: 500 }}>{item.label}</p>
              <p className="font-bold text-2xl" style={{ color: '#E8CC72', marginBottom: 4 }}>{item.value}</p>
              <p className="text-sm" style={{ color: '#7A7060', fontWeight: 500 }}>{item.sub}</p>
            </div>
          ))}
        </div>

        {/* Beneficiaries list */}
        <div style={{ borderTop: '2px solid rgba(201,168,76,0.15)' }}>
          {data.beneficiaries.map((ben, i) => (
            <div
              key={i}
              className="flex items-center justify-between px-8 py-4"
              style={{ 
                borderBottom: i < data.beneficiaries.length - 1 ? '1px solid rgba(201,168,76,0.1)' : 'none',
                background: i % 2 === 0 ? 'rgba(201,168,76,0.02)' : 'transparent'
              }}
            >
              <div className="flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ 
                    background: ben.color || '#C9A84C', 
                    color: '#080808',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
                  }}
                >
                  {ben.name ? ben.name[0].toUpperCase() : (i + 1)}
                </div>
                <div>
                  <p className="text-base font-semibold" style={{ color: '#F0EAD6', marginBottom: 2 }}>{ben.name || `Beneficiary ${i + 1}`}</p>
                  <p className="text-sm font-mono" style={{ color: '#8A8070' }}>{formatAddress(ben.address) || 'No address set'}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-bold text-lg" style={{ color: '#E8CC72' }}>{ben.sharePct}%</span>
                <p className="text-xs" style={{ color: '#7A7060', marginTop: 2 }}>Share</p>
              </div>
            </div>
          ))}
        </div>

        {/* Owner */}
        <div
          className="px-6 py-4 flex items-center gap-3"
          style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(201,168,76,0.08)' }}
        >
          <Wallet size={14} style={{ color: '#5A5448' }} />
          <p className="text-xs" style={{ color: '#5A5448' }}>
            Owner: <span style={{ color: '#8A8478' }}>{wallet.connected ? formatAddress(wallet.address) : 'Connect wallet to sign'}</span>
          </p>
        </div>
      </div>

      {data.message && (
        <div
          className="p-5 rounded-xl"
          style={{ background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.1)' }}
        >
          <p className="text-xs uppercase tracking-wider mb-2" style={{ color: '#5A5448' }}>Legacy Message</p>
          <p className="text-sm italic leading-relaxed" style={{ color: '#8A8478' }}>"{data.message}"</p>
        </div>
      )}

      {totalShare !== 100 && (
        <div
          className="flex gap-3 p-4 rounded-xl"
          style={{ background: 'rgba(180,50,50,0.08)', border: '1px solid rgba(180,50,50,0.2)' }}
        >
          <AlertCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#e88a8a' }} />
          <p className="text-xs" style={{ color: '#e88a8a' }}>
            Beneficiary allocations must total exactly 100%. Currently at {totalShare}%.
          </p>
        </div>
      )}
    </motion.div>
  );
}

const INITIAL_DATA = {
  name:          '',
  btcAmount:     0,
  timerDays:     365,
  message:       '',
  beneficiaries: [
    { id: 'b1', name: 'Alice',    address: '', sharePct: 40, color: '#C9A84C' },
    { id: 'b2', name: 'Bob',      address: '', sharePct: 40, color: '#E8CC72' },
    { id: 'b3', name: 'Daughter', address: '', sharePct: 20, color: '#9A7A30' },
  ],
};

export default function CreateWillPage({ onCreateWill, navigate, wallet, loading, initialBeneficiaries }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(() => ({
    ...INITIAL_DATA,
    beneficiaries: initialBeneficiaries
      ? initialBeneficiaries.map(b => ({ ...b }))
      : INITIAL_DATA.beneficiaries,
  }));

  const totalShare = data.beneficiaries.reduce((s, b) => s + b.sharePct, 0);

  const canNext = () => {
    if (step === 0) return data.btcAmount > 0;
    if (step === 1) return data.timerDays > 0;
    if (step === 2) return totalShare === 100 && data.beneficiaries.length > 0;
    return true;
  };

  const handleNext = () => {
    if (step < 3) setStep(s => s + 1);
    else handleSubmit();
  };

  const handleSubmit = () => {
    if (loading) return;
    onCreateWill(data);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 20px', lineHeight: 1.6 }}>
      <StepIndicator current={step} total={4} />

      <div style={{ 
        padding: '32px', 
        background: 'linear-gradient(135deg, rgba(8,12,25,0.95), rgba(12,18,35,0.98))', 
        border: '1px solid rgba(201,168,76,0.25)', 
        borderRadius: 16,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 20px 60px rgba(8,12,25,0.8), 0 0 40px rgba(201,168,76,0.1), inset 0 1px 0 rgba(201,168,76,0.15)'
      }}>
        <AnimatePresence mode="wait">
          {step === 0 && <Step1 key="s1" data={data} setData={setData} />}
          {step === 1 && <Step2 key="s2" data={data} setData={setData} />}
          {step === 2 && <Step3 key="s3" data={data} setData={setData} />}
          {step === 3 && <Step4 key="s4" data={data} wallet={wallet} />}
        </AnimatePresence>

        <div className="divider-gold mt-8" />

        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => step > 0 ? setStep(s => s - 1) : navigate('home')}
            className="btn-ghost flex items-center gap-2"
          >
            <ArrowLeft size={15} />
            {step === 0 ? 'Back' : 'Previous'}
          </button>

          <button
            onClick={handleNext}
            disabled={!canNext() || loading}
            className="btn-gold flex items-center gap-2"
            style={{ opacity: (!canNext() || loading) ? 0.5 : 1 }}
          >
            {loading ? 'Creating…' : step < 3 ? 'Continue' : 'Create Will'}
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
