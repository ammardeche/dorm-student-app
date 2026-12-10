import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-step-dots-component',
  templateUrl: './step-dots-component.component.html',
  styleUrls: ['./step-dots-component.component.scss'],
  imports: [],
})
export class StepDotsComponentComponent {
  readonly current = input.required<number>();
  readonly total = input.required<number>();

  //  *
  protected readonly dots = computed(() => Array.from({ length: this.total() }, (_, i) => i));

  constructor() {}
}
