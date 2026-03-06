import { useState, useEffect, useRef } from 'react';
import { Wallet, Shield, BookOpen, Home, ChevronDown, Gem } from 'lucide-react';
import { formatAddress } from '../data/mockData';

const NAV_ITEMS = [
  { id: 'home',          label: 'Home'         },
  { id: 'vault',         label: 'My Vault'     },
  { id: 'beneficiaries', label: 'Beneficiaries'},
  { id: 'guide',         label: 'Guide'        },
];

export default function Header({ wallet, walletLoading, onConnect, onDisconnect, currentPage, navigate, hasWill }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [btcPrice, setBtcPrice] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false);
    };
    if (dropdownOpen) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [dropdownOpen]);

  // Fetch Bitcoin price
  useEffect(() => {
    const fetchBTCPrice = async () => {
      try {
        const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd');
        const data = await response.json();
        setBtcPrice(data.bitcoin.usd);
      } catch (error) {
        console.error('Failed to fetch BTC price:', error);
      }
    };

    fetchBTCPrice();
    const interval = setInterval(fetchBTCPrice, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <header style={{
      background: scrolled ? 'rgba(10,15,30,0.97)' : 'rgba(10,15,30,0.85)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderBottom: '1px solid rgba(201,168,76,0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      transition: 'background 0.3s ease',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>

        {/* ── Logo ── */}
        <button 
          onClick={() => window.location.reload()} 
          style={{ 
            background: 'none', 
            border: 'none', 
            cursor: 'pointer', 
            padding: 0, 
            display: 'flex', 
            alignItems: 'center', 
            gap: 10,
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <div style={{
            width: 34, height: 34, borderRadius: 8, flexShrink: 0,
            background: 'linear-gradient(135deg, #7A5C18, #C9A84C)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 16px rgba(201,168,76,0.25)',
            animation: 'pulse 2s ease-in-out infinite',
          }}>
            <Shield size={15} color="#050505" strokeWidth={2.5} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 18, fontWeight: 600, color: '#EDE8DC', letterSpacing: '-0.01em' }}>
              Satoshi<span style={{
                color: '#C9A84C',
                background: 'linear-gradient(45deg, #9A7422, #C9A84C, #E8CC72, #C9A84C)',
                backgroundSize: '200% 200%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'shimmer 3s ease-in-out infinite'
              }}>Will</span>
            </span>
            <span style={{ 
              fontSize: 10, 
              letterSpacing: '0.15em', 
              color: '#E8CC72', 
              textTransform: 'uppercase', 
              marginTop: 1,
              fontWeight: 700,
              textShadow: '0 1px 2px rgba(0,0,0,0.3)'
            }}>
              Bitcoin Heritage
            </span>
          </div>
        </button>

        {/* ── Nav ── */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 2 }} className="hidden md:flex">
          {NAV_ITEMS.map(({ id, label }) => {
            const active = currentPage === id;
            return (
              <button key={id} onClick={() => navigate(id)} style={{
                background: active ? 'linear-gradient(135deg, rgba(201,168,76,0.2), rgba(232,204,114,0.15))' : 'transparent',
                color: active ? '#F0EAD6' : '#7A7060',
                border: active ? '1px solid rgba(201,168,76,0.3)' : '1px solid transparent',
                padding: '8px 20px',
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                borderRadius: 8,
                boxShadow: active ? '0 4px 12px rgba(201,168,76,0.2), inset 0 1px 0 rgba(255,255,255,0.1)' : 'none',
              }}
              onMouseEnter={e => { if (!active) { e.currentTarget.style.color = '#C9A84C'; }}}
              onMouseLeave={e => { if (!active) { e.currentTarget.style.color = '#7A7060'; }}}
              >
                {label}
              </button>
            );
          })}
        </nav>

        {/* ── Right actions ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Bitcoin Price */}
          {btcPrice && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '6px 12px',
              background: 'linear-gradient(135deg, rgba(201,168,76,0.15), rgba(232,204,114,0.1))',
              border: '1px solid rgba(201,168,76,0.25)',
              borderRadius: 8,
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}>
              <span style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#E8CC72',
                letterSpacing: '0.05em',
                textShadow: '0 1px 2px rgba(0,0,0,0.3)',
              }}>
                ${btcPrice.toLocaleString()}
              </span>
              <span style={{
                fontSize: 10,
                fontWeight: 600,
                color: '#C9A84C',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}>
                BTC
              </span>
            </div>
          )}
          
          {!hasWill && (
            <button onClick={() => navigate('create')} className="btn-gold" style={{ padding: '9px 20px', fontSize: 11 }}>
              Create Will
            </button>
          )}

          {wallet.connected ? (
            <div style={{ position: 'relative' }} ref={dropdownRef}>
              <button onClick={() => setDropdownOpen(o => !o)} style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px',
                background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.15)',
                borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s ease',
              }}>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#5dca8a', boxShadow: '0 0 8px rgba(93,202,138,0.6)', flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: '#C9A84C', fontWeight: 500, letterSpacing: '0.04em' }} className="hidden sm:inline">
                  {formatAddress(wallet.address)}
                </span>
                <ChevronDown size={12} style={{ color: '#6A6050', transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
              </button>

              {dropdownOpen && (
                <div style={{
                  position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                  background: 'rgba(10,9,7,0.98)', border: '1px solid rgba(201,168,76,0.12)',
                  borderRadius: 12, boxShadow: '0 16px 48px rgba(0,0,0,0.8)', minWidth: 210, zIndex: 200, overflow: 'hidden',
                }}>
                  <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(201,168,76,0.08)' }}>
                    <p style={{ fontSize: 10, letterSpacing: '0.12em', color: '#6A6050', textTransform: 'uppercase', marginBottom: 4 }}>Connected Wallet</p>
                    <p style={{ fontSize: 12, fontFamily: 'monospace', color: '#EDE8DC' }}>{formatAddress(wallet.address)}</p>
                  </div>
                  <button onClick={() => { onDisconnect(); setDropdownOpen(false); }} style={{
                    width: '100%', textAlign: 'left', padding: '12px 16px', background: 'none',
                    border: 'none', cursor: 'pointer', fontSize: 12, color: '#e88a8a',
                    letterSpacing: '0.04em', transition: 'background 0.15s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(180,40,40,0.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    Disconnect
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={onConnect} disabled={walletLoading} className="btn-ghost" style={{ padding: '9px 18px', fontSize: 11, display: 'flex', alignItems: 'center', gap: 7 }}>
              <Wallet size={13} />
              {walletLoading ? 'Connecting…' : 'Connect Wallet'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
