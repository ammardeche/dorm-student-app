import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import { IconComponent, type IconName } from '../../../../shared/ui/icon/icon.component';

export type BannerVariant = 'overdue' | 'due-soon' | 'all-paid' | 'checkout';

interface BannerLook {
  icon: IconName;
  role: 'alert' | 'status';
  box: string;
  iconBox: string;
}

const BANNER_LOOKS: Record<BannerVariant, BannerLook> = {
  overdue: {
    icon: 'alert',
    role: 'alert',
    box: 'bg-overdue-bg! text-overdue-strong!',
    iconBox: 'bg-overdue',
  },
  'due-soon': {
    icon: 'clock',
    role: 'status',
    box: 'bg-pending-bg! text-pending-strong!',
    iconBox: 'bg-pending',
  },
  'all-paid': {
    icon: 'check',
    role: 'status',
    box: 'bg-paid-bg! text-paid-strong!',
    iconBox: 'bg-paid',
  },
  checkout: {
    icon: 'exit',
    role: 'status',
    box: 'bg-app-primary-soft! text-app-primary-strong!',
    iconBox: 'bg-app-primary shadow-[var(--shadow-primary)]',
  },
};

@Component({
  selector: 'app-home-banner',
  templateUrl: './home-banner.component.html',
  imports: [RouterLink, IconComponent],
})
export class HomeBannerComponent {
  readonly variant = input.required<BannerVariant>();
  readonly heading = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly route = input.required<string>();

  protected readonly look = computed(() => BANNER_LOOKS[this.variant()]);
}
