import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import type { ApiResponse } from '../models/employee-master.model';
import type {
  UdharKhataEntry,
  UdharKhataLedgerResult,
  UdharKhataPagedResult,
  UdharKhataSearchRequest,
  UdharKhataSummaryRow,
  UdharKhataWriteRequest
} from '../models/udhar-khata.model';

/**
 * UDHAR_KHATA API client.
 *
 * Endpoints live under `/api/udhar-khata` and are completely separate from the
 * sale, purchase and payment APIs.
 */
@Injectable({ providedIn: 'root' })
export class UdharKhataService {
  private readonly baseUrl = `${environment.apiUrl}/api/udhar-khata`;

  constructor(private http: HttpClient) {}

  create(body: UdharKhataWriteRequest): Observable<ApiResponse> {
    return this.http.post<ApiResponse>(this.baseUrl, body);
  }

  update(body: UdharKhataWriteRequest & { id: number }): Observable<ApiResponse> {
    return this.http.put<ApiResponse>(this.baseUrl, body);
  }

  delete(id: number): Observable<ApiResponse> {
    return this.http.request<ApiResponse>('DELETE', this.baseUrl, { body: { id } });
  }

  search(payload: UdharKhataSearchRequest): Observable<ApiResponse<UdharKhataPagedResult<UdharKhataEntry>>> {
    return this.http.post<ApiResponse<UdharKhataPagedResult<UdharKhataEntry>>>(`${this.baseUrl}/search`, payload);
  }

  summary(payload: UdharKhataSearchRequest): Observable<ApiResponse<UdharKhataPagedResult<UdharKhataSummaryRow>>> {
    return this.http.post<ApiResponse<UdharKhataPagedResult<UdharKhataSummaryRow>>>(
      `${this.baseUrl}/summary`,
      payload
    );
  }

  customerLedger(customerId: number | null): Observable<ApiResponse<UdharKhataLedgerResult>> {
    return this.http.post<ApiResponse<UdharKhataLedgerResult>>(`${this.baseUrl}/customer-ledger`, { customerId });
  }

  /**
   * Downloads the register as Excel. The same filters used by the list narrow
   * the file, so a selected vendor exports only that vendor and a dealer login
   * exports only the dealer's own khata.
   */
  exportExcel(payload: UdharKhataSearchRequest): Observable<{ blob: Blob; filename: string }> {
    return this.http
      .post(`${this.baseUrl}/export-excel`, payload, {
        responseType: 'blob',
        observe: 'response'
      })
      .pipe(
        map(response => {
          const contentDisposition = response.headers.get('Content-Disposition');
          const filename =
            contentDisposition?.split('filename=')[1]?.replace(/"/g, '') ||
            `udhar_khata_${new Date().toISOString().slice(0, 10)}.xlsx`;
          const blob = new Blob([response.body!], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
          });
          return { blob, filename };
        })
      );
  }
}
