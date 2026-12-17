import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

import { InfoTileComponent } from '../../../../shared/ui/info-tile/info-tile.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';
import { StayHeroComponent } from '../../components/stay-hero/stay-hero.component';
import { DetailListComponent } from '../../../../shared/ui/detail-list/detail-list.component';

@Component({
  selector: 'app-stay',
  templateUrl: './stay.page.html',
  styleUrl: './stay.page.scss',
  imports: [IonContent, InfoTileComponent, StayHeroComponent, PageHeaderComponent, DetailListComponent],
})
export class StayPage {}
