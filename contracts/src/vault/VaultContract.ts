import { u256 } from '@btc-vision/as-bignum/assembly';
import {
  Blockchain,
  BytesWriter,
  Calldata,
  OP_NET,
  SafeMath,
  StoredAddress,
  StoredBoolean,
  StoredU256,
} from '@btc-vision/btc-runtime/runtime';
import { getNextStoredU256, getNextStoredAddress, getNextStoredBoolean } from '../utils';

@final
export class VaultContract extends OP_NET {
  private owner:       StoredAddress;
  private balance:     StoredU256;
  private isTriggered: StoredBoolean;

  constructor() {
    super();
    this.owner       = getNextStoredAddress();
    this.balance     = getNextStoredU256();
    this.isTriggered = getNextStoredBoolean();
  }

  public override onDeployment(_calldata: Calldata): void {
    super.onDeployment(_calldata);
    this.owner.value = Blockchain.tx.sender;
    this.balance.set(u256.Zero);
    this.isTriggered.value = false;
  }

  @method({ name: 'amountSats', type: ABIDataTypes.UINT256 })
  @returns({ name: 'success', type: ABIDataTypes.BOOL })
  public depositBTC(calldata: Calldata): BytesWriter {
    const amountSats: u256 = calldata.readU256();

    const newBalance = SafeMath.add(this.balance.value, amountSats);
    this.balance.set(newBalance);

    const response = new BytesWriter(1);
    response.writeBoolean(true);
    return response;
  }

  @method({ name: 'amountSats', type: ABIDataTypes.UINT256 })
  @returns({ name: 'success', type: ABIDataTypes.BOOL })
  public withdrawToBeneficiary(calldata: Calldata): BytesWriter {
    const amountSats: u256 = calldata.readU256();

    if (u256.lt(this.balance.value, amountSats)) {
      const response = new BytesWriter(1);
      response.writeBoolean(false);
      return response;
    }

    const newBalance = SafeMath.sub(this.balance.value, amountSats);
    this.balance.set(newBalance);

    const response = new BytesWriter(1);
    response.writeBoolean(true);
    return response;
  }

  @method()
  @returns({ name: 'balance', type: ABIDataTypes.UINT256 })
  public getVaultBalance(_calldata: Calldata): BytesWriter {
    const response = new BytesWriter(32);
    response.writeU256(this.balance.value);
    return response;
  }
}
