/**
 * UDHAR_KHATA — money given on credit and money that comes back from a vendor.
 *
 * Standalone types. Nothing here is shared with sale, purchase or payment.
 */

export type UdharEntryType = 'GIVEN' | 'RECEIVED';

/** One row of the register. */
export interface UdharKhataEntry {
  id: number;
  customerId: number;
  customerName: string;
  entryType: UdharEntryType;
  entryDate: string;
  amount: number;
  /**
   * The vendor's current baki (total given minus total come back), carried on
   * every row so the balance is visible without opening the vendor khata.
   * Negative when more came back than was given.
   */
  vendorBaki: number;
  referenceNo?: string | null;
  remarks?: string | null;
}

/** One row of the vendor-wise roll-up. */
export interface UdharKhataSummaryRow {
  customerId: number;
  customerName: string;
  totalGiven: number;
  totalReceived: number;
  outstanding: number;
  entryCount: number;
  lastEntryDate?: string | null;
}

/** One row of a single vendor's timeline. */
export interface UdharKhataLedgerRow {
  id: number;
  entryType: UdharEntryType;
  entryDate: string;
  amount: number;
  referenceNo?: string | null;
  remarks?: string | null;
  runningBalance: number;
}

export interface UdharKhataPagedResult<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  totalGiven: number;
  totalReceived: number;
  outstanding: number;
}

export interface UdharKhataLedgerResult {
  customerId: number;
  customerName: string;
  content: UdharKhataLedgerRow[];
  totalGiven: number;
  totalReceived: number;
  outstanding: number;
}

export interface UdharKhataSearchRequest {
  search?: string;
  customerId?: number | null;
  entryType?: UdharEntryType | null;
  startDate?: string | null;
  endDate?: string | null;
  page?: number;
  size?: number;
  sortBy?: 'entryDate' | 'amount' | 'customerName' | 'entryType' | 'id';
  sortDir?: 'asc' | 'desc';
}

export interface UdharKhataWriteRequest {
  id?: number;
  /** Omitted by a dealer login; the server pins it to the dealer's own vendor. */
  customerId?: number | null;
  entryType: UdharEntryType;
  entryDate: string;
  amount: number;
  referenceNo?: string | null;
  remarks?: string | null;
}
