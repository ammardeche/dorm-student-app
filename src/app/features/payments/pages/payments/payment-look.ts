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
    tile: 'bg-[#ECFDF5] text-[#047857]',
    text: 'text-[#047857]',
    hero: 'bg-[#ECFDF5] text-[#065F46]',
    badge: 'bg-[#047857]',
  },
  Pending: {
    icon: 'clock',
    tile: 'bg-[#FFF7E6] text-[#B45309]',
    text: 'text-[#B45309]',
    hero: 'bg-[#FFF7E6] text-[#92400E]',
    badge: 'bg-[#B45309]',
  },
  Overdue: {
    icon: 'alert',
    tile: 'bg-[#FEF3F2] text-[#D92D20]',
    text: 'text-[#D92D20]',
    hero: 'bg-[#FEF3F2] text-[#912018]',
    badge: 'bg-[#D92D20]',
  },
};
