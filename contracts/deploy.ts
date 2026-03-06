import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { JSONRpcProvider } from 'opnet';
import {
  AddressTypes,
  MLDSASecurityLevel,
  Mnemonic,
  TransactionFactory,
} from '@btc-vision/transaction';
import { networks } from '@btc-vision/bitcoin';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

const rpcUrl      = process.env.RPC_URL    || 'https://testnet.opnet.org';
const networkName = process.env.NETWORK    || 'testnet';
const wasmPath    = process.env.WASM_PATH  || './build/WillRegistryContract.wasm';
const feeRate     = Number(process.env.FEE_RATE     || 5);
const gasSatFee   = BigInt(process.env.GAS_SAT_FEE  || '500000');
const priorityFee = BigInt(process.env.PRIORITY_FEE || '0');

const networkByName: Record<string, any> = {
  mainnet: networks.bitcoin,
  bitcoin: networks.bitcoin,
  testnet: networks.opnetTestnet,
  regtest: networks.regtest,
};

function clampFeeRate(value: number): number {
  if (!Number.isFinite(value)) return 1;
  return Math.max(1, Math.min(888, Math.floor(value)));
}

async function main() {
  const mnemonic = process.env.MNEMONIC;
  if (!mnemonic) throw new Error('MNEMONIC is required in .env');

  const btcNetwork = networkByName[networkName] || networks.opnetTestnet;

  const wallet = new Mnemonic(
    mnemonic, '', btcNetwork, MLDSASecurityLevel.LEVEL2,
  ).deriveOPWallet(AddressTypes.P2TR, 0);

  const provider = new JSONRpcProvider({ url: rpcUrl, network: btcNetwork });

  const absWasmPath = path.resolve(__dirname, wasmPath);
  if (!fs.existsSync(absWasmPath)) {
    throw new Error(`WASM not found at ${absWasmPath}. Run npm run build:X first.`);
  }
  const bytecode = fs.readFileSync(absWasmPath);

  console.log(`Deploying: ${path.basename(absWasmPath)}`);
  console.log(`Network:   ${networkName} (${rpcUrl})`);
  console.log(`Wallet:    ${wallet.p2tr}`);

  const utxos = await provider.utxoManager.getUTXOs({
    address:  wallet.p2tr,
    optimize: false,
  });

  if (!utxos.length) {
    throw new Error(`No UTXOs found for ${wallet.p2tr}. Fund this address with testnet BTC first.`);
  }
  console.log(`UTXOs found: ${utxos.length}`);

  const challenge = await provider.getChallenge();

  const factory    = new TransactionFactory();
  const deployment = await factory.signDeployment({
    signer:                      wallet.keypair,
    mldsaSigner:                 wallet.mldsaKeypair,
    bytecode:                    new Uint8Array(bytecode),
    network:                     btcNetwork,
    from:                        wallet.p2tr,
    utxos,
    feeRate:                     clampFeeRate(feeRate),
    challenge,
    priorityFee,
    gasSatFee,
    calldata:                    undefined,
    linkMLDSAPublicKeyToAddress: true,
    revealMLDSAPublicKey:        true,
  });

  const fundingRawTx = deployment.transaction[0];
  const deployRawTx  = deployment.transaction[1];

  const fundingResult = await provider.sendRawTransaction(fundingRawTx, false);
  if (!fundingResult.success) {
    throw new Error(`Funding TX failed: ${JSON.stringify(fundingResult)}`);
  }
  console.log(`Funding TX: ${fundingResult.result}`);

  const deployResult = await provider.sendRawTransaction(deployRawTx, false);
  if (!deployResult.success) {
    throw new Error(`Deploy TX failed: ${JSON.stringify(deployResult)}`);
  }
  console.log(`Deploy TX: ${deployResult.result}`);
  console.log(`\n✅ Contract address: ${deployment.contractAddress}`);
  console.log(`\nAdd this to index.html:`);
  console.log(`window.SATOSHIWILL_XXX_CONTRACT = '${deployment.contractAddress}';`);

  for (let i = 0; i < 30; i++) {
    await new Promise(r => setTimeout(r, 10000));
    try {
      const tx = await provider.getTransaction(deployResult.result);
      if (tx && tx.failed) throw new Error(`Deploy reverted: ${tx.revert || 'unknown'}`);
      if (tx && !tx.failed) {
        console.log(`\n✅ Confirmed at block ${tx.blockNumber}`);
        break;
      }
    } catch (e: any) {
      if (e.message && e.message.includes('reverted')) throw e;
    }
    console.log(`Waiting for confirmation... (${i + 1}/30)`);
  }
}

main().catch(err => { console.error(err); process.exit(1); });
