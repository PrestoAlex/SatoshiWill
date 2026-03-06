# SatoshiWill — Deployment Guide

Complete guide for deploying SatoshiWill to OP_NET testnet.

---

## Prerequisites

1. **OP_NET Wallet Extension** installed in browser
2. **Testnet BTC** in your wallet (get from faucet: https://testnet.opnet.org/faucet)
3. **Node.js 18+** installed
4. **12-word mnemonic** for contract deployment

---

## Step 1: Frontend Setup

```bash
# Install dependencies
npm install

# Start dev server (demo mode)
npm run dev
# → Opens http://localhost:3000

# Test demo mode:
# 1. Click "View Demo Vault"
# 2. Explore countdown timer, beneficiaries, donut chart
# 3. Try "Test Scenarios" panel (trigger inheritance, reset timer, etc.)
# 4. Click "Ping Activity" to reset timer
```

---

## Step 2: Contract Deployment

### 2.1 Install Contract Dependencies

```bash
cd contracts
npm install
```

### 2.2 Configure Environment

```bash
# Copy template
copy .env.example .env

# Edit .env and add your mnemonic:
MNEMONIC=your twelve word seed phrase goes here
RPC_URL=https://testnet.opnet.org
NETWORK=testnet
FEE_RATE=5
GAS_SAT_FEE=500000
```

**⚠️ IMPORTANT**: Never commit `.env` to git. Your mnemonic controls real funds.

### 2.3 Build All Contracts

```bash
npm run build:all
```

This compiles 4 WASM files:
- `build/WillRegistryContract.wasm`
- `build/VaultContract.wasm`
- `build/InactivityCheck.wasm`
- `build/BeneficiaryRegistry.wasm`

### 2.4 Deploy Each Contract

Deploy contracts **one at a time** in this order:

```bash
# 1. Registry
npm run deploy:registry
# → Prints: Contract address: opt1...
# Copy this address

# 2. Vault
npm run deploy:vault
# → Prints: Contract address: opt1...

# 3. Inactivity
npm run deploy:inactivity
# → Prints: Contract address: opt1...

# 4. Beneficiary
npm run deploy:beneficiary
# → Prints: Contract address: opt1...
```

Each deployment:
- Sends 2 transactions (funding + deploy)
- Waits up to 5 minutes for confirmation
- Prints contract address on success

**Deployment costs**: ~0.001 BTC per contract (~0.004 BTC total)

---

## Step 3: Connect Frontend to Contracts

Edit `index.html` and add your deployed contract addresses:

```html
<script>
  window.SATOSHIWILL_REGISTRY_CONTRACT    = 'opt1...'; // from deploy:registry
  window.SATOSHIWILL_VAULT_CONTRACT       = 'opt1...'; // from deploy:vault
  window.SATOSHIWILL_INACTIVITY_CONTRACT  = 'opt1...'; // from deploy:inactivity
  window.SATOSHIWILL_BENEFICIARY_CONTRACT = 'opt1...'; // from deploy:beneficiary
</script>
```

**Restart dev server** after editing `index.html`:

```bash
# Stop server (Ctrl+C)
npm run dev
```

---

## Step 4: Test Live Mode

1. **Connect Wallet**
   - Click "Connect Wallet" in header
   - Approve connection in OP_NET extension
   - Verify address shows in header

2. **Create Your First Will**
   - Click "Create Your Will"
   - Step 1: Enter BTC amount (e.g., 0.01), optional name + message
   - Step 2: Choose inactivity timer (1 year recommended)
   - Step 3: Add beneficiaries (up to 5), set % shares (must = 100%)
   - Step 4: Review and click "Create Will"
   - Approve transaction in wallet
   - Wait for confirmation (~30 seconds)

3. **View Your Vault**
   - Navigate to "My Vault"
   - See live countdown timer
   - View donut chart with beneficiary distribution
   - Test "Ping Activity" button (resets timer on-chain)

4. **Test Scenarios** (Demo Mode Only)
   - Open "Test Scenarios" panel
   - Try "Trigger Inheritance" to simulate expiry
   - See red "Inheritance Triggered" banner appear
   - Click "Reset Timer" to restore

---

## Step 5: Production Build

```bash
# Build for production
npm run build

# Output: dist/ folder
# Deploy dist/ to:
# - Vercel: vercel deploy
# - Netlify: netlify deploy
# - IPFS: ipfs add -r dist/
```

For IPFS deployment, add to `vite.config.js`:

```js
export default defineConfig({
  base: './',  // Use relative paths for IPFS
  plugins: [react()],
  // ...
});
```

---

## Troubleshooting

### "No UTXOs found"
- Fund your deployment wallet with testnet BTC
- Faucet: https://testnet.opnet.org/faucet
- Need ~0.005 BTC for all deployments

### "Contract revert: out of gas"
- Increase `GAS_SAT_FEE` in `.env` (try 1000000)
- Contracts are minimal but initialization needs gas

### "Wallet not connected"
- Install OP_NET wallet extension
- Refresh page after installation
- Check browser console for errors

### "Transaction failed"
- Check feeRate (must be 1-888)
- Verify RPC_URL is correct
- Wait 1 minute between deployments

### Dev server won't start
- Kill existing processes on port 3000
- Try `npm run dev -- --port 3001`

---

## Contract Verification

After deployment, verify contracts on OP_NET explorer:

```
https://opscan.org/address/opt1...yourcontractaddress
```

Check:
- ✅ Contract code exists
- ✅ Deployment transaction confirmed
- ✅ Contract callable (no revert on view methods)

---

## Security Notes

1. **Never share your mnemonic** — it controls real BTC
2. **Test on testnet first** — mainnet costs real money
3. **Verify beneficiary addresses** — typos = lost BTC
4. **Backup your will data** — localStorage can be cleared
5. **Set realistic timers** — too short = accidental trigger

---

## Next Steps

- **Mainnet deployment**: Change `NETWORK=mainnet` in `.env`
- **Custom domain**: Deploy to Vercel/Netlify with custom domain
- **Multi-sig owner**: Extend contracts for multi-sig control
- **Emergency guardian**: Add guardian override mechanism
- **Encrypted messages**: Add PGP encryption for legacy messages

---

## Support

- OP_NET Docs: https://docs.opnet.org
- OP_NET Discord: https://discord.gg/opnet
- Explorer: https://opscan.org
- Testnet Faucet: https://testnet.opnet.org/faucet
