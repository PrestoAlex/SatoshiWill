import { Address, AddressMap, ExtendedAddressMap, SchnorrSignature } from '@btc-vision/transaction';
import { CallResult, OPNetEvent, IOP_NETContract } from 'opnet';

// ------------------------------------------------------------------
// Event Definitions
// ------------------------------------------------------------------

// ------------------------------------------------------------------
// Call Results
// ------------------------------------------------------------------

/**
 * @description Represents the result of the initialize function call.
 */
export type Initialize = CallResult<
    {
        success: boolean;
    },
    OPNetEvent<never>[]
>;

/**
 * @description Represents the result of the updateActivity function call.
 */
export type UpdateActivity = CallResult<
    {
        success: boolean;
    },
    OPNetEvent<never>[]
>;

/**
 * @description Represents the result of the getLastActivity function call.
 */
export type GetLastActivity = CallResult<
    {
        lastBlock: bigint;
    },
    OPNetEvent<never>[]
>;

/**
 * @description Represents the result of the getTimerBlocks function call.
 */
export type GetTimerBlocks = CallResult<
    {
        blocks: bigint;
    },
    OPNetEvent<never>[]
>;

/**
 * @description Represents the result of the isInactive function call.
 */
export type IsInactive = CallResult<
    {
        inactive: boolean;
    },
    OPNetEvent<never>[]
>;

// ------------------------------------------------------------------
// IInactivityCheck
// ------------------------------------------------------------------
export interface IInactivityCheck extends IOP_NETContract {
    initialize(timerBlocksOverride: bigint): Promise<Initialize>;
    updateActivity(): Promise<UpdateActivity>;
    getLastActivity(): Promise<GetLastActivity>;
    getTimerBlocks(): Promise<GetTimerBlocks>;
    isInactive(): Promise<IsInactive>;
}
