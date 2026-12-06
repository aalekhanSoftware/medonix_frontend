import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subject, Subscription } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';

import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { SearchableSelectComponent } from '../../../shared/components/searchable-select/searchable-select.component';
import { IndianNumberPipe } from '../../../shared/pipes/indian-number.pipe';
import { SnackbarService } from '../../../shared/services/snackbar.service';
import { EncryptionService } from '../../../shared/services/encryption.service';
import { AuthService } from '../../../services/auth.service';
import { CustomerService } from '../../../services/customer.service';
import { UdharKhataService } from '../../../services/udhar-khata.service';
import { UDHAR_KHATA_DRAFT_KEY } from '../udhar-khata-list/udhar-khata-list.component';
import type {
  UdharEntryType,
  UdharKhataLedgerResult,
  UdharKhataWriteRequest
} from '../../../models/udhar-khata.model';

interface CustomerOption {
  id: number;
  name: string;
}

/** Row the list screen leaves behind when the user presses Edit. */
interface UdharKhataDraft {
  id: number;
  customerId: number;
  entryType: UdharEntryType;
  entryDate: string;
  amount: number;
  referenceNo?: string;
  remarks?: string;
}

@Component({
  selector: 'app-udhar-khata-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    LoaderComponent,
    SearchableSelectComponent,
    IndianNumberPipe
  ],
  templateUrl: './udhar-khata-form.component.html',
  styleUrls: ['./udhar-khata-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UdharKhataFormComponent implements OnInit, OnDestroy {
  form!: FormGroup;

  isEditMode = false;
  isLoading = false;

  customers: CustomerOption[] = [];

  /** Balance of the vendor currently selected, shown as a quiet summary card. */
  customerBalance: UdharKhataLedgerResult | null = null;
  isLoadingBalance = false;

  readonly isDealer: boolean;

  private entryId: number | null = null;
  private destroy$ = new Subject<void>();
  private subscriptions: Subscription[] = [];

  constructor(
    private fb: FormBuilder,
    private udharService: UdharKhataService,
    private customerService: CustomerService,
    private snackbar: SnackbarService,
    private router: Router,
    private route: ActivatedRoute,
    private encryption: EncryptionService,
    private authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {
    this.isDealer = this.authService.hasRole('DEALER');
    this.form = this.fb.group({
      customerId: [{ value: null, disabled: this.isDealer }, this.isDealer ? [] : [Validators.required]],
      entryType: ['GIVEN' as UdharEntryType, [Validators.required]],
      entryDate: [this.today(), [Validators.required]],
      amount: [null, [Validators.required, Validators.min(0.01)]],
      referenceNo: [''],
      remarks: ['']
    });
  }

  ngOnInit(): void {
    this.loadCustomers();
    this.readDraft();
    this.applyQueryParams();

    this.form
      .get('customerId')!
      .valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((customerId: number | null) => {
        this.onCustomerChanged(customerId);
      });

    // A draft or a link may already carry a vendor, so load its baki up front.
    // A dealer login has no vendor control; the server fills in the linked
    // vendor, so ask for the balance without an id.
    const selectedCustomer = this.currentCustomerId();
    if (selectedCustomer != null) {
      this.loadBalance(selectedCustomer);
    } else if (this.isDealer) {
      this.loadBalance(null);
    }
  }

  // ------------------------------------------------------------------
  // Setup
  // ------------------------------------------------------------------

  private today(): string {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${now.getFullYear()}-${month}-${day}`;
  }

  loadCustomers(): void {
    if (this.isDealer) {
      return;
    }
    const sub = this.customerService
      .getCustomers({ status: 'A' })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          const list = Array.isArray(response?.data) ? response.data : [];
          this.customers = list
            .filter((c: any) => c?.id != null)
            .map((c: any) => ({ id: Number(c.id), name: String(c.name ?? '') }));
          this.cdr.markForCheck();
        },
        error: () => {
          this.customers = [];
          this.snackbar.error('Could not load the vendor list.');
        }
      });
    this.subscriptions.push(sub);
  }

  private readDraft(): void {
    const stored = localStorage.getItem(UDHAR_KHATA_DRAFT_KEY);
    if (!stored) {
      return;
    }

    const decrypted = this.encryption.decrypt(stored) as unknown;
    let draft: UdharKhataDraft | null = null;

    if (typeof decrypted === 'string' && decrypted) {
      try {
        draft = JSON.parse(decrypted) as UdharKhataDraft;
      } catch {
        draft = null;
      }
    } else if (decrypted && typeof decrypted === 'object' && !Array.isArray(decrypted)) {
      draft = decrypted as UdharKhataDraft;
    }

    if (draft?.id == null) {
      return;
    }

    this.isEditMode = true;
    this.entryId = draft.id;

    this.form.patchValue({
      customerId: this.isDealer ? null : draft.customerId ?? null,
      entryType: draft.entryType === 'RECEIVED' ? 'RECEIVED' : 'GIVEN',
      entryDate: this.toInputDate(draft.entryDate),
      amount: draft.amount ?? null,
      referenceNo: draft.referenceNo ?? '',
      remarks: draft.remarks ?? ''
    });
  }

  /**
   * The vendor khata screen can jump straight into a new entry for a vendor, so
   * pick those hints up when there is no draft to restore.
   */
  private applyQueryParams(): void {
    if (this.isEditMode) {
      return;
    }

    const params = this.route.snapshot.queryParamMap;
    const rawCustomerId = params.get('customerId');
    const customerId = rawCustomerId == null ? NaN : Number(rawCustomerId);
    const entryType = params.get('entryType');

    if (Number.isFinite(customerId) && customerId > 0 && !this.isDealer) {
      this.form.get('customerId')!.setValue(customerId, { emitEvent: false });
    }
    if (entryType === 'RECEIVED' || entryType === 'GIVEN') {
      this.form.get('entryType')!.setValue(entryType, { emitEvent: false });
    }
  }

  private onCustomerChanged(customerId: number | null): void {
    this.customerBalance = null;

    if (customerId == null) {
      this.cdr.markForCheck();
      return;
    }
    this.loadBalance(customerId);
  }

  // ------------------------------------------------------------------
  // Lookups
  // ------------------------------------------------------------------

  private loadBalance(customerId: number | null): void {
    this.isLoadingBalance = true;
    const sub = this.udharService
      .customerLedger(customerId)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.isLoadingBalance = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: (response) => {
          this.customerBalance = response?.data ?? null;
        },
        error: () => {
          this.customerBalance = null;
        }
      });
    this.subscriptions.push(sub);
  }

  // ------------------------------------------------------------------
  // Submit
  // ------------------------------------------------------------------

  onSubmit(): void {
    if (this.isLoading) {
      return;
    }
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.snackbar.error(this.firstError());
      return;
    }

    const value = this.form.getRawValue();
    const payload: UdharKhataWriteRequest & { id?: number } = {
      customerId: this.isDealer ? null : value.customerId,
      entryType: value.entryType,
      entryDate: value.entryDate,
      amount: Number(value.amount),
      referenceNo: (value.referenceNo || '').trim() || null,
      remarks: (value.remarks || '').trim() || null
    };

    this.isLoading = true;
    const request$ =
      this.isEditMode && this.entryId != null
        ? this.udharService.update({ ...payload, id: this.entryId })
        : this.udharService.create(payload);

    const sub = request$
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
            this.snackbar.error(response?.message || 'The entry could not be saved.');
            return;
          }
          this.snackbar.success(response?.message || (this.isEditMode ? 'Udhar entry updated.' : 'Udhar entry saved.'));
          localStorage.removeItem(UDHAR_KHATA_DRAFT_KEY);
          void this.router.navigate(['/udhar-khata']);
        },
        error: (err) => {
          this.snackbar.error(err?.error?.message || 'The entry could not be saved. Please try again.');
        }
      });
    this.subscriptions.push(sub);
  }

  cancel(): void {
    localStorage.removeItem(UDHAR_KHATA_DRAFT_KEY);
    void this.router.navigate(['/udhar-khata']);
  }

  private firstError(): string {
    const customer = this.form.get('customerId');
    if (customer?.hasError('required')) {
      return 'Select a vendor.';
    }
    const amount = this.form.get('amount');
    if (amount?.hasError('required')) {
      return 'Enter the amount.';
    }
    if (amount?.hasError('min')) {
      return 'Amount must be greater than zero.';
    }
    const date = this.form.get('entryDate');
    if (date?.hasError('required')) {
      return 'Pick the date.';
    }
    return 'Please check the highlighted fields.';
  }

  // ------------------------------------------------------------------
  // Template helpers
  // ------------------------------------------------------------------

  currentType(): UdharEntryType {
    return (this.form.get('entryType')!.value as UdharEntryType) ?? 'GIVEN';
  }

  setType(type: UdharEntryType): void {
    if (this.currentType() === type) {
      return;
    }
    this.form.get('entryType')!.setValue(type);
  }

  private currentCustomerId(): number | null {
    const raw = this.form.get('customerId')!.value;
    return raw == null || raw === '' ? null : Number(raw);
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

  private toInputDate(value: string | null | undefined): string {
    if (!value) {
      return this.today();
    }
    return String(value).split('T')[0];
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions = [];
    this.destroy$.next();
    this.destroy$.complete();
    this.customers = [];
    this.customerBalance = null;
    this.form?.reset();
  }
}
