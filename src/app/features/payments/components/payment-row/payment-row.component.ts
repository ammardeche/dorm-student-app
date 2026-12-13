import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Payment, PaymentStatus } from '../../../../core/models';
import { MoneyPipe } from '../../../../shared/pipes/money-pipe';
import { type IconName, IconComponent } from '../../../../shared/ui/icon/icon.component';

interface StatusLook {
  icon: IconName;
  tile: string;
  text: string;
}

const LOOKS: Record<PaymentStatus, StatusLook> = {
  Paid: { icon: 'check', tile: 'bg-[#ECFDF5] text-[#047857]', text: 'text-[#047857]' },
  Pending: { icon: 'clock', tile: 'bg-[#FFF7E6] text-[#B45309]', text: 'text-[#B45309]' },
  Overdue: { icon: 'alert', tile: 'bg-[#FEF3F2] text-[#D92D20]', text: 'text-[#D92D20]' },
};

@Component({
  imports: [IconComponent, RouterLink, MoneyPipe],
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
