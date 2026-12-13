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
    box: 'bg-[#FEF3F2]! text-[#912018]!',
    iconBox: 'bg-[#D92D20]',
  },
  'due-soon': {
    icon: 'clock',
    role: 'status',
    box: 'bg-[#FFF7E6]! text-[#92400E]!',
    iconBox: 'bg-[#D97706]',
  },
  'all-paid': {
    icon: 'check',
    role: 'status',
    box: 'bg-[#ECFDF5]! text-[#065F46]!',
    iconBox: 'bg-[#047857]',
  },
  checkout: {
    icon: 'exit',
    role: 'status',
    box: 'bg-[#EEF2FF]! text-[#3730A3]!',
    iconBox: 'bg-[#4F46E5] shadow-[0_1px_2px_rgba(79,70,229,.24),0_6px_16px_rgba(79,70,229,.20)]',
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
