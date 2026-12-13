import { Component, input, model } from '@angular/core';

export interface SegmentOption<T extends string = string> {
  value: T;
  label: string;
  count?: number;
}

@Component({
  selector: 'app-segmented-control',
  templateUrl: './segmented-control.component.html',
  host: { class: 'block' },
})
export class SegmentedControlComponent<T extends string = string> {
  readonly options = input.required<readonly SegmentOption<T>[]>();
  readonly value = model.required<T>();
  /** Screen reader name, e.g. "Filter payments by status" */
  readonly label = input.required<string>();
}
