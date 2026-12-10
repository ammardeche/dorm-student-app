import { Component } from '@angular/core';
import { IonContent } from '@ionic/angular';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrl: './splash.page.scss',
  imports: [IonContent],
})
export class SplashPage {
  // TODO (you, RxJS): wait for BOTH the minimum time (animation) and the session check,
  // then navigate with replaceUrl: true. Hint: timer() + forkJoin() + takeUntilDestroyed().
}
