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
export class InactivityCheck extends OP_NET {
  private owner:        StoredAddress;
  private lastActivity: StoredU256;
  private timerBlocks:  StoredU256;
  private triggered:    StoredBoolean;

  constructor() {
    super();
    this.owner        = getNextStoredAddress();
    this.lastActivity = getNextStoredU256();
    this.timerBlocks  = getNextStoredU256();
    this.triggered    = getNextStoredBoolean();
  }

  public override onDeployment(_calldata: Calldata): void {
    super.onDeployment(_calldata);
    this.owner.value      = Blockchain.tx.sender;
    this.lastActivity.set(u256.fromU64(Blockchain.block.number));
    this.timerBlocks.set(u256.fromU64(52560));
    this.triggered.value  = false;
  }

  @method({ name: 'timerBlocksOverride', type: ABIDataTypes.UINT256 })
  @returns({ name: 'success', type: ABIDataTypes.BOOL })
  public initialize(calldata: Calldata): BytesWriter {
    const timerBlocksOverride: u256 = calldata.readU256();
    if (!u256.eq(timerBlocksOverride, u256.Zero)) {
      this.timerBlocks.set(timerBlocksOverride);
    }
    const response = new BytesWriter(1);
    response.writeBoolean(true);
    return response;
  }

  @method()
  @returns({ name: 'success', type: ABIDataTypes.BOOL })
  public updateActivity(_calldata: Calldata): BytesWriter {
    this.lastActivity.set(u256.fromU64(Blockchain.block.number));
    this.triggered.value = false;

    const response = new BytesWriter(1);
    response.writeBoolean(true);
    return response;
  }

  @method()
  @returns({ name: 'lastBlock', type: ABIDataTypes.UINT256 })
  public getLastActivity(_calldata: Calldata): BytesWriter {
    const response = new BytesWriter(32);
    response.writeU256(this.lastActivity.value);
    return response;
  }

  @method()
  @returns({ name: 'blocks', type: ABIDataTypes.UINT256 })
  public getTimerBlocks(_calldata: Calldata): BytesWriter {
    const response = new BytesWriter(32);
    response.writeU256(this.timerBlocks.value);
    return response;
  }

  @method()
  @returns({ name: 'inactive', type: ABIDataTypes.BOOL })
  public isInactive(_calldata: Calldata): BytesWriter {
    const currentBlock = u256.fromU64(Blockchain.block.number);
    const elapsed      = SafeMath.sub(currentBlock, this.lastActivity.value);
    const inactive     = u256.ge(elapsed, this.timerBlocks.value);

    const response = new BytesWriter(1);
    response.writeBoolean(inactive);
    return response;
  }
}
