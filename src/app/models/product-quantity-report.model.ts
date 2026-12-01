export interface ProductQuantityReportRow {
  product_name: string;
  category_name: string;
  product_code: string;
  total_quantity: number;
}

export interface ProductQuantityReportPageResponse<T = any> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number?: number;
  size?: number;
  pageable?: any;
  last?: boolean;
  first?: boolean;
  numberOfElements?: number;
  empty?: boolean;
  sort?: any;
}

export interface ProductQuantityReportSearchPayload {
  currentPage: number;
  perPageRecord: number;
  customerId?: number | string | null;
  startDate?: string;
  endDate?: string;
}

export interface ProductQuantityReportExportPayload {
  customerId?: number | string | null;
  startDate?: string;
  endDate?: string;
}
