import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, Users, Lock, ArrowRight, Bitcoin, Zap, Globe, CheckCircle, AlertCircle, ChevronRight, ExternalLink } from 'lucide-react';
import { PROTOCOL_STATS } from '../data/mockData';

const FEATURES = [
  { icon: Shield, title: 'Trustless by Design',    desc: 'Smart contracts enforce your wishes automatically. No banks. No lawyers. No intermediaries.' },
  { icon: Clock,  title: 'Inactivity Trigger',     desc: 'If you become inactive for your chosen period, your beneficiaries receive their inheritance.' },
  { icon: Users,  title: 'Multiple Beneficiaries', desc: 'Distribute your BTC to up to 5 beneficiaries with custom percentage allocations.' },
  { icon: Lock,   title: 'Pure Bitcoin L1',        desc: 'No bridges. No wrapped tokens. Real Bitcoin inheritance on-chain, forever.' },
];

const STEPS = [
  { num: 'I',   title: 'Create Your Will',  desc: 'Define your BTC amount, inactivity timer, and name your beneficiaries with precision.' },
  { num: 'II',  title: 'Stay Active',       desc: 'Periodically confirm your presence to keep the timer reset. One click is all it takes.' },
  { num: 'III', title: 'Legacy Secured',    desc: 'Upon inactivity, beneficiaries automatically receive their rightful inheritance.' },
];

const STATS = [
  { label: 'BTC Protected',   value: `${PROTOCOL_STATS.totalBtcLocked} ₿` },
  { label: 'Wills Created',   value: PROTOCOL_STATS.willsCreated },
  { label: 'Active Vaults',   value: PROTOCOL_STATS.activeVaults },
  { label: 'BTC Distributed', value: `${PROTOCOL_STATS.btcDistributed} ₿` },
];

const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

