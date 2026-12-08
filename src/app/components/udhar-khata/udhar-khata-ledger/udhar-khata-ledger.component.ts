import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, Subscription } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';

import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { IndianNumberPipe } from '../../../shared/pipes/indian-number.pipe';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { EncryptionService } from '../../../shared/services/encryption.service';
import { UdharKhataService } from '../../../services/udhar-khata.service';
import type { UdharKhataLedgerResult } from '../../../models/udhar-khata.model';

/**
 * Full timeline of one vendor: every udhar given and every return received,
 * in date order, with a running balance beside each row.
 */
@Component({
  selector: 'app-udhar-khata-ledger',
  standalone: true,
  imports: [CommonModule, RouterModule, LoaderComponent, IndianNumberPipe],
  templateUrl: './udhar-khata-ledger.component.html',
  styleUrls: ['./udhar-khata-ledger.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UdharKhataLedgerComponent implements OnInit, OnDestroy {
  isLoading = false;
  isExporting = false;
  ledger: UdharKhataLedgerResult | null = null;

  private customerId: number | null = null;
  private destroy$ = new Subject<void>();
  private subscriptions: Subscription[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private udharService: UdharKhataService,
    private snackbar: SnackbarService,
    private encryption: EncryptionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const encryptedId = this.route.snapshot.paramMap.get('encryptedId');
    const decrypted = encryptedId ? this.encryption.decrypt(encryptedId) : '';
    const parsed = Number(decrypted);

    if (!Number.isFinite(parsed) || parsed <= 0) {
      this.snackbar.error('That vendor could not be opened.');
      void this.router.navigate(['/udhar-khata']);
      return;
    }

    this.customerId = parsed;
    this.loadLedger();
  }

  private loadLedger(): void {
    if (this.customerId == null) {
      return;
    }
    this.isLoading = true;
    const sub = this.udharService
      .customerLedger(this.customerId)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (response) => {
          if (response?.success === false || !response?.data) {
            this.ledger = null;
            this.snackbar.error(response?.message || 'Could not load this vendor khata.');
            return;
          }
          this.ledger = response.data;
        },
        error: (err) => {
          this.ledger = null;
          this.snackbar.error(err?.error?.message || 'Could not load this vendor khata.');
        }
      });
    this.subscriptions.push(sub);
  }

  back(): void {
    void this.router.navigate(['/udhar-khata']);
  }

  addEntry(type: 'GIVEN' | 'RECEIVED'): void {
    if (this.customerId == null) {
      return;
    }
    void this.router.navigate(['/udhar-khata/create'], {
      queryParams: { customerId: this.customerId, entryType: type }
    });
  }

  /** Download this vendor's khata as Excel (entries + summary for the vendor). */
  exportExcel(): void {
    if (this.customerId == null || this.isExporting) {
      return;
    }
    this.isExporting = true;
    this.cdr.markForCheck();

    const sub = this.udharService
      .exportExcel({ customerId: this.customerId })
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
          this.snackbar.success('Vendor khata downloaded successfully.');
        },
        error: () => {
          this.snackbar.error('Could not download this vendor khata. Please try again.');
        }
      });
    this.subscriptions.push(sub);
  }

  typeLabel(type: string): string {
    return type === 'RECEIVED' ? 'Returned' : 'Udhar';
  }

  typeBadgeClass(type: string): string {
    return type === 'RECEIVED' ? 'badge-received' : 'badge-given';
  }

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

  ngOnDestroy(): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions = [];
    this.destroy$.next();
    this.destroy$.complete();
    this.ledger = null;
  }
}
