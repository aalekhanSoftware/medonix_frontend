import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit
} from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { AuthService } from '../../../services/auth.service';
import { CustomerService } from '../../../services/customer.service';
import { ProductQuantityReportService } from '../../../services/product-quantity-report.service';
import {
  ProductQuantityReportRow,
  ProductQuantityReportSearchPayload,
  ProductQuantityReportPageResponse,
  ProductQuantityReportExportPayload
} from '../../../models/product-quantity-report.model';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { SearchableSelectComponent } from '../../../shared/components/searchable-select/searchable-select.component';
import { IndianNumberPipe } from '../../../shared/pipes/indian-number.pipe';

/**
 * Product Quantity Report screen.
 *
 * Displays product-wise aggregated quantities from Sales and Purchases,
 * ordered by total quantity descending.
 *
 * Filters:
 *   - From Date / To Date (required)
 *   - Customer (optional; hidden for DEALER role, forced to dealer's customer)
 *
 * Excel export produces a workbook with two sheets:
 *   1. Sales  — product_name, product_code, total_quantity (descending)
 *   2. Purchase — product_name, product_code, total_quantity (descending)
 */
@Component({
  selector: 'app-product-quantity-report',
  templateUrl: './product-quantity-report.component.html',
  styleUrls: ['./product-quantity-report.component.scss'],
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LoaderComponent,
    PaginationComponent,
    SearchableSelectComponent,
    IndianNumberPipe
  ]
})
export class ProductQuantityReportComponent implements OnInit, OnDestroy {
  form!: FormGroup;

  customers: any[] = [];
  canShowCustomerFilter = false;

  saleRows: ProductQuantityReportRow[] = [];
  purchaseRows: ProductQuantityReportRow[] = [];

  isLoading = false;
  isExporting = false;
  isLoadingCustomers = false;

