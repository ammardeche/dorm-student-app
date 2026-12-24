import type { OnInit } from '@angular/core';
import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { forkJoin, interval, map, of, take, timer } from 'rxjs';

import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrl: './splash.page.scss',
  imports: [IonContent],
})
export class SplashPage implements OnInit {
  private readonly authService = inject(AuthService);

  private readonly lineMs = 1700;
  protected readonly taglines = [
    'Your room, rent and dorm life in one place',
    'Pay rent, invite guests, report problems',
  ];
  private readonly index = signal(0);
  protected readonly tagline = computed(() => this.taglines[this.index()]);
  protected readonly isLastLine = computed(() => this.index() === this.taglines.length - 1);

  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    // 2. Change the tagline: one tick per line change, then the stream completes
    interval(this.lineMs)
      .pipe(take(this.taglines.length - 1), takeUntilDestroyed(this.destroyRef))
      .subscribe((i) => this.index.set(i + 1));
    const minTime$ = timer(1600);

    const isLoggedIn$ = of(this.authService.isLoggedIn());

    // forkJoin it takes them both and wait for them till they seccussed together
    // so minTime
    forkJoin([minTime$, isLoggedIn$])
      .pipe(
        map(([, loggedIn]) => (loggedIn ? '/tabs/home' : '/language')),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((url) => this.router.navigateByUrl(url, { replaceUrl: true }));
  }
}
