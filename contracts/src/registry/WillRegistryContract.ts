import { u256 } from '@btc-vision/as-bignum/assembly';
import {
  Blockchain,
  BytesWriter,
  Calldata,
  OP_NET,
  SafeMath,
  StoredU256,
} from '@btc-vision/btc-runtime/runtime';
import { getNextStoredU256 } from '../utils';

@final
export class WillRegistryContract extends OP_NET {
  private willCount:   StoredU256;
  private totalBtcSats: StoredU256;

  constructor() {
    super();
    this.willCount    = getNextStoredU256();
    this.totalBtcSats = getNextStoredU256();
  }

  public override onDeployment(_calldata: Calldata): void {
    super.onDeployment(_calldata);
    this.willCount.set(u256.Zero);
    this.totalBtcSats.set(u256.Zero);
  }

  @method({ name: 'btcAmountSats', type: ABIDataTypes.UINT256 }, { name: 'timerBlocks', type: ABIDataTypes.UINT256 })
  @returns({ name: 'success', type: ABIDataTypes.BOOL })
  public createWill(calldata: Calldata): BytesWriter {
    const btcAmountSats: u256 = calldata.readU256();
    const timerBlocks: u256   = calldata.readU256();

    const newCount = SafeMath.add(this.willCount.value, u256.One);
    this.willCount.set(newCount);

    const newTotal = SafeMath.add(this.totalBtcSats.value, btcAmountSats);
    this.totalBtcSats.set(newTotal);

    const response = new BytesWriter(1);
    response.writeBoolean(true);
    return response;
  }

  @method()
  @returns({ name: 'count', type: ABIDataTypes.UINT256 })
  public getWillCount(_calldata: Calldata): BytesWriter {
    const response = new BytesWriter(32);
    response.writeU256(this.willCount.value);
    return response;
  }
}
