import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import {
  type SegmentOption,
  SegmentedControlComponent,
} from '../../../../shared/ui/segmented-control/segmented-control.component';

type Language = 'en' | 'pl';
type Theme = 'light' | 'dark' | 'system';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  imports: [
    Icon3dComponent,
    RouterLink,
    IonContent,
    CommonModule,
    FormsModule,
    PageHeaderComponent,
    SegmentedControlComponent,
  ],
})
export class SettingsPage {
  protected readonly languages: readonly SegmentOption<Language>[] = [
    { value: 'en', label: 'English' },
    { value: 'pl', label: 'Polski' },
  ];

  protected readonly themes: readonly SegmentOption<Theme>[] = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ];

  // TODO (you): connect these two to your settings service (same stored language as onboarding)
  protected readonly language = signal<Language>('en');
  protected readonly theme = signal<Theme>('light');
  constructor() {}
}
