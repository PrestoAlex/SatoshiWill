import { ABIDataTypes, BitcoinAbiTypes, OP_NET_ABI } from 'opnet';

export const WillRegistryContractEvents = [];

export const WillRegistryContractAbi = [
    {
        name: 'createWill',
        inputs: [
            { name: 'btcAmountSats', type: ABIDataTypes.UINT256 },
            { name: 'timerBlocks', type: ABIDataTypes.UINT256 },
        ],
        outputs: [{ name: 'success', type: ABIDataTypes.BOOL }],
        type: BitcoinAbiTypes.Function,
    },
    {
        name: 'getWillCount',
        inputs: [],
        outputs: [{ name: 'count', type: ABIDataTypes.UINT256 }],
        type: BitcoinAbiTypes.Function,
    },
    ...WillRegistryContractEvents,
    ...OP_NET_ABI,
];

export default WillRegistryContractAbi;
