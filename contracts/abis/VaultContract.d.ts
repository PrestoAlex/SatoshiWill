import { Address, AddressMap, ExtendedAddressMap, SchnorrSignature } from '@btc-vision/transaction';
import { CallResult, OPNetEvent, IOP_NETContract } from 'opnet';

// ------------------------------------------------------------------
// Event Definitions
// ------------------------------------------------------------------

// ------------------------------------------------------------------
// Call Results
// ------------------------------------------------------------------

/**
 * @description Represents the result of the depositBTC function call.
 */
export type DepositBTC = CallResult<
    {
        success: boolean;
    },
    OPNetEvent<never>[]
>;

/**
 * @description Represents the result of the withdrawToBeneficiary function call.
 */
export type WithdrawToBeneficiary = CallResult<
    {
        success: boolean;
    },
    OPNetEvent<never>[]
>;

/**
 * @description Represents the result of the getVaultBalance function call.
 */
export type GetVaultBalance = CallResult<
    {
        balance: bigint;
    },
    OPNetEvent<never>[]
>;

// ------------------------------------------------------------------
// IVaultContract
// ------------------------------------------------------------------
export interface IVaultContract extends IOP_NETContract {
    depositBTC(amountSats: bigint): Promise<DepositBTC>;
    withdrawToBeneficiary(amountSats: bigint): Promise<WithdrawToBeneficiary>;
    getVaultBalance(): Promise<GetVaultBalance>;
}
