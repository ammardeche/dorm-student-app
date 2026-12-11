import { Component } from '@angular/core';

export type IconName =
  'bell' | 'alert' | 'chevron-right' | 'user-plus' | 'wrench' | 'receipt' | 'user' | 'card' | 'megaphone' | 'calendar';

@Component({
  imports: [],
  selector: 'app-icon',
  templateUrl: './icon.component.html',
})
export class IconComponent {}