export default function HomePage({ navigate, will, onLoadDemo, wallet, isLiveMode }) {
  const [testResult, setTestResult] = useState(null);
  const [testing, setTesting] = useState(false);
  const [depositing, setDepositing] = useState(false);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Countdown to March 17
  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      const targetDate = new Date(2026, 2, 17, 0, 0, 0); // March 17, 2026 at midnight
      
      // Calculate days manually to ensure correct count
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const targetDay = new Date(2026, 2, 17);
      
      const daysUntilTarget = Math.floor((targetDay - today) / (1000 * 60 * 60 * 24));
      
      // Calculate remaining time in the current day
      const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
      const remainingToday = endOfToday - now;
      
      const hours = Math.floor(remainingToday / (1000 * 60 * 60));
      const minutes = Math.floor((remainingToday % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((remainingToday % (1000 * 60)) / 1000);
      
      setCountdown({ days: daysUntilTarget, hours, minutes, seconds });
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    
    return () => clearInterval(interval);
  }, []);

  // Auto-test contract on mount
  useEffect(() => {
    if (isLiveMode && window.SATOSHIWILL_REGISTRY_CONTRACT) {
      testContract();
    }
  }, []);

  const testContract = async () => {
    setTesting(true);
    setTestResult(null);

    const results = [];

    // Test Registry contract
    if (window.SATOSHIWILL_REGISTRY_CONTRACT) {
      try {
        const { getWillContract, callViewMethod, REGISTRY_ABI } = await import('../services/contractService');
        const contract = await getWillContract(window.SATOSHIWILL_REGISTRY_CONTRACT, REGISTRY_ABI);
        const result = await callViewMethod({ contract, methodName: 'getWillCount' });
        results.push(`✅ Registry: ${result.properties.count || 0} wills`);
      } catch (error) {
        results.push(`❌ Registry: ${error.message}`);
      }
    } else {
      results.push(`⚠️ Registry: Not deployed`);
    }

    // Test Vault contract
    if (window.SATOSHIWILL_VAULT_CONTRACT) {
      try {
        const { getWillContract, callViewMethod, VAULT_ABI } = await import('../services/contractService');
        const contract = await getWillContract(window.SATOSHIWILL_VAULT_CONTRACT, VAULT_ABI);
        
        // Test read method
        const balanceResult = await callViewMethod({ contract, methodName: 'getVaultBalance' });
        const balance = balanceResult.properties.balance || 0;
        
        results.push(`✅ Vault: ${balance} sats`);
      } catch (error) {
        results.push(`❌ Vault: ${error.message}`);
      }
    } else {
      results.push(`⚠️ Vault: Not deployed`);
    }

    // Test Inactivity contract
    if (window.SATOSHIWILL_INACTIVITY_CONTRACT) {
      try {
        const { getWillContract, callViewMethod, INACTIVITY_ABI } = await import('../services/contractService');
        const contract = await getWillContract(window.SATOSHIWILL_INACTIVITY_CONTRACT, INACTIVITY_ABI);
        
        // Test read method
        const activityResult = await callViewMethod({ contract, methodName: 'getLastActivity' });
        const lastBlock = activityResult.properties.block || 0;
        
        results.push(`✅ Inactivity: block ${lastBlock}`);
      } catch (error) {
        results.push(`❌ Inactivity: ${error.message}`);
      }
    } else {
      results.push(`⚠️ Inactivity: Not deployed`);
    }

    // Test Beneficiary contract
    if (window.SATOSHIWILL_BENEFICIARY_CONTRACT) {
      try {
        const { getWillContract, callViewMethod, BENEFICIARY_ABI } = await import('../services/contractService');
        const contract = await getWillContract(window.SATOSHIWILL_BENEFICIARY_CONTRACT, BENEFICIARY_ABI);
        
        // Test read method
        const beneficiaryResult = await callViewMethod({ contract, methodName: 'getBeneficiaryCount' });
        const count = beneficiaryResult.properties.count || 0;
        
        results.push(`✅ Beneficiary: ${count} beneficiaries`);
      } catch (error) {
        results.push(`❌ Beneficiary: ${error.message}`);
      }
    } else {
      results.push(`⚠️ Beneficiary: Not deployed`);
    }

    setTestResult({ 
      success: true, 
      message: results.join(' | ') 
    });
    setTesting(false);
  };

  const testVaultDeposit = async () => {
    if (!wallet?.connected) {
      alert('Please connect wallet first');
      return;
    }

    if (!window.SATOSHIWILL_VAULT_CONTRACT) {
      alert('Vault contract not deployed');
      return;
    }

    setDepositing(true);
    
    try {
      const { getWillContract, callWriteMethod, VAULT_ABI } = await import('../services/contractService');
      const contract = await getWillContract(window.SATOSHIWILL_VAULT_CONTRACT, VAULT_ABI);
      
      // Deposit 1000 sats (0.00001 BTC)
      const depositAmount = BigInt(1000);
      const result = await callWriteMethod({ 
        contract, 
        methodName: 'depositBTC', 
        args: [depositAmount],
        senderAddress: wallet.address 
      });
      
      if (result.ok) {
        alert(`✅ Deposit successful! TX: ${result.txid?.slice(0, 16)}...`);
        // Re-test to show new balance
        testContract();
      } else {
        alert(`❌ Deposit failed: ${result.error}`);
      }
    } catch (error) {
      alert(`❌ Deposit error: ${error.message}`);
    } finally {
      setDepositing(false);
    }
  };

  return (
    <div style={{ color: '#EDE8DC' }}>

      {/* ════════════════════ HERO ════════════════════ */}
      <section style={{ position: 'relative', minHeight: '94vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        {/* Radial glow */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(201,168,76,0.09) 0%, transparent 65%)',
        }} />
        {/* Subtle grid lines */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.35,
          backgroundImage: 'linear-gradient(rgba(201,168,76,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.06) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }} />

        <div style={{ position: 'relative', maxWidth: 960, margin: '0 auto', padding: '100px 24px', textAlign: 'center', width: '100%' }}>

          {/* Protocol badge */}
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 40,
              padding: '7px 18px', borderRadius: 99,
              background: 'linear-gradient(135deg, rgba(10,15,30,0.8), rgba(15,21,37,0.9))', border: '1px solid rgba(201,168,76,0.25)',
            }}
          >
            <Bitcoin size={12} style={{ color: '#C9A84C' }} />
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A84C' }}>
              Bitcoin L1 · Inheritance Protocol · OP_NET
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            style={{ fontFamily: 'Playfair Display, Georgia, serif', fontWeight: 500, lineHeight: 1.1, marginBottom: 28,
              fontSize: 'clamp(44px, 7.5vw, 88px)', color: '#EDE8DC', letterSpacing: '-0.02em',
            }}
          >
            Secure your{' '}
            <span style={{
              background: 'linear-gradient(135deg, #9A7422 0%, #C9A84C 40%, #E8CC72 60%, #C9A84C 100%)',
              backgroundSize: '200% 200%',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              animation: 'shimmer 4s ease-in-out infinite',
            }}>
              Bitcoin<br />legacy.
            </span>
          </motion.h1>

          {/* Countdown Timer */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              marginBottom: 32,
              padding: '16px 24px',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
            }}
            onClick={() => window.open('https://opnet.org/', '_blank')}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: '#8A8070', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
                Mainnet Launch Countdown
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#E8CC72', fontFamily: 'Inter, sans-serif' }}>
                {String(countdown.days).padStart(2, '0')}:{String(countdown.hours).padStart(2, '0')}:{String(countdown.minutes).padStart(2, '0')}:{String(countdown.seconds).padStart(2, '0')}
              </div>
              <div style={{ fontSize: 11, color: '#8A8070', marginTop: 4 }}>
                Days : Hours : Minutes : Seconds
              </div>
            </div>
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              paddingLeft: 20, borderLeft: '1px solid rgba(201,168,76,0.2)'
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#C9A84C', marginBottom: 2 }}>
                March 17, 2026
              </div>
              <div style={{ fontSize: 10, color: '#8A8070', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 4 }}>
                Mainnet Launch
                <ExternalLink size={10} style={{ color: '#C9A84C' }} />
              </div>
            </div>
          </motion.div>

          {/* Subheadline */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
            style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.75, color: '#8A8070', maxWidth: 560, margin: '0 auto 48px', letterSpacing: '0.01em' }}
          >
            The first Bitcoin inheritance protocol. Create a digital will, lock your BTC,
            and let smart contracts ensure your family receives it — automatically, trustlessly, forever.
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
            style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 14 }}
          >
            <button className="btn-gold" onClick={() => navigate('create')} style={{ padding: '14px 36px', fontSize: 12 }}>
              Create Your Will
              <ArrowRight size={15} />
            </button>
            {!will ? (
              <button className="btn-ghost" onClick={onLoadDemo} style={{ padding: '13px 28px', fontSize: 12 }}>
                View Demo Vault
              </button>
            ) : (
              <button className="btn-ghost" onClick={() => navigate('vault')} style={{ padding: '13px 28px', fontSize: 12 }}>
                Open My Vault
                <ChevronRight size={14} />
              </button>
            )}
          </motion.div>

          {/* Trust labels */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}
            style={{ marginTop: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
          >
            {['No Bridges', 'No Custodians', 'Pure Bitcoin Logic', 'Fully On-Chain'].map((t, i) => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#4A4438', fontWeight: 700 }}>{t}</span>
                {i < 3 && <span style={{ fontSize: 10, color: '#2A2418' }}>·</span>}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ════════════════════ STATS ════════════════════ */}
      <section style={{ borderTop: '1px solid rgba(201,168,76,0.08)', borderBottom: '1px solid rgba(201,168,76,0.08)', background: 'linear-gradient(135deg, rgba(10,15,30,0.8), rgba(15,21,37,0.9))' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '40px 24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {STATS.map(({ label, value }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <p style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 28, fontWeight: 500, color: '#C9A84C', marginBottom: 6 }}>
                  {value}
                </p>
                <p style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5A5040' }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════ HOW IT WORKS ════════════════════ */}
      <section style={{ padding: '120px 24px', maxWidth: 960, margin: '0 auto' }}>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>

          <motion.div variants={fade} style={{ textAlign: 'center', marginBottom: 72 }}>
            <div className="ornament" style={{ maxWidth: 240, margin: '0 auto 20px' }}>The Process</div>
            <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 500, color: '#EDE8DC' }}>
              Three steps to eternal legacy.
            </h2>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
            {STEPS.map((step, i) => (
              <motion.div key={step.num} variants={fade} style={{ position: 'relative' }}>
                {i < 2 && (
                  <div style={{ position: 'absolute', top: 28, left: '60%', width: '80%', height: 1,
                    background: 'linear-gradient(90deg, rgba(201,168,76,0.2), transparent)',
                    display: window.innerWidth > 640 ? 'block' : 'none',
                  }} />
                )}
                <div style={{ padding: '40px 32px', background: 'linear-gradient(135deg, rgba(10,15,30,0.9), rgba(15,21,37,0.95))', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 20, height: '100%' }}>
                  <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 52, fontWeight: 700, marginBottom: 20, lineHeight: 1,
                    color: 'transparent', WebkitTextStroke: '1px rgba(201,168,76,0.2)',
                  }}>
                    {step.num}
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 20, fontWeight: 500, marginBottom: 12, color: '#EDE8DC' }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: 13, lineHeight: 1.8, color: '#7A7060', fontWeight: 300 }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ════════════════════ FEATURES ════════════════════ */}
      <section style={{ padding: '100px 24px', borderTop: '1px solid rgba(201,168,76,0.06)', background: 'linear-gradient(135deg, rgba(10,15,30,0.7), rgba(15,21,37,0.8))' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}>

            <motion.div variants={fade} style={{ textAlign: 'center', marginBottom: 72 }}>
              <div className="ornament" style={{ maxWidth: 200, margin: '0 auto 20px' }}>Why SatoshiWill</div>
              <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 500, color: '#EDE8DC' }}>
                Built for permanence.
              </h2>
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <motion.div key={title} variants={fade}
                  style={{ display: 'flex', gap: 20, padding: '32px 28px', background: 'linear-gradient(135deg, rgba(10,15,30,0.9), rgba(15,21,37,0.95))', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 16 }}
                >
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.15)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={17} style={{ color: '#C9A84C' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 15, fontWeight: 500, color: '#EDE8DC', marginBottom: 8, letterSpacing: '-0.01em' }}>{title}</h3>
                    <p style={{ fontSize: 13, lineHeight: 1.8, color: '#7A7060', fontWeight: 300 }}>{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ════════════════════ TECH PILLS ════════════════════ */}
      <section style={{ padding: '60px 24px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          {[
            { icon: Bitcoin, label: 'Bitcoin L1'       },
            { icon: Globe,   label: 'OP_NET Protocol'  },
            { icon: Zap,     label: 'Smart Contracts'  },
            { icon: Lock,    label: 'Non-Custodial'    },
            { icon: Shield,  label: 'Trustless Logic'  },
          ].map(({ icon: Icon, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '7px 16px', borderRadius: 99,
              background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.1)', }}>
              <Icon size={12} style={{ color: '#C9A84C' }} />
              <span style={{ fontSize: 11, letterSpacing: '0.06em', color: '#7A7060' }}>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════ BOTTOM CTA ════════════════════ */}
      <section style={{ padding: '120px 24px', textAlign: 'center', borderTop: '1px solid rgba(201,168,76,0.06)' }}>
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ maxWidth: 600, margin: '0 auto' }}
        >
          <div className="ornament" style={{ maxWidth: 180, margin: '0 auto 32px' }}>Begin</div>
          <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(32px, 5vw, 56px)', fontWeight: 500, color: '#EDE8DC', marginBottom: 20, lineHeight: 1.15 }}>
            Your Bitcoin deserves a will.
          </h2>
          <p style={{ fontSize: 15, color: '#7A7060', fontWeight: 300, lineHeight: 1.8, marginBottom: 44 }}>
            Don't let your legacy disappear. Create a trustless inheritance plan today — it takes less than five minutes.
          </p>
          <button className="btn-gold" onClick={() => navigate('create')} style={{ padding: '15px 44px', fontSize: 12 }}>
            Create Your Will Now
            <ArrowRight size={15} />
          </button>
        </motion.div>
      </section>

    </div>
  );
}
