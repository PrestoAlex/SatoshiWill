import { u256 } from '@btc-vision/as-bignum/assembly';
import {
  Blockchain,
  BytesWriter,
  Calldata,
  OP_NET,
  SafeMath,
  StoredAddress,
  StoredU256,
} from '@btc-vision/btc-runtime/runtime';
import { getNextStoredU256, getNextStoredAddress } from '../utils';

@final
export class BeneficiaryRegistry extends OP_NET {
  private owner:      StoredAddress;
  private benCount:   StoredU256;
  private totalShare: StoredU256;

  constructor() {
    super();
    this.owner      = getNextStoredAddress();
    this.benCount   = getNextStoredU256();
    this.totalShare = getNextStoredU256();
  }

  public override onDeployment(_calldata: Calldata): void {
    super.onDeployment(_calldata);
    this.owner.value = Blockchain.tx.sender;
    this.benCount.set(u256.Zero);
    this.totalShare.set(u256.Zero);
  }

  @method({ name: 'benAddress', type: ABIDataTypes.ADDRESS }, { name: 'shareBps', type: ABIDataTypes.UINT256 })
  @returns({ name: 'success', type: ABIDataTypes.BOOL })
  public addBeneficiary(calldata: Calldata): BytesWriter {
    const benAddress = calldata.readAddress();
    const shareBps: u256 = calldata.readU256();

    // Minimal implementation - just increment counter
    const newCount = SafeMath.add(this.benCount.value, u256.One);
    this.benCount.set(newCount);

    const response = new BytesWriter(1);
    response.writeBoolean(true);
    return response;
  }

  @method()
  @returns({ name: 'count', type: ABIDataTypes.UINT256 })
  public getBeneficiaryCount(_calldata: Calldata): BytesWriter {
    const response = new BytesWriter(32);
    response.writeU256(this.benCount.value);
    return response;
  }
}
