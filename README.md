# SatoshiWill — Secure your Bitcoin legacy.

The first Bitcoin inheritance protocol built on OP_NET. Create a trustless digital will, lock your BTC, and ensure your family receives it automatically — no banks, no lawyers, no bridges.

## Overview

SatoshiWill allows users to:
- Lock BTC into a smart inheritance vault
- Set an inactivity timer (6 months to 2 years)
- Define up to 5 beneficiaries with custom percentage splits
- Leave a legacy message for their family
- Confirm activity with one click to reset the timer
- Trust that beneficiaries receive inheritance automatically if the owner becomes inactive

**Pure Bitcoin L1. No bridges. No wrapped tokens. Fully trustless.**

---

## Project Structure

```
SatoshiWill/
├── index.html                          ← Contract addresses set here after deploy
├── src/
│   ├── App.jsx                         ← Root: demo/live mode, page routing, toast
│   ├── index.css                       ← Gold/ivory/dark design system
│   ├── data/mockData.js                ← Demo data, helper functions
│   ├── hooks/
│   │   ├── useOPNetWallet.js           ← Wallet connect/disconnect/sync
│   │   └── useWillContract.js          ← Contract method bindings (all 4 contracts)
│   ├── services/
│   │   ├── opnetWallet.js              ← OP_NET wallet extension API
│   │   └── contractService.js          ← SDK + ABI + RPC layer (opnet@1.8.1-rc.17)
│   └── components/
│       ├── Header.jsx                  ← Logo, nav, wallet button
│       ├── Footer.jsx                  ← Footer
│       ├── HomePage.jsx                ← Landing: hero, how it works, features, CTA
│       ├── CreateWillPage.jsx          ← 4-step wizard: basics→timer→beneficiaries→review
│       ├── VaultPage.jsx               ← Live vault: timer, beneficiaries, activity log
│       └── BeneficiariesPage.jsx       ← Manage beneficiary list
└── contracts/
    ├── src/
    │   ├── registry/WillRegistryContract.ts   ← createWill, getWillCount
    │   ├── vault/VaultContract.ts             ← depositBTC, withdrawToBeneficiary
    │   ├── inactivity/InactivityCheck.ts      ← updateActivity, isInactive
    │   └── beneficiary/BeneficiaryRegistry.ts ← addBeneficiary, getBeneficiaryCount
    ├── asconfig-registry.json
    ├── asconfig-vault.json
    ├── asconfig-inactivity.json
    ├── asconfig-beneficiary.json
    ├── package.json
    ├── deploy.ts
    └── .env.example
```

---

## Quick Start (Demo Mode)

```bash
# 1. Install frontend dependencies
npm install

# 2. Start dev server
npm run dev
# → Opens http://localhost:3000

# 3. Click "View Demo Vault" to explore without blockchain
```

---

## Contract Architecture

4 minimal contracts (1-2 functions each) to satisfy OP_NET's gas constraints:

| Contract | Methods | Purpose |
|---|---|---|
| **WillRegistry** | `createWill`, `getWillCount` | Register a new inheritance will |
| **VaultContract** | `depositBTC`, `withdrawToBeneficiary` | Hold and release locked BTC |
| **InactivityCheck** | `updateActivity`, `isInactive` | Track owner activity by block number |
| **BeneficiaryRegistry** | `addBeneficiary`, `getBeneficiaryCount` | Store beneficiary list |

---

## Contract Deployment

```bash
# 1. Install contract dependencies
cd contracts
npm install

# 2. Copy and configure .env
copy .env.example .env
# Edit .env: add your MNEMONIC (12-word seed phrase)

# 3. Build all contracts
npm run build:all

# 4. Deploy each contract individually
npm run deploy:registry
npm run deploy:vault
npm run deploy:inactivity
npm run deploy:beneficiary

# Each deploy prints: Contract address: opt1...
```

After deploying, add contract addresses to `index.html`:

```html
<script>
  window.SATOSHIWILL_REGISTRY_CONTRACT    = 'opt1...';
  window.SATOSHIWILL_VAULT_CONTRACT       = 'opt1...';
  window.SATOSHIWILL_INACTIVITY_CONTRACT  = 'opt1...';
  window.SATOSHIWILL_BENEFICIARY_CONTRACT = 'opt1...';
</script>
```

---

## Design System

- **Background**: `#080808` — Near-black vault
- **Gold**: `#C9A84C` — Primary accent, headings, CTAs
- **Ivory**: `#F0EAD6` — Body text
- **Typography**: Playfair Display (serif) + Inter (sans)
- **Style**: Glass cards, gold borders, subtle shadows

---

## Tech Stack

- **Frontend**: React 18 + Vite 5 + Tailwind CSS 3.4 + Framer Motion + Lucide Icons
- **Contracts**: AssemblyScript + OP_NET (btc-runtime v1.11)
- **SDK**: opnet@1.8.1-rc.17 via esm.sh (no bundling needed)
- **Network**: Bitcoin L1 via OP_NET testnet

---

## Links

- OP_NET Testnet: https://testnet.opnet.org
- Explorer: https://opscan.org
- OP_NET Docs: https://docs.opnet.org
