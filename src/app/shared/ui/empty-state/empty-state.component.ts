import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
  host: { class: 'block' },
})
export class EmptyStateComponent {
  readonly title = input.required<string>();
  readonly message = input.required<string>();
}
