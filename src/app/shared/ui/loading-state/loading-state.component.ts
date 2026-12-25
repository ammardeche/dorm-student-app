import { Component, input } from '@angular/core';

/**
 * Full-area loading indicator: our logo, floor by floor lighting up (bottom row first).
 * Use it in place of a page-level spinner. For a button that is busy, keep the small ion-spinner.
 *
 * It stays invisible for the first 250 ms (pure CSS, see the .scss), so a fast
 * request does not make the logo flash on and off.
 */
@Component({
  selector: 'app-loading-state',
  templateUrl: './loading-state.component.html',
  styleUrl: './loading-state.component.scss',
  host: {
    class: 'flex flex-col items-center gap-4',
    role: 'status',
    'aria-live': 'polite',
    '[attr.aria-label]': 'message()',
  },
})
export class LoadingStateComponent {
  /** Short text under the logo. Also read aloud by screen readers. */
  readonly message = input('Loading...');
}
