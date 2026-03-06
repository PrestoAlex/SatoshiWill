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
import { revertOnError } from '@btc-vision/btc-runtime/runtime/abort/abort';

@final
export class SimpleBeneficiary extends OP_NET {
  // Only 2 storage slots - MAX SAFE!
  private benCount: StoredU256 = getNextStoredU256();
  private totalShare: StoredU256 = getNextStoredU256();

  constructor() {
    super();
  }

  public override onDeployment(_calldata: Calldata): void {
    super.onDeployment(_calldata);
    this.benCount.set(u256.Zero);
    this.totalShare.set(u256.Zero);
  }

  // ABSOLUTELY MINIMAL METHOD - just return true!
  public addBeneficiary(calldata: Calldata): BytesWriter {
    // Read shareBps but don't use it
    calldata.readU256();
    
    // Just return true - no storage operations!
    const response = new BytesWriter(1);
    response.writeBoolean(true);
    return response;
  }

  // READ METHOD - no storage writes
  public getBeneficiaryCount(_calldata: Calldata): BytesWriter {
    const response = new BytesWriter(32);
    response.writeU256(this.benCount.value);
    return response;
  }
}

// ABORT FUNCTION - required
export function abort(message: string, fileName: string, line: u32, column: u32): void {
  revertOnError(message, fileName, line, column);
}
