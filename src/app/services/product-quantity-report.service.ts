import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ProductQuantityReportPageResponse,
  ProductQuantityReportSearchPayload,
  ProductQuantityReportExportPayload,
  ProductQuantityReportRow
} from '../models/product-quantity-report.model';

@Injectable({
  providedIn: 'root'
})
export class ProductQuantityReportService {
  private baseUrl = `${environment.apiUrl}/api/reports/product-quantity`;

  constructor(private http: HttpClient) {}

  searchSaleQuantity(
    payload: ProductQuantityReportSearchPayload
  ): Observable<ProductQuantityReportPageResponse<ProductQuantityReportRow>> {
    return this.http.post<ProductQuantityReportPageResponse<ProductQuantityReportRow>>(
      `${this.baseUrl}/sale/search`,
      payload
    );
  }

  searchPurchaseQuantity(
    payload: ProductQuantityReportSearchPayload
  ): Observable<ProductQuantityReportPageResponse<ProductQuantityReportRow>> {
    return this.http.post<ProductQuantityReportPageResponse<ProductQuantityReportRow>>(
      `${this.baseUrl}/purchase/search`,
      payload
    );
  }

  exportProductQuantityExcel(
    payload: ProductQuantityReportExportPayload
  ): Observable<{ blob: Blob; filename: string }> {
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
            `product_quantity_report_${new Date().toISOString().slice(0, 10)}.xlsx`;
          const blob = new Blob([response.body!], {
            type:
              'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
          });
          return { blob, filename };
        })
      );
  }
}
