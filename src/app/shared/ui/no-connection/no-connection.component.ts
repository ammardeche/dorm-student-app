import { Component, input, output } from '@angular/core';
import { IonButton } from '@ionic/angular';

import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { IconComponent } from '../icon/icon.component';
import { Icon3dComponent } from '../icon-3d/icon-3d.component';

/**
 * "No connection" screen. Use it INSIDE a page, in place of the page content
 * (the header and the tab bar stay on screen).
 *
 * Show it only when the page's own request failed because the server could not
 * be reached (`ApiError.isOffline`). Other errors keep their normal message.
 *
 *   @else if (offline()) {
 *     <app-no-connection title="Couldn’t load your payments" (retry)="retry()" />
 *   }
 */
@Component({
  selector: 'app-no-connection',
  imports: [Icon3dComponent, IonButton, IconComponent, EmptyStateComponent],
  templateUrl: './no-connection.component.html',
  styleUrl: './no-connection.component.scss',
  host: { class: 'block pt-10', role: 'alert' },
})
export class NoConnectionComponent {
  /** What could not be loaded, e.g. "Couldn’t load your payments". */
  readonly title = input.required<string>();
  readonly message = input('Check your internet connection and try again. Your payments and room details are safe.');

  /** The user tapped "Try again". The page decides what to reload. */
  readonly retry = output();
}
