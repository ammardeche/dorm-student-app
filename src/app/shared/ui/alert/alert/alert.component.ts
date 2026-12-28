import { Component, computed, input } from '@angular/core';

const VARIANTS = {
  error: { box: 'bg-overdue-bg', text: 'text-overdue-strong', icon: 'var(--status-overdue-text)' },
  warning: { box: 'bg-pending-bg', text: 'text-pending-strong', icon: 'var(--status-pending-text)' },
} as const;

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss'],
  imports: [],
})
export class AlertComponent {
  readonly variant = input<keyof typeof VARIANTS>('error');
  protected readonly style = computed(() => VARIANTS[this.variant()]);
}
