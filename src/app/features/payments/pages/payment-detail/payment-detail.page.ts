import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { MoneyPipe } from '../../../../shared/pipes/money-pipe';
import { IconComponent } from '../../../../shared/ui/icon/icon.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { PAYMENT_LOOKS } from '../payments/payment-look';

import { PAYMENTS } from './payments.mock';

interface Fact {
  label: string;
  value: string;
  accent?: boolean; // coloured value (Status, Days late when overdue)
}

@Component({
  selector: 'app-payment-detail',
  templateUrl: './payment-detail.page.html',
  imports: [IonContent, PageHeaderComponent, IconComponent, MoneyPipe, RouterLink],
})
export class PaymentDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly id = Number(this.route.snapshot.paramMap.get('id'));

  protected readonly looks = PAYMENT_LOOKS;
  protected readonly payment = computed(() => PAYMENTS.find((p) => p.id === this.id) ?? null);

  // TODO (you): "October 2026 rent"
  protected readonly period = computed(() => 'TODO');
  // TODO (you): "Paid on 9 Oct 2026, 6 days before the due date" | "Due in 6 days, on 15 Dec 2026" | "24 days late · due 15 Nov 2026"
  protected readonly heroLine = computed(() => 'TODO');
  // TODO (you): the list of facts (see the design)
  protected readonly facts = computed<Fact[]>(() => []);
}
