import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Payment, PaymentStatus } from '../../../../core/models';
import { MoneyPipe } from '../../../../shared/pipes/money-pipe';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { type Icon3dName, Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';

interface StatusLook {
  icon: Icon3dName;
  tile: string;
  text: string;
}

const LOOKS: Record<PaymentStatus, StatusLook> = {
  Paid: { icon: 'check', tile: 'bg-paid-bg text-paid', text: 'text-paid' },
  Pending: { icon: 'clock-pending', tile: 'bg-pending-bg text-pending', text: 'text-pending' },
  Overdue: { icon: 'warn', tile: 'bg-overdue-bg text-overdue', text: 'text-overdue' },
};

@Component({
  imports: [Icon3dComponent, IconComponent, RouterLink, MoneyPipe],
  selector: 'app-payment-row',
  templateUrl: './payment-row.component.html',
})
export class PaymentRowComponent {
  readonly payment = input.required<Payment>();

  protected readonly look = computed(() => LOOKS[this.payment().status]);
  protected readonly route = computed(() => `/tabs/payments/${String(this.payment().id)}`);

  // TODO (you): "December 2026"
  protected readonly month = computed(
    () => `${String(this.payment().paymentMonth)}/${String(this.payment().paymentYear)}`,
  );

  // TODO (you): "Due 15 Dec" | "24 days late" | "Paid 9 Oct · Transfer"
  protected readonly sub = computed(() => this.payment().status);
}
