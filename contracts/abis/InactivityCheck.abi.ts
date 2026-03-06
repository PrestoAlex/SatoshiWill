import { ABIDataTypes, BitcoinAbiTypes, OP_NET_ABI } from 'opnet';

export const InactivityCheckEvents = [];

export const InactivityCheckAbi = [
    {
        name: 'initialize',
        inputs: [{ name: 'timerBlocksOverride', type: ABIDataTypes.UINT256 }],
        outputs: [{ name: 'success', type: ABIDataTypes.BOOL }],
        type: BitcoinAbiTypes.Function,
    },
    {
        name: 'updateActivity',
        inputs: [],
        outputs: [{ name: 'success', type: ABIDataTypes.BOOL }],
        type: BitcoinAbiTypes.Function,
    },
    {
        name: 'getLastActivity',
        inputs: [],
        outputs: [{ name: 'lastBlock', type: ABIDataTypes.UINT256 }],
        type: BitcoinAbiTypes.Function,
    },
    {
        name: 'getTimerBlocks',
        inputs: [],
        outputs: [{ name: 'blocks', type: ABIDataTypes.UINT256 }],
        type: BitcoinAbiTypes.Function,
    },
    {
        name: 'isInactive',
        inputs: [],
        outputs: [{ name: 'inactive', type: ABIDataTypes.BOOL }],
        type: BitcoinAbiTypes.Function,
    },
    ...InactivityCheckEvents,
    ...OP_NET_ABI,
];

export default InactivityCheckAbi;
