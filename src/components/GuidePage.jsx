import { motion } from 'framer-motion';
import { Shield, Clock, Users, Lock, Bitcoin, Zap, Globe, CheckCircle, AlertCircle, ArrowRight, BookOpen, TrendingUp, Award, Heart, Target } from 'lucide-react';

const fade = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };

export default function GuidePage() {
  return (
    <div style={{ color: '#EDE8DC', maxWidth: 900, margin: '0 auto', padding: '80px 24px' }}>
      
      {/* Hero Section */}
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 32,
            padding: '12px 24px', borderRadius: 99,
            background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(232,204,114,0.1))',
            border: '1px solid rgba(201,168,76,0.25)',
          }}>
            <BookOpen size={16} style={{ color: '#E8CC72' }} />
            <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#E8CC72' }}>
              Complete Guide
            </span>
          </div>
          
          <h1 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 'clamp(42px, 6vw, 72px)',
            fontWeight: 600,
            lineHeight: 1.1,
            marginBottom: 32,
            background: 'linear-gradient(45deg, #C9A84C, #E8CC72, #FFD700, #C9A84C)',
            backgroundSize: '300% 300%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            animation: 'shimmer 4s ease-in-out infinite'
          }}>
            Secure Your Bitcoin Legacy
          </h1>
          
          <p style={{ fontSize: 18, lineHeight: 1.8, color: '#8A8070', maxWidth: 600, margin: '0 auto' }}>
            The revolutionary Bitcoin inheritance protocol that ensures your digital assets go to the right people, 
            automatically and trustlessly. No lawyers, no intermediaries, just pure Bitcoin logic.
          </p>
        </div>
      </motion.div>

      {/* What is SatoshiWill */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: 100 }}>
        <motion.div variants={fade}>
          <h2 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 42,
            fontWeight: 600,
            color: '#C9A84C',
            marginBottom: 24,
            textAlign: 'center'
          }}>
            What is SatoshiWill?
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: '#8A8070', textAlign: 'center', maxWidth: 700, margin: '0 auto 48px' }}>
            SatoshiWill is the first Bitcoin inheritance protocol built on OP_NET that allows you to create 
            a digital will, lock your Bitcoin, and ensure automatic distribution to your beneficiaries 
            when you become inactive.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32 }}>
          {[
            {
              icon: Shield,
              title: 'Trustless by Design',
              desc: 'Smart contracts enforce your wishes automatically. No human intervention, no corruption, no delays.',
              color: '#C9A84C'
            },
            {
              icon: Lock,
              title: 'Pure Bitcoin L1',
              desc: 'No bridges, no wrapped tokens, no custodial risks. Real Bitcoin on the original blockchain.',
              color: '#E8CC72'
            },
            {
              icon: Clock,
              title: 'Inactivity Trigger',
              desc: 'Automatically activates when you fail to confirm activity within your chosen timeframe.',
              color: '#9A7A30'
            },
            {
              icon: Users,
              title: 'Multiple Beneficiaries',
              desc: 'Distribute your BTC to up to 5 beneficiaries with custom percentage allocations.',
              color: '#C9A84C'
            }
          ].map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div key={title} variants={fade} style={{
              padding: '32px',
              background: 'linear-gradient(135deg, rgba(8,12,25,0.9), rgba(12,18,35,0.95))',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 20,
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(8,12,25,0.8), 0 0 40px rgba(201,168,76,0.1), inset 0 1px 0 rgba(201,168,76,0.15)'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(232,204,114,0.1))',
                  border: '1px solid rgba(201,168,76,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 600, color: '#EDE8DC', marginBottom: 12 }}>{title}</h3>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: '#8A8070' }}>{desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Benefits */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: 100 }}>
        <motion.div variants={fade}>
          <h2 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 42,
            fontWeight: 600,
            color: '#C9A84C',
            marginBottom: 24,
            textAlign: 'center'
          }}>
            Why Choose SatoshiWill?
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {[
            {
              icon: Target,
              title: 'Zero Trust Required',
              desc: 'No need to trust lawyers, banks, or family members. Mathematics guarantees execution.',
              benefit: 'Complete Security'
            },
            {
              icon: TrendingUp,
              title: 'Bitcoin Only',
              desc: 'No stablecoins, no wrapped tokens. Pure Bitcoin inheritance on L1.',
              benefit: 'Maximum Value'
            },
            {
              icon: Heart,
              title: 'Family Protection',
              desc: 'Ensure your loved ones receive their inheritance without legal battles.',
              benefit: 'Peace of Mind'
            },
            {
              icon: Zap,
              title: 'Instant Execution',
              desc: 'Smart contracts execute immediately when conditions are met.',
              benefit: 'No Delays'
            },
            {
              icon: Globe,
              title: 'Borderless',
              desc: 'Works anywhere in the world. No jurisdiction limitations.',
              benefit: 'Global Access'
            },
            {
              icon: Award,
              title: 'Cost Effective',
              desc: 'One-time setup fee. No recurring charges or legal fees.',
              benefit: 'Economical'
            }
          ].map(({ icon: Icon, title, desc, benefit }, i) => (
            <motion.div key={title} variants={fade} style={{
              padding: '28px',
              background: 'linear-gradient(135deg, rgba(8,12,25,0.9), rgba(12,18,35,0.95))',
              border: '1px solid rgba(201,168,76,0.2)',
              borderRadius: 20,
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 20px 60px rgba(8,12,25,0.8), 0 0 40px rgba(201,168,76,0.1), inset 0 1px 0 rgba(201,168,76,0.15)',
              textAlign: 'center'
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16,
                background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(232,204,114,0.1))',
                border: '1px solid rgba(201,168,76,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px'
              }}>
                <Icon size={24} style={{ color: '#E8CC72' }} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#EDE8DC', marginBottom: 12 }}>{title}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: '#8A8070', marginBottom: 16 }}>{desc}</p>
              <div style={{
                display: 'inline-block', padding: '6px 12px', borderRadius: 99,
                background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.25)'
              }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#E8CC72', letterSpacing: '0.05em' }}>
                  {benefit}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Future Perspective */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: 100 }}>
        <motion.div variants={fade}>
          <h2 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 42,
            fontWeight: 600,
            color: '#C9A84C',
            marginBottom: 24,
            textAlign: 'center'
          }}>
            Future Perspective
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: '#8A8070', textAlign: 'center', maxWidth: 700, margin: '0 auto 48px' }}>
            SatoshiWill is not just a product—it's the foundation for a new era of digital inheritance on Bitcoin.
          </p>
        </motion.div>

        <div style={{
          padding: '48px',
          background: 'linear-gradient(135deg, rgba(8,12,25,0.95), rgba(12,18,35,0.98))',
          border: '1px solid rgba(201,168,76,0.25)',
          borderRadius: 24,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 20px 60px rgba(8,12,25,0.8), 0 0 40px rgba(201,168,76,0.1), inset 0 1px 0 rgba(201,168,76,0.15)'
        }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 48 }}>
            <div>
              <h3 style={{ fontSize: 24, fontWeight: 600, color: '#E8CC72', marginBottom: 20 }}>Roadmap</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                  'Q1 2026: Mainnet Launch',
                  'Q2 2026: Multi-signature Support',
                  'Q3 2026: DeFi Integration',
                  'Q4 2026: Mobile App Release',
                  'Q1 2027: Cross-chain Inheritance',
                  'Q2 2027: DAO Governance'
                ].map((item, i) => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: i < 2 ? '#5dca8a' : '#C9A84C',
                      boxShadow: `0 0 12px ${i < 2 ? 'rgba(93,202,138,0.4)' : 'rgba(201,168,76,0.4)'}`
                    }} />
                    <span style={{ fontSize: 14, color: i < 2 ? '#5dca8a' : '#8A8070' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 style={{ fontSize: 24, fontWeight: 600, color: '#E8CC72', marginBottom: 20 }}>Vision</h3>
              <p style={{ fontSize: 14, lineHeight: 1.8, color: '#8A8070', marginBottom: 24 }}>
                We envision a world where digital assets are passed down generations as seamlessly as physical property. 
                SatoshiWill will become the standard for Bitcoin inheritance, expanding to support all digital assets 
                and becoming the backbone of digital estate planning.
              </p>
              <div style={{
                display: 'flex', flexWrap: 'wrap', gap: 12,
                padding: '20px',
                background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 12
              }}>
                {[
                  '10M+ BTC Protected',
                  '100K+ Families Served',
                  '50+ Countries',
                  '$1B+ Assets Secured'
                ].map((stat) => (
                  <div key={stat} style={{
                    padding: '8px 16px', borderRadius: 8,
                    background: 'rgba(8,12,25,0.8)', border: '1px solid rgba(201,168,76,0.15)'
                  }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#E8CC72' }}>{stat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Instructions */}
      <motion.section variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <motion.div variants={fade}>
          <h2 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 42,
            fontWeight: 600,
            color: '#C9A84C',
            marginBottom: 24,
            textAlign: 'center'
          }}>
            How to Get Started
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.8, color: '#8A8070', textAlign: 'center', maxWidth: 700, margin: '0 auto 48px' }}>
            Creating your Bitcoin inheritance plan takes less than 5 minutes. Follow these simple steps:
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {[
            { step: '1', title: 'Connect Wallet', desc: 'Connect your OP_NET wallet to secure your inheritance plan.' },
            { step: '2', title: 'Create Will', desc: 'Set your BTC amount, inactivity timer, and beneficiaries.' },
            { step: '3', title: 'Lock Bitcoin', desc: 'Transfer BTC to the smart contract vault.' },
            { step: '4', title: 'Stay Active', desc: 'Periodically confirm activity to keep your will active.' }
          ].map(({ step, title, desc }, i) => (
            <motion.div key={title} variants={fade} style={{ textAlign: 'center' }}>
              <div style={{
                width: 60, height: 60, borderRadius: '50%',
                background: 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(232,204,114,0.15))',
                border: '2px solid rgba(201,168,76,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px',
                fontSize: 24, fontWeight: 700, color: '#E8CC72'
              }}>
                {step}
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: '#EDE8DC', marginBottom: 12 }}>{title}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: '#8A8070' }}>{desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fade} style={{ textAlign: 'center', marginTop: 48 }}>
          <button 
            onClick={() => window.location.href = '/create'}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 12,
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #B99534 0%, #E3C86A 100%)',
              border: '1px solid rgba(227,200,106,0.55)',
              borderRadius: 12,
              color: '#15120A',
              fontSize: 14, fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 14px 34px rgba(201,168,76,0.22)',
              transform: 'translateY(-1px)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 18px 40px rgba(201,168,76,0.3)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 14px 34px rgba(201,168,76,0.22)';
            }}
          >
            Create Your Will Now
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </motion.section>
    </div>
  );
}