  currentPage = 0;
  pageSize = 25;
  pageSizeOptions = [10, 25, 50, 100];
  totalElements = 0;
  totalPages = 0;

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private authService: AuthService,
    private customerService: CustomerService,
    private productQuantityReportService: ProductQuantityReportService,
    private snackbar: SnackbarService
  ) {
    this.initForm();
  }

  ngOnInit(): void {
    this.canShowCustomerFilter = !this.authService.hasRole('DEALER');
    if (this.canShowCustomerFilter) {
      this.loadCustomers();
    }
    this.onSearch(undefined, true);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    const today = new Date();
    const fromDate = new Date(today.getFullYear(), today.getMonth(), 1); // first day of current month

    this.form = this.fb.group({
      fromDate: [this.formatDateInput(fromDate), Validators.required],
      toDate: [this.formatDateInput(today), Validators.required],
      customerId: ['']
    });
  }

  private formatDateInput(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  private formatDateApi(dateStr: string): string {
    if (!dateStr) {
      return dateStr;
    }
    const [year, month, day] = dateStr.split('-');
    if (!year || !month || !day) {
      return dateStr;
    }
    return `${day}-${month}-${year}`;
  }

  private loadCustomers(): void {
    this.isLoadingCustomers = true;
    this.customerService
      .getCustomers({ status: 'A' })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          if (response?.success && Array.isArray(response.data)) {
            this.customers = response.data;
          } else if (Array.isArray(response?.data)) {
            this.customers = response.data;
          } else if (Array.isArray(response)) {
            this.customers = response;
          }
          this.isLoadingCustomers = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.isLoadingCustomers = false;
          this.snackbar.error('Failed to load customers');
          this.cdr.markForCheck();
        }
      });
  }

  refreshCustomers(): void {
    if (this.isLoadingCustomers) {
      return;
    }
    this.isLoadingCustomers = true;
    this.customerService
      .refreshCustomers()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          if (response?.success && Array.isArray(response.data)) {
            this.customers = response.data;
          }
          this.isLoadingCustomers = false;
          this.snackbar.success('Customers refreshed successfully');
          this.cdr.markForCheck();
        },
        error: () => {
          this.isLoadingCustomers = false;
          this.snackbar.error('Failed to refresh customers');
          this.cdr.markForCheck();
        }
      });
  }

  onSearch(event?: Event, skipValidation = false): void {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    if (!skipValidation) {
      Object.keys(this.form.controls).forEach(key =>
        this.form.get(key)?.markAsTouched()
      );
      if (this.form.invalid) {
        this.snackbar.error('Please enter valid filter values');
        return;
      }
      if (!this.isDateRangeValid()) {
        return;
      }
    }

    this.isLoading = true;
    this.cdr.markForCheck();

    const payload = this.buildPayload(this.currentPage, this.pageSize);

    // Load both sale and purchase quantities in parallel
    this.productQuantityReportService
      .searchSaleQuantity(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (result: ProductQuantityReportPageResponse) => {
          this.saleRows = Array.isArray(result?.content) ? result.content : [];
          this.totalElements = Number(result?.totalElements ?? 0);
          this.totalPages = Number(result?.totalPages ?? 0);
          this.loadPurchaseQuantity(payload);
        },
        error: (error: any) => {
          this.saleRows = [];
          this.totalElements = 0;
          this.totalPages = 0;
          this.isLoading = false;
          this.snackbar.error(error?.error?.message || 'Failed to load sales quantity report');
          this.cdr.markForCheck();
        }
      });
  }

  private loadPurchaseQuantity(payload: ProductQuantityReportSearchPayload): void {
    this.productQuantityReportService
      .searchPurchaseQuantity(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (result: ProductQuantityReportPageResponse) => {
          this.purchaseRows = Array.isArray(result?.content) ? result.content : [];
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: (error: any) => {
          this.purchaseRows = [];
          this.isLoading = false;
          this.snackbar.error(error?.error?.message || 'Failed to load purchase quantity report');
          this.cdr.markForCheck();
        }
      });
  }

  exportExcel(): void {
    if (this.isExporting || this.isLoading) {
      return;
    }
    if (!this.isDateRangeValid()) {
      return;
    }

    this.isExporting = true;
    this.cdr.markForCheck();

    const payload: ProductQuantityReportExportPayload = {};
    const startDate = this.formatDateApi(this.form.get('fromDate')?.value);
    const endDate = this.formatDateApi(this.form.get('toDate')?.value);
    if (startDate) {
      payload.startDate = startDate;
    }
    if (endDate) {
      payload.endDate = endDate;
    }
    const customerId = this.form.get('customerId')?.value;
    if (customerId !== '' && customerId != null) {
      payload.customerId = Number(customerId);
    }

    this.productQuantityReportService
      .exportProductQuantityExcel(payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: ({ blob, filename }) => {
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
          this.isExporting = false;
          this.snackbar.success('Product quantity report downloaded successfully');
          this.cdr.markForCheck();
        },
        error: (error: any) => {
          this.finishExportWithError(error);
        }
      });
  }

  resetForm(): void {
    const today = new Date();
    const fromDate = new Date(today.getFullYear(), today.getMonth(), 1);

    this.form.patchValue({
      fromDate: this.formatDateInput(fromDate),
      toDate: this.formatDateInput(today),
      customerId: ''
    });
    this.form.markAsUntouched();
    this.currentPage = 0;
    this.saleRows = [];
    this.purchaseRows = [];
    this.totalElements = 0;
    this.totalPages = 0;
    this.cdr.markForCheck();
    this.onSearch(undefined, true);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.onSearch(undefined, true);
  }

  onPageSizeChange(size: number): void {
    this.pageSize = Number(size);
    this.currentPage = 0;
    this.onSearch(undefined, true);
  }

  trackByProductCode(_index: number, row: ProductQuantityReportRow): string {
    return row.product_code;
  }

  private buildPayload(currentPage: number, perPageRecord: number): ProductQuantityReportSearchPayload {
    const values = this.form.value;
    const payload: ProductQuantityReportSearchPayload = {
      currentPage,
      perPageRecord
    };

    if (values.fromDate) {
      payload.startDate = this.formatDateApi(values.fromDate);
    }
    if (values.toDate) {
      payload.endDate = this.formatDateApi(values.toDate);
    }
    if (values.customerId !== '' && values.customerId != null) {
      payload.customerId = Number(values.customerId);
    }
    return payload;
  }

  private finishExportWithError(error: any): void {
    const fallback = 'Failed to export report';
    const body = error?.error;

    if (body instanceof Blob) {
      body
        .text()
        .then(text => {
          let message = fallback;
          try {
            const parsed = JSON.parse(text);
            if (parsed?.message) {
              message = parsed.message;
            }
          } catch {
            // non-JSON error body — keep fallback
          }
          this.applyExportError(message);
        })
        .catch(() => this.applyExportError(fallback));
      return;
    }

    this.applyExportError(body?.message || fallback);
  }

  private applyExportError(message: string): void {
    this.isExporting = false;
    this.snackbar.error(message);
    this.cdr.markForCheck();
  }

  private isDateRangeValid(): boolean {
    const fromDate = this.form.get('fromDate')?.value;
    const toDate = this.form.get('toDate')?.value;
    const today = this.formatDateInput(new Date());

    if (!fromDate || !toDate) {
      return true;
    }
    if (String(fromDate) > today) {
      this.snackbar.error('From date cannot be in the future');
      return false;
    }
    if (String(toDate) > today) {
      this.snackbar.error('To date cannot be in the future');
      return false;
    }
    if (fromDate > toDate) {
      this.snackbar.error('From date cannot be after To date');
      return false;
    }
    return true;
  }
}
