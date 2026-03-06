const RPC_URL = 'https://testnet.opnet.org';

let sdkPromise      = null;
let bitcoinPromise  = null;
let providerPromise = null;

async function loadSDK() {
  if (!sdkPromise) sdkPromise = import('https://esm.sh/opnet@1.8.1-rc.17');
  return sdkPromise;
}

async function loadBitcoin() {
  if (!bitcoinPromise) bitcoinPromise = import('https://esm.sh/@btc-vision/bitcoin@7.0.0-rc.6');
  return bitcoinPromise;
}

async function getProvider() {
  if (!providerPromise) {
    providerPromise = (async () => {
      const { JSONRpcProvider } = await loadSDK();
      const { networks }        = await loadBitcoin();
      return new JSONRpcProvider({ url: RPC_URL, network: networks.opnetTestnet });
    })();
  }
  return providerPromise;
}

function normalizeAbiType(type, ABIDataTypes) {
  const key = type.toUpperCase();
  if (Object.prototype.hasOwnProperty.call(ABIDataTypes, key)) return ABIDataTypes[key];
  throw new Error(`Unknown ABI type: ${type}`);
}

function normalizeAbi(abi, ABIDataTypes, BitcoinAbiTypes) {
  return abi.map(entry => ({
    ...entry,
    type: entry.type.toLowerCase() === 'function' ? BitcoinAbiTypes.Function : entry.type,
    inputs:  (entry.inputs  || []).map(i => ({ ...i, type: normalizeAbiType(i.type, ABIDataTypes) })),
    outputs: (entry.outputs || []).map(o => ({ ...o, type: normalizeAbiType(o.type, ABIDataTypes) })),
  }));
}

export async function getWillContract(contractAddress, abi) {
  const { getContract, ABIDataTypes, BitcoinAbiTypes } = await loadSDK();
  const { networks } = await loadBitcoin();
  const provider     = await getProvider();
  const typedAbi     = normalizeAbi(abi, ABIDataTypes, BitcoinAbiTypes);
  return getContract(contractAddress, typedAbi, provider, networks.opnetTestnet);
}

async function resolveNetwork(networkOverride) {
  if (networkOverride && typeof networkOverride === 'object') {
    return networkOverride;
  }
  const { networks } = await loadBitcoin();
  if (networkOverride === 'mainnet' || networkOverride === 'bitcoin') {
    return networks.bitcoin;
  }
  return networks.opnetTestnet;
}

export async function callWriteMethod({ contract, methodName, args = [], senderAddress }) {
  if (!senderAddress) throw new Error('Wallet address required');

  const simulation = await contract[methodName](...args);
  if (simulation?.revert) throw new Error(`Contract revert: ${simulation.revert}`);

  const btcNetwork = await resolveNetwork();
  const receipt = await simulation.sendTransaction({
    refundTo:                  senderAddress,
    feeRate:                   1,
    maximumAllowedSatToSpend:  30000n,
    network:                   btcNetwork,
  });

  const txid = receipt?.transactionId || receipt?.txid || String(receipt);
  return { ok: true, txid };
}

export async function callViewMethod({ contract, methodName, args = [] }) {
  const result = await contract[methodName](...args);
  if (result?.revert) throw new Error(`Contract revert: ${result.revert}`);
  return { ok: true, properties: result?.properties || {} };
}

export const REGISTRY_ABI = [
  { type: 'function', name: 'createWill',   inputs: [{ name: 'btcAmountSats', type: 'uint256' }, { name: 'timerBlocks', type: 'uint256' }], outputs: [{ name: 'success', type: 'bool' }] },
  { type: 'function', name: 'getWillCount', inputs: [], outputs: [{ name: 'count', type: 'uint256' }] },
];

export const VAULT_ABI = [
  { type: 'function', name: 'depositBTC',             inputs: [{ name: 'amountSats', type: 'uint256' }],                                     outputs: [{ name: 'success', type: 'bool' }] },
  { type: 'function', name: 'withdrawToBeneficiary',  inputs: [{ name: 'amountSats', type: 'uint256' }],                                     outputs: [{ name: 'success', type: 'bool' }] },
  { type: 'function', name: 'getVaultBalance',        inputs: [],                                                                            outputs: [{ name: 'balance', type: 'uint256' }] },
];

export const INACTIVITY_ABI = [
  { type: 'function', name: 'updateActivity',    inputs: [],                                          outputs: [{ name: 'success', type: 'bool' }] },
  { type: 'function', name: 'getLastActivity',   inputs: [],                                          outputs: [{ name: 'block', type: 'uint256' }] },
  { type: 'function', name: 'getTimerBlocks',    inputs: [],                                          outputs: [{ name: 'blocks', type: 'uint256' }] },
  { type: 'function', name: 'isInactive',        inputs: [],                                          outputs: [{ name: 'inactive', type: 'bool' }] },
];

export const BENEFICIARY_ABI = [
  { type: 'function', name: 'addBeneficiary',        inputs: [{ name: 'shareBps', type: 'uint256' }], outputs: [{ name: 'success', type: 'bool' }] },
  { type: 'function', name: 'getBeneficiaryCount',   inputs: [],                                                                               outputs: [{ name: 'count', type: 'uint256' }] },
];
