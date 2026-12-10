import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { triangle, ellipse, square } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
})
export class TabsPage {
  public environmentInjector = inject(EnvironmentInjector);

  constructor() {
    addIcons({ triangle, ellipse, square });
  }

  protected readonly tabs = [
    { tab: 'home', label: 'Home', icon: 'assets/icons/nav/home.svg' },
    { tab: 'payments', label: 'Payments', icon: 'assets/icons/nav/payments.svg' },
    { tab: 'stay', label: 'My Stay', icon: 'assets/icons/nav/stay.svg' },
    { tab: 'more', label: 'More', icon: 'assets/icons/nav/more.svg' },
  ] as const;
}
