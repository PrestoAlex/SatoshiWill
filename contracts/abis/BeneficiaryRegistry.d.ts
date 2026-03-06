import { Address, AddressMap, ExtendedAddressMap, SchnorrSignature } from '@btc-vision/transaction';
import { CallResult, OPNetEvent, IOP_NETContract } from 'opnet';

// ------------------------------------------------------------------
// Event Definitions
// ------------------------------------------------------------------

// ------------------------------------------------------------------
// Call Results
// ------------------------------------------------------------------

/**
 * @description Represents the result of the addBeneficiary function call.
 */
export type AddBeneficiary = CallResult<
    {
        success: boolean;
    },
    OPNetEvent<never>[]
>;

/**
 * @description Represents the result of the getBeneficiaryCount function call.
 */
export type GetBeneficiaryCount = CallResult<
    {
        count: bigint;
    },
    OPNetEvent<never>[]
>;

// ------------------------------------------------------------------
// IBeneficiaryRegistry
// ------------------------------------------------------------------
export interface IBeneficiaryRegistry extends IOP_NETContract {
    addBeneficiary(benAddress: Address, shareBps: bigint): Promise<AddBeneficiary>;
    getBeneficiaryCount(): Promise<GetBeneficiaryCount>;
}
