import { Address, AddressMap, ExtendedAddressMap, SchnorrSignature } from '@btc-vision/transaction';
import { CallResult, OPNetEvent, IOP_NETContract } from 'opnet';

// ------------------------------------------------------------------
// Event Definitions
// ------------------------------------------------------------------

// ------------------------------------------------------------------
// Call Results
// ------------------------------------------------------------------

/**
 * @description Represents the result of the createWill function call.
 */
export type CreateWill = CallResult<
    {
        success: boolean;
    },
    OPNetEvent<never>[]
>;

/**
 * @description Represents the result of the getWillCount function call.
 */
export type GetWillCount = CallResult<
    {
        count: bigint;
    },
    OPNetEvent<never>[]
>;

// ------------------------------------------------------------------
// IWillRegistryContract
// ------------------------------------------------------------------
export interface IWillRegistryContract extends IOP_NETContract {
    createWill(btcAmountSats: bigint, timerBlocks: bigint): Promise<CreateWill>;
    getWillCount(): Promise<GetWillCount>;
}
