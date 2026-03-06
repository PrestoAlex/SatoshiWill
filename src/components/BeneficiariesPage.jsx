import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Save, ArrowLeft, Users, AlertCircle, Check } from 'lucide-react';
import { COLOR_PALETTE, btcToUsd, formatAddress } from '../data/mockData';

function BeneficiaryCard({ ben, index, onChange, onRemove, canRemove, btcTotal }) {
  const benBtc = btcTotal ? ((ben.sharePct / 100) * btcTotal).toFixed(6) : null;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      style={{
        padding: '20px',
        background: 'linear-gradient(135deg, rgba(8,12,25,0.95), rgba(12,18,35,0.98))',
        border: '1px solid rgba(201,168,76,0.25)',
        borderRadius: 16,
        marginBottom: 16,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 20px 60px rgba(8,12,25,0.8), 0 0 40px rgba(201,168,76,0.1), inset 0 1px 0 rgba(201,168,76,0.15)'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: ben.color || COLOR_PALETTE[index % COLOR_PALETTE.length],
            color: '#050505',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, fontWeight: 600,
          }}>
            {ben.name ? ben.name[0].toUpperCase() : (index + 1)}
          </div>
          <div>
            <p style={{ fontSize: 14, fontWeight: 500, color: '#EDE8DC', marginBottom: 2 }}>
              {ben.name || `Beneficiary ${index + 1}`}
            </p>
            {benBtc && (
              <p style={{ fontSize: 11, color: '#7A7060' }}>
                Receives {benBtc} ₿ ({ben.sharePct}%)
              </p>
            )}
          </div>
        </div>
        {canRemove && (
          <button
            onClick={() => onRemove(index)}
            style={{
              padding: '8px',
              borderRadius: 8,
              background: 'rgba(180,50,50,0.08)',
              border: '1px solid rgba(180,50,50,0.15)',
              color: '#8a5050',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(180,50,50,0.15)'; e.currentTarget.style.color = '#e88a8a'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(180,50,50,0.08)'; e.currentTarget.style.color = '#8a5050'; }}
          >
            <Trash2 size={14} />
          </button>
        )}
      </div>

      {/* Form fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <div>
            <span className="input-label">Name (optional)</span>
            <input
              className="input-field"
              placeholder="Alice"
              value={ben.name}
              onChange={e => onChange(index, 'name', e.target.value)}
            />
          </div>
          <div>
            <span className="input-label">Share: <span style={{ color: '#C9A84C' }}>{ben.sharePct}%</span></span>
            <div style={{ position: 'relative' }}>
              <input
                type="number"
                min={1}
                max={99}
                className="input-field"
                style={{ paddingRight: 28 }}
                value={ben.sharePct}
                onChange={e => onChange(index, 'sharePct', Math.min(99, Math.max(1, parseInt(e.target.value) || 1)))}
              />
              <span style={{
                position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                fontSize: 12, color: '#C9A84C',
              }}>%</span>
            </div>
          </div>
        </div>

        <div>
          <span className="input-label">Bitcoin address</span>
          <input
            className="input-field"
            style={{ fontFamily: 'monospace', fontSize: 13 }}
            placeholder="opt1... or bc1p..."
            value={ben.address}
            onChange={e => onChange(index, 'address', e.target.value)}
          />
          {ben.address && ben.address.length > 8 && (
            <p style={{ marginTop: 4, fontSize: 11, color: '#5A5040' }}>
              {formatAddress(ben.address)}
            </p>
          )}
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span style={{ fontSize: 11, color: '#5A5040' }}>Share allocation</span>
          </div>
          <input
            type="range"
            min={1}
            max={99}
            value={ben.sharePct}
            onChange={e => onChange(index, 'sharePct', parseInt(e.target.value))}
            style={{ width: '100%', accentColor: ben.color || '#C9A84C', cursor: 'pointer' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function BeneficiariesPage({ will, beneficiaries: initialBeneficiaries, navigate, onSave }) {
  const [list,  setList]  = useState(() => (initialBeneficiaries || []).map(b => ({ ...b })));
  const [saved, setSaved] = useState(false);

  const total    = list.reduce((s, b) => s + b.sharePct, 0);
  const isValid  = total === 100 && list.length > 0;
  const btcTotal = will?.btcAmount || 0;

  const add = () => {
    if (list.length >= 5) return;
    setList(l => [
      ...l,
      {
        id:       `b_${Date.now()}`,
        name:     '',
        address:  '',
        sharePct: Math.max(1, 100 - total),
        color:    COLOR_PALETTE[l.length % COLOR_PALETTE.length],
      },
    ]);
  };

  const remove = (idx) => setList(l => l.filter((_, i) => i !== idx));

  const change = (idx, field, val) =>
    setList(l => l.map((b, i) => i === idx ? { ...b, [field]: val } : b));

  const handleSave = () => {
    if (!isValid) return;
    onSave(list);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 20px', lineHeight: 1.6 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
        <button
          onClick={() => navigate('vault')}
          style={{
            padding: '10px',
            borderRadius: 8,
            background: 'rgba(201,168,76,0.08)',
            border: '1px solid rgba(201,168,76,0.15)',
            color: '#C9A84C',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.12)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.08)'; }}
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h1 style={{ 
            fontFamily: 'Playfair Display, Georgia, serif', 
            fontSize: 28, 
            fontWeight: 500, 
            color: '#C9A84C', 
            marginBottom: 6,
            background: 'linear-gradient(45deg, #9A7422, #C9A84C, #E8CC72, #C9A84C)',
            backgroundSize: '250% 250%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'shimmer 3s ease-in-out infinite'
          }}>
            Beneficiaries
          </h1>
          <p style={{ fontSize: 14, color: '#8A8070', lineHeight: 1.5 }}>
            Manage who will inherit your Bitcoin and their share of the vault.
          </p>
        </div>
      </div>

      {/* Allocation summary card */}
      <div style={{
        padding: '24px 20px',
        background: 'linear-gradient(135deg, rgba(8,12,25,0.95), rgba(12,18,35,0.98))',
        border: '1px solid rgba(201,168,76,0.25)',
        borderRadius: 16,
        marginBottom: 32,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 20px 60px rgba(8,12,25,0.8), 0 0 40px rgba(201,168,76,0.1), inset 0 1px 0 rgba(201,168,76,0.15)'
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Users size={16} style={{ color: '#C9A84C' }} />
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#8A8070' }}>
              Allocation Overview
            </span>
          </div>
          <span style={{
            fontSize: 13, fontWeight: 600,
            color: total === 100 ? '#5dca8a' : total > 100 ? '#e88a8a' : '#C9A84C',
          }}>
            {total}% / 100%
          </span>
        </div>

        {/* Multi-color bar */}
        <div style={{
          height: 8, borderRadius: 99, background: 'rgba(255,255,255,0.06)',
          overflow: 'hidden', marginBottom: 16,
        }}>
          {list.map((b, i) => (
            <div
              key={b.id || i}
              title={`${b.name || `Beneficiary ${i+1}`}: ${b.sharePct}%`}
              style={{
                height: '100%',
                width: `${b.sharePct}%`,
                background: b.color || COLOR_PALETTE[i % COLOR_PALETTE.length],
                transition: 'width 0.3s ease',
              }}
            />
          ))}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          {list.map((b, i) => (
            <div key={b.id || i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#7A7060' }}>
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: b.color || COLOR_PALETTE[i % COLOR_PALETTE.length],
              }} />
              <span>{b.name || `#${i + 1}`} — {b.sharePct}%</span>
            </div>
          ))}
        </div>

        {btcTotal > 0 && (
          <>
            <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.2), transparent)', margin: '16px 0' }} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, textAlign: 'center' }}>
              {list.map((b, i) => (
                <div key={b.id || i}>
                  <p style={{ fontSize: 11, fontWeight: 500, color: '#8A8070', marginBottom: 4 }}>
                    {b.name || `#${i + 1}`}
                  </p>
                  <p style={{ fontSize: 12, fontWeight: 600, color: '#E8CC72' }}>
                    {((b.sharePct / 100) * btcTotal).toFixed(6)} ₿
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Validation message */}
      {total !== 100 && list.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px',
            borderRadius: 12, marginBottom: 24,
            background: total > 100 ? 'rgba(180,50,50,0.08)' : 'rgba(201,168,76,0.06)',
            border: total > 100 ? '1px solid rgba(180,50,50,0.2)' : '1px solid rgba(201,168,76,0.15)',
          }}
        >
          <AlertCircle size={14} style={{ color: total > 100 ? '#e88a8a' : '#C9A84C', flexShrink: 0 }} />
          <p style={{ fontSize: 12, color: total > 100 ? '#e88a8a' : '#C9A84C', lineHeight: 1.5 }}>
            {total > 100
              ? `Over-allocated by ${total - 100}% — reduce shares to reach exactly 100%.`
              : `Under-allocated by ${100 - total}% — add more shares to reach exactly 100%.`}
          </p>
        </motion.div>
      )}

      {/* Beneficiary cards */}
      <div style={{ marginBottom: 32 }}>
        {list.map((ben, i) => (
          <div key={ben.id || i} style={{ marginBottom: 20 }}>
            <BeneficiaryCard
              ben={ben}
              index={i}
              onChange={change}
              onRemove={remove}
              canRemove={list.length > 1}
              btcTotal={btcTotal}
            />
          </div>
        ))}
      </div>

      {/* Add button */}
      {list.length < 5 && (
        <button
          onClick={add}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            padding: '16px', borderRadius: 12, marginBottom: 32,
            background: 'transparent', border: '1px dashed rgba(201,168,76,0.2)', color: '#7A7060',
            fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; e.currentTarget.style.color = '#C9A84C'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'; e.currentTarget.style.color = '#7A7060'; }}
        >
          <Plus size={15} />
          Add Beneficiary ({list.length}/5)
        </button>
      )}

      {/* Validation message */}
      {total !== 100 && list.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px',
            borderRadius: 12, marginBottom: 24,
            background: total > 100 ? 'rgba(180,50,50,0.08)' : 'rgba(201,168,76,0.06)',
            border: total > 100 ? '1px solid rgba(180,50,50,0.2)' : '1px solid rgba(201,168,76,0.15)',
          }}
        >
          <AlertCircle size={14} style={{ color: total > 100 ? '#e88a8a' : '#C9A84C', flexShrink: 0 }} />
          <p style={{ fontSize: 12, color: total > 100 ? '#e88a8a' : '#C9A84C', lineHeight: 1.5 }}>
            {total > 100
              ? `Over-allocated by ${total - 100}% — reduce shares to reach exactly 100%.`
              : `Under-allocated by ${100 - total}% — add more shares to reach exactly 100%.`}
          </p>
        </motion.div>
      )}

      {/* Save button */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 12, marginBottom: 24 }}>
        <button onClick={() => navigate('vault')} className="btn-ghost" style={{ padding: '10px 20px', fontSize: 12 }}>
          Cancel
        </button>
        <button
          onClick={handleSave}
          disabled={!isValid}
          className="btn-gold"
          style={{ padding: '10px 24px', fontSize: 12, opacity: !isValid ? 0.5 : 1, display: 'flex', alignItems: 'center', gap: 8 }}
        >
          {saved ? <Check size={15} /> : <Save size={15} />}
          {saved ? 'Saved!' : 'Save Beneficiaries'}
        </button>
      </div>

      <p style={{ textAlign: 'center', fontSize: 11, color: '#6A6050', marginTop: 16 }}>
        Up to 5 beneficiaries · Shares must total exactly 100%
      </p>
    </div>
  );
}
