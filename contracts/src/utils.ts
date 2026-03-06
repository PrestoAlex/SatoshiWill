import {
  Blockchain,
  EMPTY_POINTER,
  StoredAddress,
  StoredBoolean,
  StoredString,
  StoredU256,
  StoredU64,
} from '@btc-vision/btc-runtime/runtime';

export function getNextStoredU256(): StoredU256 {
  return new StoredU256(Blockchain.nextPointer, EMPTY_POINTER);
}

export function getNextStoredU64(): StoredU64 {
  return new StoredU64(Blockchain.nextPointer, 0);
}

export function getNextStoredString(): StoredString {
  return new StoredString(Blockchain.nextPointer);
}

export function getNextStoredAddress(): StoredAddress {
  return new StoredAddress(Blockchain.nextPointer);
}

export function getNextStoredBoolean(): StoredBoolean {
  return new StoredBoolean(Blockchain.nextPointer, false);
}
