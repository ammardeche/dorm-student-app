import { Component, computed, input, OnInit } from '@angular/core';

const VARIANTS = {
  error: { box: 'bg-[#FEF3F2]', text: 'text-[#912018]', icon: '#D92D20' },
  warning: { box: 'bg-amber-50', text: 'text-amber-800', icon: '#B45309' },
} as const;

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss'],
  imports: [],
})
export class AlertComponent implements OnInit {
  readonly variant = input<keyof typeof VARIANTS>('error');
  protected readonly style = computed(() => VARIANTS[this.variant()]);

  ngOnInit(): void {}
}
