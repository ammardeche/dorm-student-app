import type { PaymentStatus } from '../../../../core/models';
import type { IconName } from '../../../../shared/ui/icon/icon.component';

export interface PaymentLook {
  icon: IconName;
  tile: string; // row icon tile
  text: string; // accent text
  hero: string; // detail hero card
  badge: string; // detail status pill
}

export const PAYMENT_LOOKS: Record<PaymentStatus, PaymentLook> = {
  Paid: {
    icon: 'check',
    tile: 'bg-paid-bg text-paid',
    text: 'text-paid',
    hero: 'surface-hero',
    badge: 'bg-paid-dark/20 text-paid-dark',
  },
  Pending: {
    icon: 'clock',
    tile: 'bg-pending-bg text-pending',
    text: 'text-pending',
    hero: 'surface-hero',
    badge: 'bg-pending-dark/20 text-pending-dark',
  },
  Overdue: {
    icon: 'alert',
    tile: 'bg-overdue-bg text-overdue',
    text: 'text-overdue',
    hero: 'surface-hero',
    badge: 'bg-overdue-dark/20 text-overdue-dark',
  },
};
