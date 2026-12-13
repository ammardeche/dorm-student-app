import { Component, computed, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

export type IconName =
  | 'bell'
  | 'alert'
  | 'chevron-right'
  | 'user-plus'
  | 'wrench'
  | 'receipt'
  | 'user'
  | 'card'
  | 'megaphone'
  | 'calendar'
  | 'refresh'
  | 'clock'
  | 'exit'
  | 'check'
  | 'refresh'
  | 'info';

@Component({
  imports: [IonIcon],
  selector: 'app-icon',
  templateUrl: './icon.component.html',
})
export class IconComponent {
  readonly name = input.required<IconName>();
  readonly size = input(24);

  protected readonly src = computed(() => `assets/icon/${this.name()}.svg`);
}
