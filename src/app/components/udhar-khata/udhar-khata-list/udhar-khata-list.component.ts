import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Subject, Subscription } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';

import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { SearchableSelectComponent } from '../../../shared/components/searchable-select/searchable-select.component';
import { IndianNumberPipe } from '../../../shared/pipes/indian-number.pipe';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { EncryptionService } from '../../../shared/services/encryption.service';
import { AuthService } from '../../../services/auth.service';
import { CustomerService } from '../../../services/customer.service';
import { UdharKhataService } from '../../../services/udhar-khata.service';
import type {
  UdharKhataEntry,
  UdharKhataSearchRequest,
  UdharKhataSummaryRow
} from '../../../models/udhar-khata.model';

/** localStorage key used to carry the row being edited into the form screen. */
export const UDHAR_KHATA_DRAFT_KEY = 'udharKhataDraft';

type UdharTab = 'entries' | 'summary';

@Component({
  selector: 'app-udhar-khata-list',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    LoaderComponent,
    PaginationComponent,
    SearchableSelectComponent,
    IndianNumberPipe
  ],
  templateUrl: './udhar-khata-list.component.html',
  styleUrls: ['./udhar-khata-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UdharKhataListComponent implements OnInit, OnDestroy {
  searchForm!: FormGroup;

  customers: { id: number; name: string }[] = [];
  isLoadingCustomers = false;

  activeTab: UdharTab = 'entries';
  isLoading = false;
  isExporting = false;

  entries: UdharKhataEntry[] = [];
  summaryRows: UdharKhataSummaryRow[] = [];

  currentPage = 0;
  pageSize = 10;
  pageSizeOptions = [5, 10, 25, 50, 100];
  totalPages = 0;
  totalElements = 0;
  startIndex = 0;
  endIndex = 0;

  totalGiven = 0;
  totalReceived = 0;
  outstanding = 0;

  readonly isDealer: boolean;

  private destroy$ = new Subject<void>();
  private subscriptions: Subscription[] = [];

  constructor(
    private fb: FormBuilder,
    private udharService: UdharKhataService,
    private customerService: CustomerService,
    private snackbar: SnackbarService,
    private router: Router,
    private encryption: EncryptionService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {
    this.isDealer = this.authService.hasRole('DEALER');
    this.searchForm = this.fb.group({
      search: [''],
      customerId: [null],
      entryType: [null],
      startDate: [null],
      endDate: [null]
    });
  }

  ngOnInit(): void {
    this.loadCustomers();
    this.loadData();
  }

  // ------------------------------------------------------------------
  // Data loading
  // ------------------------------------------------------------------

  loadCustomers(): void {
    this.isLoadingCustomers = true;
    const sub = this.customerService
      .getCustomers({ status: 'A' })
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoadingCustomers = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (response) => {
          const list = Array.isArray(response?.data) ? response.data : [];
          this.customers = list
            .filter((c: any) => c?.id != null)
            .map((c: any) => ({ id: Number(c.id), name: String(c.name ?? '') }));
        },
        error: () => {
          this.customers = [];
          this.snackbar.error('Could not load the vendor list.');
        }
      });
    this.subscriptions.push(sub);
  }

  loadData(): void {
    if (this.activeTab === 'summary') {
      this.loadSummary();
      return;
    }
    this.loadEntries();
  }

  private loadEntries(): void {
    this.isLoading = true;
    const sub = this.udharService
      .search(this.buildRequest())
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (response) => {
          const data = response?.data;
          if (response?.success === false || !data) {
            this.resetEntries();
            this.snackbar.error(response?.message || 'Could not load the udhar entries.');
            return;
          }
          this.entries = data.content ?? [];
          this.totalElements = data.totalElements ?? 0;
          this.totalPages = data.totalPages ?? 0;
          this.totalGiven = Number(data.totalGiven ?? 0);
          this.totalReceived = Number(data.totalReceived ?? 0);
          this.outstanding = Number(data.outstanding ?? 0);
          this.updateIndexes();
        },
        error: (err) => {
          this.resetEntries();
          this.snackbar.error(err?.error?.message || 'Could not load the udhar entries.');
        }
      });
    this.subscriptions.push(sub);
  }

  private loadSummary(): void {
    this.isLoading = true;
    const sub = this.udharService
      .summary(this.buildRequest())
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (response) => {
          const data = response?.data;
          if (response?.success === false || !data) {
            this.resetSummary();
            this.snackbar.error(response?.message || 'Could not load the vendor summary.');
            return;
          }
          this.summaryRows = data.content ?? [];
          this.totalElements = data.totalElements ?? 0;
          this.totalPages = data.totalPages ?? 0;
          this.totalGiven = Number(data.totalGiven ?? 0);
          this.totalReceived = Number(data.totalReceived ?? 0);
          this.outstanding = Number(data.outstanding ?? 0);
          this.updateIndexes();
        },
        error: (err) => {
          this.resetSummary();
          this.snackbar.error(err?.error?.message || 'Could not load the vendor summary.');
        }
      });
    this.subscriptions.push(sub);
  }

  private buildRequest(): UdharKhataSearchRequest {
    const value = this.searchForm.value;
    return {
      search: (value.search || '').trim(),
      customerId: this.isDealer ? null : value.customerId || null,
      entryType: value.entryType || null,
      startDate: value.startDate || null,
      endDate: value.endDate || null,
      page: this.currentPage,
      size: this.pageSize,
      sortBy: 'entryDate',
      sortDir: 'desc'
    };
  }

  // ------------------------------------------------------------------
  // Filters and paging
  // ------------------------------------------------------------------

  onSearch(event?: Event): void {
    event?.preventDefault();
    this.currentPage = 0;
    this.loadData();
  }

  reset(event?: Event): void {
    event?.preventDefault();
    this.searchForm.reset({ search: '', customerId: null, entryType: null, startDate: null, endDate: null });
    this.currentPage = 0;
    this.pageSize = 10;
    this.loadData();
  }

  changeTab(tab: UdharTab): void {
    if (this.activeTab === tab) {
      return;
    }
    this.activeTab = tab;
    this.currentPage = 0;
    this.entries = [];
    this.summaryRows = [];
    this.loadData();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadData();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 0;
    this.loadData();
  }

  // ------------------------------------------------------------------
  // Row actions
  // ------------------------------------------------------------------

  goToCreate(): void {
    localStorage.removeItem(UDHAR_KHATA_DRAFT_KEY);
    void this.router.navigate(['/udhar-khata/create']);
  }

  /**
   * Downloads the current view as Excel. The active filters travel with the
   * request, so a selected vendor exports only that vendor; a dealer login is
   * scoped to its own vendor on the server.
   */
  exportExcel(): void {
    if (this.isExporting || this.isLoading) {
      return;
    }

    const payload = this.buildRequest();
    if (this.activeTab === 'summary') {
      // The type filter is hidden on the summary tab, so it must not silently
      // narrow the entries sheet of the workbook.
      payload.entryType = null;
    }

    this.isExporting = true;
    this.cdr.markForCheck();

    const sub = this.udharService
      .exportExcel(payload)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isExporting = false;
          this.cdr.markForCheck();
        })
      )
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
          this.snackbar.success('Udhar khata downloaded successfully.');
        },
        error: () => {
          this.snackbar.error('Could not download the udhar khata. Please try again.');
        }
      });
    this.subscriptions.push(sub);
  }

  onEdit(row: UdharKhataEntry): void {
    if (row?.id == null) {
      return;
    }
    const draft = {
      id: row.id,
      customerId: row.customerId,
      entryType: row.entryType,
      entryDate: this.toInputDate(row.entryDate),
      amount: row.amount,
      referenceNo: row.referenceNo ?? '',
      remarks: row.remarks ?? ''
    };
    localStorage.setItem(UDHAR_KHATA_DRAFT_KEY, this.encryption.encrypt(JSON.stringify(draft)));
    void this.router.navigate(['/udhar-khata/edit']);
  }

  onViewLedger(customerId: number): void {
    if (customerId == null) {
      return;
    }
    void this.router.navigate(['/udhar-khata/ledger', this.encryption.encrypt(String(customerId))]);
  }

  deleteRow(row: UdharKhataEntry): void {
    if (row?.id == null) {
      return;
    }
    const label = `${row.customerName || 'this vendor'} · ${this.formatDate(row.entryDate)}`;
    if (!confirm(`Delete the udhar entry for ${label}? This cannot be undone.`)) {
      return;
    }
    this.isLoading = true;
    const sub = this.udharService
      .delete(row.id)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (response) => {
          if (response?.success === false) {
            this.snackbar.error(response?.message || 'The entry could not be deleted.');
            return;
          }
          this.snackbar.success(response?.message || 'Udhar entry deleted.');
          this.loadData();
        },
        error: (err) => {
          this.snackbar.error(err?.error?.message || 'Could not delete this entry.');
        }
      });
    this.subscriptions.push(sub);
  }

  // ------------------------------------------------------------------
  // Display helpers
  // ------------------------------------------------------------------

  typeLabel(type: string): string {
    return type === 'RECEIVED' ? 'Returned' : 'Udhar';
  }

  typeBadgeClass(type: string): string {
    return type === 'RECEIVED' ? 'badge-received' : 'badge-given';
  }

  /** Negative balances mean more money came back than was given. */
  isNegative(value: number | null | undefined): boolean {
    return typeof value === 'number' && value < 0;
  }

  formatDate(value: string | null | undefined): string {
    if (!value) {
      return '—';
    }
    const parts = String(value).split('T')[0].split('-');
    if (parts.length !== 3) {
      return String(value);
    }
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  private toInputDate(value: string | null | undefined): string {
    if (!value) {
      return '';
    }
    return String(value).split('T')[0];
  }

  private updateIndexes(): void {
    this.startIndex = this.currentPage * this.pageSize;
    this.endIndex = Math.min(this.startIndex + this.pageSize, this.totalElements);
  }

  private resetEntries(): void {
    this.entries = [];
    this.totalElements = 0;
    this.totalPages = 0;
    this.totalGiven = 0;
    this.totalReceived = 0;
    this.outstanding = 0;
    this.updateIndexes();
  }

  private resetSummary(): void {
    this.summaryRows = [];
    this.totalElements = 0;
    this.totalPages = 0;
    this.totalGiven = 0;
    this.totalReceived = 0;
    this.outstanding = 0;
    this.updateIndexes();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions = [];
    this.destroy$.next();
    this.destroy$.complete();
    this.entries = [];
    this.summaryRows = [];
    this.customers = [];
    this.searchForm?.reset();
  }
}
