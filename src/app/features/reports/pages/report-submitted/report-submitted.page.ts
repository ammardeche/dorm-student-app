import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular';

@Component({
  selector: 'app-report-submitted',
  templateUrl: './report-submitted.page.html',
  styleUrls: ['./report-submitted.page.scss'],
  imports: [IonButton, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class ReportSubmittedPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
