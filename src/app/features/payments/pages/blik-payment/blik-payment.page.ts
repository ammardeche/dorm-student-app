import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonButton, IonContent } from '@ionic/angular';

import { MoneyPipe } from '../../../../shared/pipes/money-pipe';
import { LoadingStateComponent } from '../../../../shared/ui/loading-state/loading-state.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { PaymentDetailService } from '../payment-detail/payment-detail.service';

type BlikStep = 'enter' | 'waiting' | 'success' | 'declined';

/**
 * PROTOTYPE ONLY. No request is sent anywhere and no money moves.
 * The "bank" is a timer: code 000000 is declined, every other 6-digit code is accepted after 3 seconds.
 * Real integration (create BLIK payment on the API, wait for the bank, read the result) is listed in OVERNIGHT_WORK_REPORT.md.
 */
@Component({
  selector: 'app-blik-payment',
  templateUrl: './blik-payment.page.html',
  styleUrls: ['./blik-payment.page.scss'],
  imports: [IonContent, IonButton, PageHeaderComponent, LoadingStateComponent, MoneyPipe],
})
export class BlikPaymentPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly paymentDetailService = inject(PaymentDetailService);
  private readonly id = Number(this.route.snapshot.paramMap.get('id'));
  private timer: ReturnType<typeof setTimeout> | undefined;

  // the payment is real data from the API; only the BLIK payment below is simulated
  protected readonly payment = this.paymentDetailService.payment;
  protected readonly loading = this.paymentDetailService.loading;
  protected readonly error = this.paymentDetailService.error;

  protected readonly step = signal<BlikStep>('enter');
  protected readonly code = signal('');

  /** "123 456": three digits, a space, three digits */
  protected readonly codeLabel = computed(() => {
    const c = this.code();
    return c.length > 3 ? `${c.slice(0, 3)} ${c.slice(3)}` : c;
  });
  protected readonly slots = [0, 1, 2, 3, 4, 5];
  protected readonly canPay = computed(() => this.code().length === 6);

  constructor() {
    this.paymentDetailService.loadPayment(this.id);
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  protected onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digits = input.value.replace(/\D/g, '').slice(0, 6);
    input.value = digits; // remove letters and extra digits from the box itself
    this.code.set(digits);
  }

  protected pay(): void {
    if (!this.canPay()) return;
    this.step.set('waiting');
    this.timer = setTimeout(() => this.step.set(this.code() === '000000' ? 'declined' : 'success'), 3000);
  }

  protected cancelWaiting(): void {
    clearTimeout(this.timer);
    this.step.set('enter');
  }

  protected retry(): void {
    this.code.set('');
    this.step.set('enter');
  }

  protected done(): void {
    void this.router.navigate(['/tabs/payments']);
  }
}
