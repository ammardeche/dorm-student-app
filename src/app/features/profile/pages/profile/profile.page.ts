import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular';

import { InfoNoteComponent } from '../../../../shared/ui/info-note/info-note.component';
import { PageHeaderComponent } from '../../../../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrl: './profile.page.scss',
  imports: [RouterLink, IonContent, InfoNoteComponent, PageHeaderComponent],
})
export class ProfilePage {}
