import { ABIDataTypes, BitcoinAbiTypes, OP_NET_ABI } from 'opnet';

export const BeneficiaryRegistryEvents = [];

export const BeneficiaryRegistryAbi = [
    {
        name: 'addBeneficiary',
        inputs: [
            { name: 'benAddress', type: ABIDataTypes.ADDRESS },
            { name: 'shareBps', type: ABIDataTypes.UINT256 },
        ],
        outputs: [{ name: 'success', type: ABIDataTypes.BOOL }],
        type: BitcoinAbiTypes.Function,
    },
    {
        name: 'getBeneficiaryCount',
        inputs: [],
        outputs: [{ name: 'count', type: ABIDataTypes.UINT256 }],
        type: BitcoinAbiTypes.Function,
    },
    ...BeneficiaryRegistryEvents,
    ...OP_NET_ABI,
];

export default BeneficiaryRegistryAbi;
