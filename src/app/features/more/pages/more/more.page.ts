import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { Icon3dComponent } from '../../../../shared/ui/icon-3d/icon-3d.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-more',
  templateUrl: './more.page.html',
  styleUrls: ['./more.page.scss'],
  imports: [Icon3dComponent, RouterLink, IonContent, CommonModule, FormsModule, PageHeaderComponent],
})
export class MorePage {
  constructor() {}
}
