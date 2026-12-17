import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { IonHeader, IonToolbar, IonButtons, IonBackButton } from '@ionic/angular';

@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.component.html',
  styleUrls: ['./page-header.component.scss'],
  imports: [IonBackButton, IonButtons, IonToolbar, IonHeader, NgTemplateOutlet],
})
export class PageHeaderComponent {
  constructor() {}

  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  /** Set this on detail pages. It is the fallback when there is no history. */
  readonly backHref = input<string>();
}
