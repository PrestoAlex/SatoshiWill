import { useCallback, useRef, useState } from 'react';
import {
  getWillContract,
  callWriteMethod,
  callViewMethod,
  REGISTRY_ABI,
  VAULT_ABI,
  INACTIVITY_ABI,
  BENEFICIARY_ABI,
} from '../services/contractService';

function useContractRef(windowKey, abi) {
  const contractRef = useRef(null);
  const addrRef     = useRef('');

  const get = useCallback(async () => {
    const addr = window[windowKey];
    if (!addr) throw new Error(`Contract ${windowKey} not set`);
    if (addrRef.current !== addr) { contractRef.current = null; addrRef.current = addr; }
    if (!contractRef.current) contractRef.current = await getWillContract(addr, abi);
    return contractRef.current;
  }, [windowKey, abi]);

  return get;
}

export function useWillContract(walletAddress) {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  const getRegistry    = useContractRef('SATOSHIWILL_REGISTRY_CONTRACT',    REGISTRY_ABI);
  const getVault       = useContractRef('SATOSHIWILL_VAULT_CONTRACT',        VAULT_ABI);
  const getInactivity  = useContractRef('SATOSHIWILL_INACTIVITY_CONTRACT',   INACTIVITY_ABI);
  const getBeneficiary = useContractRef('SATOSHIWILL_BENEFICIARY_CONTRACT',  BENEFICIARY_ABI);

  const write = useCallback(async (getContract, methodName, args = []) => {
    setLoading(true);
    setError(null);
    try {
      const contract = await getContract();
      return await callWriteMethod({ contract, methodName, args, senderAddress: walletAddress });
    } catch (e) {
      const msg = e.message || String(e);
      setError(msg);
      return { ok: false, error: msg };
    } finally {
      setLoading(false);
    }
  }, [walletAddress]);

  const read = useCallback(async (getContract, methodName, args = []) => {
    try {
      const contract = await getContract();
      return await callViewMethod({ contract, methodName, args });
    } catch (e) {
      return { ok: false, error: e.message, properties: {} };
    }
  }, []);

  return {
    loading,
    error,
    writeRegistry:    (m, a) => write(getRegistry,    m, a),
    writeVault:       (m, a) => write(getVault,        m, a),
    writeInactivity:  (m, a) => write(getInactivity,   m, a),
    writeBeneficiary: (m, a) => write(getBeneficiary,  m, a),
    readRegistry:     (m, a) => read(getRegistry,     m, a),
    readVault:        (m, a) => read(getVault,         m, a),
    readInactivity:   (m, a) => read(getInactivity,    m, a),
    readBeneficiary:  (m, a) => read(getBeneficiary,   m, a),
  };
}
