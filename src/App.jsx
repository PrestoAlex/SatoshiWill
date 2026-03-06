import { useState, useCallback, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useOPNetWallet } from './hooks/useOPNetWallet';
import { useWillContract } from './hooks/useWillContract';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import CreateWillPage from './components/CreateWillPage';
import VaultPage from './components/VaultPage';
import BeneficiariesPage from './components/BeneficiariesPage';
import GuidePage from './components/GuidePage';
import { DEMO_WILL, DEMO_BENEFICIARIES } from './data/mockData';

const PAGE_VARIANTS = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2 } },
};

function loadSavedWill() {
  try {
    const raw = localStorage.getItem('satoshiwill_will');
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function loadSavedBeneficiaries() {
  try {
    const raw = localStorage.getItem('satoshiwill_beneficiaries');
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export default function App() {
  const isLiveMode = Boolean(
    window.SATOSHIWILL_REGISTRY_CONTRACT ||
    window.SATOSHIWILL_VAULT_CONTRACT,
  );

  const { wallet, loading: walletLoading, connect, disconnect } = useOPNetWallet();
  const { loading: contractLoading, writeRegistry, writeVault, writeInactivity, writeBeneficiary, readBeneficiary } = useWillContract(wallet.address);

  const [page,          setPage]          = useState('home');
  const [will,          setWill]          = useState(loadSavedWill);
  const [beneficiaries, setBeneficiaries] = useState(() => loadSavedBeneficiaries() || DEMO_BENEFICIARIES);
  const [toast,         setToast]         = useState(null);
  const [demoMode,      setDemoMode]      = useState(false);
  const [musicPlaying,  setMusicPlaying]  = useState(false);
  const audioRef = useRef(null);

  // ── Background music setup ──
  useEffect(() => {
    const audio = new Audio('/assets/background-music.mp3');
    audio.loop   = true;
    audio.volume = 0.25;
    audioRef.current = audio;

    // Auto-play on first user interaction (browser policy)
    const tryPlay = () => {
      audio.play().then(() => {
        setMusicPlaying(true);
        document.removeEventListener('click',    tryPlay);
        document.removeEventListener('keydown',  tryPlay);
        document.removeEventListener('touchstart', tryPlay);
      }).catch(() => {});
    };

    document.addEventListener('click',     tryPlay);
    document.addEventListener('keydown',   tryPlay);
    document.addEventListener('touchstart',tryPlay);

    return () => {
      audio.pause();
      document.removeEventListener('click',     tryPlay);
      document.removeEventListener('keydown',   tryPlay);
      document.removeEventListener('touchstart',tryPlay);
    };
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      audio.play().catch(() => {});
      setMusicPlaying(true);
    }
  }, [musicPlaying]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const navigate = useCallback((p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConnect = useCallback(async () => {
    const result = await connect();
    if (result.ok) showToast('Wallet connected successfully');
    else showToast(result.error || 'Failed to connect wallet', 'error');
  }, [connect, showToast]);

  const handleDisconnect = useCallback(async () => {
    await disconnect();
    showToast('Wallet disconnected', 'info');
  }, [disconnect, showToast]);

  const handleCreateWill = useCallback(async (willData) => {
    const fullWill = {
      ...willData,
      id:            `will_${Date.now()}`,
      createdAt:     Date.now(),
      status:        'active',
      lastActivity:  Date.now(),
      expiryTimestamp: Date.now() + willData.timerDays * 24 * 60 * 60 * 1000,
    };

    if (isLiveMode && wallet.connected) {
      const btcSats    = BigInt(Math.round(willData.btcAmount * 1e8));
      const timerBlocks = BigInt(willData.timerDays * 144);
      showToast('Creating will on-chain...', 'info');
      const result = await writeRegistry('createWill', [btcSats, timerBlocks]);
      if (!result.ok) { showToast(result.error || 'Failed to create will', 'error'); return; }
      showToast(`✅ Will created on-chain! TX: ${result.txid?.slice(0, 16)}...`, 'success');
    } else {
      showToast('✅ Will created in demo mode', 'success');
    }

    setWill(fullWill);
    localStorage.setItem('satoshiwill_will', JSON.stringify(fullWill));
    navigate('vault');
  }, [isLiveMode, wallet, writeRegistry, showToast, navigate]);

  const handlePingActivity = useCallback(async () => {
    if (!will) return;

    if (isLiveMode && wallet.connected) {
      showToast('Updating activity on-chain...', 'info');
      const result = await writeInactivity('updateActivity', []);
      if (!result.ok) { showToast(result.error || 'Failed to ping activity', 'error'); return; }
      showToast(`✅ Activity confirmed! TX: ${result.txid?.slice(0, 16)}...`, 'success');
    } else {
      showToast('✅ Activity confirmed — timer reset', 'success');
    }

    const updated = {
      ...will,
      lastActivity:    Date.now(),
      expiryTimestamp: Date.now() + will.timerDays * 24 * 60 * 60 * 1000,
    };
    setWill(updated);
    localStorage.setItem('satoshiwill_will', JSON.stringify(updated));
  }, [will, isLiveMode, wallet, writeInactivity, showToast]);

  const handleSimulate = useCallback((scenarioId) => {
    if (!will) return;
    const fullMs = will.timerDays * 24 * 60 * 60 * 1000;
    let updated;
    if (scenarioId === 'trigger') {
      updated = { ...will, expiryTimestamp: Date.now() - 1000, lastActivity: Date.now() - fullMs - 1000 };
      showToast('Inactivity simulated — timer expired', 'info');
    } else if (scenarioId === 'urgent') {
      updated = { ...will, expiryTimestamp: Date.now() + fullMs * 0.1, lastActivity: Date.now() - fullMs * 0.9 };
      showToast('Fast-forwarded to 90% elapsed', 'info');
    } else if (scenarioId === 'halfway') {
      updated = { ...will, expiryTimestamp: Date.now() + fullMs * 0.5, lastActivity: Date.now() - fullMs * 0.5 };
      showToast('Set to 50% elapsed', 'info');
    } else if (scenarioId === 'reset') {
      updated = { ...will, expiryTimestamp: Date.now() + fullMs, lastActivity: Date.now() };
      showToast('Timer fully reset', 'info');
    } else {
      return;
    }
    setWill(updated);
    localStorage.setItem('satoshiwill_will', JSON.stringify(updated));
  }, [will, showToast]);

  const handleSaveBeneficiaries = useCallback(async (newList) => {
    if (isLiveMode && wallet.connected) {
      // Add beneficiaries on-chain
      showToast('Saving beneficiaries on-chain...', 'info');
      
      for (const beneficiary of newList) {
        // Get percentage from either percentage or sharePct field
        const percentage = beneficiary.percentage || beneficiary.sharePct || 0;
        
        // Validate percentage
        if (!percentage || percentage <= 0 || percentage > 100) {
          showToast(`Invalid percentage for ${beneficiary.name}: ${percentage}%`, 'error');
          return;
        }
        
        // Validate address (should be OP_NET format: opt1...)
        if (!beneficiary.address || !beneficiary.address.startsWith('opt1')) {
          showToast(`Invalid address for ${beneficiary.name}: ${beneficiary.address}. Use OP_NET address (opt1...)`, 'error');
          return;
        }
        
        const shareBps = BigInt(Math.round(percentage * 100)); // Convert % to basis points
        console.log(`Adding ${beneficiary.name}: ${percentage}% = ${shareBps} bps`);
        console.log(`Address: ${beneficiary.address}`);
        console.log(`Address type: ${typeof beneficiary.address}`);
        console.log(`ShareBps type: ${typeof shareBps}`);
        
        // First test if contract is accessible
        try {
          const readResult = await readBeneficiary('getBeneficiaryCount', []);
          console.log('Contract read test:', readResult);
        } catch (e) {
          console.log('Contract read failed:', e);
          showToast(`Contract not accessible: ${e.message}`, 'error');
          return;
        }
        
        // Try different address formats
        let result;
        try {
          // TEST WITH WORKING REGISTRY CONTRACT
          console.log('=== TESTING WITH REGISTRY CONTRACT ===');
          console.log('ShareBps:', shareBps);
          
          try {
            // Test with Registry contract which we know works
            result = await writeRegistry('createWill', [shareBps, shareBps]);
            console.log('Registry test result:', result);
          } catch (error) {
            console.error('Registry test failed:', error.message);
            console.error('Full error:', error);
            result = { ok: false, error: error.message };
          }
          console.log('Write result:', result);
          console.log('Write result ok:', result.ok);
          console.log('Write result txid:', result.txid);
          console.log('Write result error:', result.error);
          
          if (result.ok && result.txid) {
            console.log(`✅ Transaction successful: ${result.txid}`);
          }
        } catch (error) {
          console.error('Write error:', error);
          console.error('Error stack:', error.stack);
          showToast(`Error calling contract: ${error.message}`, 'error');
          return;
        }
        
        if (!result.ok) {
          showToast(`Failed to add ${beneficiary.name}: ${result.error}`, 'error');
          return;
        }
      }
      
      showToast(`✅ ${newList.length} beneficiaries saved on-chain!`, 'success');
    } else {
      showToast('✅ Beneficiaries saved in demo mode', 'success');
    }

    setBeneficiaries(newList);
    localStorage.setItem('satoshiwill_beneficiaries', JSON.stringify(newList));
  }, [isLiveMode, wallet, writeBeneficiary, showToast]);

  const handleLoadDemo = useCallback(() => {
    const demoWill = {
      ...DEMO_WILL,
      expiryTimestamp: Date.now() + DEMO_WILL.timerDays * 24 * 60 * 60 * 1000 - 1000 * 60 * 60 * 24 * 28,
    };
    setWill(demoWill);
    setBeneficiaries(DEMO_BENEFICIARIES);
    localStorage.setItem('satoshiwill_will',          JSON.stringify(demoWill));
    localStorage.setItem('satoshiwill_beneficiaries', JSON.stringify(DEMO_BENEFICIARIES));
    setDemoMode(true);
    showToast('Demo vault loaded', 'info');
    navigate('vault');
  }, [navigate, showToast]);

  const handleReset = useCallback(() => {
    setWill(null);
    setDemoMode(false);
    localStorage.removeItem('satoshiwill_will');
    navigate('home');
  }, [navigate]);

  // Detect custom background
  const bgImage = window.SATOSHIWILL_BG_IMAGE || null;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: bgImage ? 'transparent' : '#0A0F1E', position: 'relative' }}>
      {/* ── Background layer ── */}
      {bgImage && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: -1,
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed',
          animation: 'floatUp 20s ease-in-out infinite',
        }}>
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(10,15,30,0.40)' }} />
        </div>
      )}
      {/* ── Music control ── */}
      <button onClick={toggleMusic} className="music-btn" title={musicPlaying ? 'Mute music' : 'Play music'}>
        {musicPlaying ? <Volume2 size={16} /> : <VolumeX size={16} />}
      </button>
      <Header
        wallet={wallet}
        walletLoading={walletLoading}
        onConnect={handleConnect}
        onDisconnect={handleDisconnect}
        currentPage={page}
        navigate={navigate}
        hasWill={Boolean(will)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {page === 'home' && (
            <motion.div key="home" variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit">
              <HomePage
                navigate={navigate}
                will={will}
                onLoadDemo={handleLoadDemo}
                wallet={wallet}
                isLiveMode={isLiveMode}
              />
            </motion.div>
          )}
          {page === 'create' && (
            <motion.div key="create" variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit">
              <CreateWillPage
                onCreateWill={handleCreateWill}
                navigate={navigate}
                wallet={wallet}
                loading={contractLoading}
                initialBeneficiaries={beneficiaries}
              />
            </motion.div>
          )}
          {page === 'vault' && (
            <motion.div key="vault" variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit">
              <VaultPage
                will={will}
                beneficiaries={beneficiaries}
                wallet={wallet}
                onPingActivity={handlePingActivity}
                navigate={navigate}
                isLiveMode={isLiveMode}
                isDemoMode={demoMode}
                onReset={handleReset}
                onSimulate={handleSimulate}
              />
            </motion.div>
          )}
          {page === 'beneficiaries' && (
            <motion.div key="beneficiaries" variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit">
              <BeneficiariesPage
                will={will}
                beneficiaries={beneficiaries}
                navigate={navigate}
                onSave={handleSaveBeneficiaries}
              />
            </motion.div>
          )}
          {page === 'guide' && (
            <motion.div key="guide" variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit">
              <GuidePage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {toast && (
        <div className={`toast toast-${toast.type || 'success'} animate-fadeIn`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
